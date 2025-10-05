// routes/ai.js
const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const AITryOn = require('../models/AITryOn');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @route   POST /api/ai/try-on
// @desc    Generate AI try-on image
// @access  Private
router.post('/try-on', protect, async (req, res) => {
  try {
    const { userImage, productId } = req.body;

    if (!userImage || !productId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide user image and product ID'
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const startTime = Date.now();

    // Get Gemini model
    const model = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

    // Prepare the prompt
    const prompt = `Generate a photorealistic image showing this clothing item (${product.name}) worn by the person in the provided image. 
    The clothing should fit naturally on the person's body. 
    Maintain the person's pose, background, and lighting. 
    Make it look as realistic as possible.`;

    // Convert base64 images to proper format
    const userImageParts = [{
      inlineData: {
        data: userImage.split(',')[1], // Remove data:image/jpeg;base64,
        mimeType: 'image/jpeg'
      }
    }];

    const productImageParts = [{
      inlineData: {
        data: product.images[0].url.split(',')[1] || product.images[0].url,
        mimeType: 'image/jpeg'
      }
    }];

    // Generate content
    const result = await model.generateContent([
      prompt,
      ...userImageParts,
      ...productImageParts
    ]);

    const response = await result.response;
    const generatedImage = response.text(); // This would be the generated image URL

    const processingTime = (Date.now() - startTime) / 1000;

    // Save try-on record
    const tryOn = await AITryOn.create({
      user: req.user._id,
      product: productId,
      userImage: {
        url: userImage
      },
      resultImage: {
        url: generatedImage
      },
      processingTime,
      geminiResponse: response
    });

    res.json({
      success: true,
      message: 'AI try-on generated successfully',
      tryOn: {
        id: tryOn._id,
        resultImage: generatedImage,
        processingTime
      }
    });
  } catch (error) {
    console.error('AI Try-On Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate AI try-on',
      error: error.message
    });
  }
});

// @route   PUT /api/ai/try-on/:id/feedback
// @desc    Update try-on feedback (liked/disliked)
// @access  Private
router.put('/try-on/:id/feedback', protect, async (req, res) => {
  try {
    const { liked, proceededToCheckout } = req.body;

    const tryOn = await AITryOn.findById(req.params.id);

    if (!tryOn) {
      return res.status(404).json({
        success: false,
        message: 'Try-on record not found'
      });
    }

    if (tryOn.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (liked !== undefined) tryOn.liked = liked;
    if (proceededToCheckout !== undefined) tryOn.proceededToCheckout = proceededToCheckout;

    await tryOn.save();

    res.json({
      success: true,
      message: 'Feedback updated successfully'
    });
  } catch (error) {
    console.error('Update Feedback Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update feedback',
      error: error.message
    });
  }
});

// @route   GET /api/ai/try-on/history
// @desc    Get user's try-on history
// @access  Private
router.get('/try-on/history', protect, async (req, res) => {
  try {
    const tryOns = await AITryOn.find({ user: req.user._id })
      .populate('product', 'name images price')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      count: tryOns.length,
      tryOns
    });
  } catch (error) {
    console.error('Get Try-On History Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch try-on history',
      error: error.message
    });
  }
});

module.exports = router;

// ============================================

// routes/payments.js
const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// @route   POST /api/payments/create-order
// @desc    Create Razorpay order
// @access  Private
router.post('/create-order', protect, async (req, res) => {
  try {
    const { orderId } = req.body;

    // Get order from database
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (order.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: order.pricing.total * 100, // Amount in paise
      currency: 'INR',
      receipt: order.orderId,
      payment_capture: 1
    });

    // Save Razorpay order ID
    order.payment.razorpayOrderId = razorpayOrder.id;
    await order.save();

    res.json({
      success: true,
      razorpayOrder,
      key: process.env.RAZORPAY_KEY_ID
    });
  } catch (error) {
    console.error('Create Razorpay Order Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create payment order',
      error: error.message
    });
  }
});

// @route   POST /api/payments/verify
// @desc    Verify Razorpay payment
// @access  Private
router.post('/verify', protect, async (req, res) => {
  try {
    const { orderId, razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;

    // Verify signature
    const sign = razorpayOrderId + '|' + razorpayPaymentId;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest('hex');

    if (razorpaySignature !== expectedSign) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment signature'
      });
    }

    // Update order
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    order.payment.status = 'completed';
    order.payment.razorpayPaymentId = razorpayPaymentId;
    order.payment.razorpaySignature = razorpaySignature;
    order.payment.transactionId = razorpayPaymentId;
    
    await order.save();

    res.json({
      success: true,
      message: 'Payment verified successfully',
      order
    });
  } catch (error) {
    console.error('Verify Payment Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify payment',
      error: error.message
    });
  }
});

// @route   POST /api/payments/webhook
// @desc    Razorpay webhook handler
// @access  Public
router.post('/webhook', async (req, res) => {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers['x-razorpay-signature'];

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(JSON.stringify(req.body))
      .digest('hex');

    if (signature !== expectedSignature) {
      return res.status(400).json({
        success: false,
        message: 'Invalid webhook signature'
      });
    }

    const event = req.body.event;
    const paymentEntity = req.body.payload.payment.entity;

    // Handle different events
    switch (event) {
      case 'payment.captured':
        // Payment successful
        const order = await Order.findOne({
          'payment.razorpayOrderId': paymentEntity.order_id
        });

        if (order) {
          order.payment.status = 'completed';
          order.payment.transactionId = paymentEntity.id;
          await order.save();
        }
        break;

      case 'payment.failed':
        // Payment failed
        const failedOrder = await Order.findOne({
          'payment.razorpayOrderId': paymentEntity.order_id
        });

        if (failedOrder) {
          failedOrder.payment.status = 'failed';
          await failedOrder.save();
        }
        break;
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Webhook Error:', error);
    res.status(500).json({
      success: false,
      message: 'Webhook processing failed'
    });
  }
});

// @route   POST /api/payments/refund
// @desc    Process refund
// @access  Private (Admin)
router.post('/refund', protect, async (req, res) => {
  try {
    const { orderId, amount, reason } = req.body;

    // Only admin can process refunds
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.payment.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Cannot refund incomplete payment'
      });
    }

    // Process refund through Razorpay
    const refund = await razorpay.payments.refund(
      order.payment.razorpayPaymentId,
      {
        amount: (amount || order.pricing.total) * 100, // Amount in paise
        notes: {
          reason: reason || 'Customer request'
        }
      }
    );

    order.payment.status = 'refunded';
    await order.save();

    res.json({
      success: true,
      message: 'Refund processed successfully',
      refund
    });
  } catch (error) {
    console.error('Refund Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process refund',
      error: error.message
    });
  }
});

module.exports = router;