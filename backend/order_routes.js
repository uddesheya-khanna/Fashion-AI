// routes/orders.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/orders
// @desc    Create new order
// @access  Private (Customer)
router.post('/', protect, authorize('customer'), async (req, res) => {
  try {
    const {
      productId,
      quantity,
      size,
      color,
      paymentMethod,
      deliveryAddress
    } = req.body;

    // Validation
    if (!productId || !quantity || !paymentMethod || !deliveryAddress) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Get product
    const product = await Product.findById(productId).populate('seller');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }

    // Calculate pricing
    const subtotal = product.price * quantity;
    const deliveryCharges = 50;
    const platformFee = Math.round(subtotal * 0.05); // 5%
    const gst = Math.round(subtotal * 0.18); // 18%
    const total = subtotal + deliveryCharges + platformFee + gst;

    // Create order
    const order = await Order.create({
      customer: req.user._id,
      seller: product.seller._id,
      product: productId,
      productSnapshot: {
        name: product.name,
        image: product.images[0]?.url,
        price: product.price
      },
      quantity,
      size,
      color,
      pricing: {
        subtotal,
        deliveryCharges,
        platformFee,
        gst,
        total
      },
      payment: {
        method: paymentMethod,
        status: paymentMethod === 'cod' ? 'pending' : 'pending'
      },
      addresses: {
        pickup: {
          name: product.seller.storeName || product.seller.name,
          address: product.location.address,
          phone: product.seller.phone,
          location: {
            type: 'Point',
            coordinates: product.location.coordinates
          }
        },
        delivery: {
          ...deliveryAddress,
          location: {
            type: 'Point',
            coordinates: deliveryAddress.coordinates || [0, 0]
          }
        }
      },
      statusHistory: [{
        status: 'pending',
        timestamp: new Date(),
        note: 'Order placed'
      }]
    });

    // Update product stock
    product.stock -= quantity;
    await product.save();

    // Get Socket.IO instance
    const io = req.app.get('io');

    // Notify seller
    io.emit(`seller-${product.seller._id}`, {
      type: 'new_order',
      order: order._id,
      message: 'New order received'
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    console.error('Create Order Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create order',
      error: error.message
    });
  }
});

// @route   GET /api/orders
// @desc    Get user orders
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let query = {};

    // Filter based on role
    if (req.user.role === 'customer') {
      query.customer = req.user._id;
    } else if (req.user.role === 'seller') {
      query.seller = req.user._id;
    } else if (req.user.role === 'delivery') {
      query.deliveryPartner = req.user._id;
    }

    // Status filter
    if (req.query.status) {
      query.status = req.query.status;
    }

    const orders = await Order.find(query)
      .populate('customer', 'name phone')
      .populate('seller', 'name storeName phone')
      .populate('deliveryPartner', 'name phone vehicleNumber')
      .populate('product', 'name images')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error('Get Orders Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
      error: error.message
    });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name phone email')
      .populate('seller', 'name storeName phone location')
      .populate('deliveryPartner', 'name phone vehicleNumber rating')
      .populate('product', 'name images category');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Authorization check
    const isAuthorized = 
      order.customer._id.toString() === req.user._id.toString() ||
      order.seller._id.toString() === req.user._id.toString() ||
      (order.deliveryPartner && order.deliveryPartner._id.toString() === req.user._id.toString()) ||
      req.user.role === 'admin';

    if (!isAuthorized) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.json({
      success: true,
      order
    });
  } catch (error) {
    console.error('Get Order Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
      error: error.message
    });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Authorization based on role and status
    const isSeller = order.seller.toString() === req.user._id.toString();
    const isDelivery = order.deliveryPartner && order.deliveryPartner.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    // Seller can confirm/reject
    if (status === 'confirmed' || status === 'rejected') {
      if (!isSeller && !isAdmin) {
        return res.status(403).json({
          success: false,
          message: 'Only seller can confirm/reject orders'
        });
      }
    }

    // Delivery partner can update pickup/transit/delivered
    if (status === 'picked_up' || status === 'in_transit' || status === 'delivered') {
      if (!isDelivery && !isAdmin) {
        return res.status(403).json({
          success: false,
          message: 'Only delivery partner can update delivery status'
        });
      }
    }

    order.status = status;
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      note: note || ''
    });

    if (status === 'delivered') {
      order.actualDeliveryTime = new Date();
      
      // Update product sales count
      await Product.findByIdAndUpdate(order.product, {
        $inc: { salesCount: order.quantity }
      });
    }

    await order.save();

    // Get Socket.IO instance
    const io = req.app.get('io');

    // Emit status update
    io.to(`order-${order._id}`).emit('status-update', {
      orderId: order._id,
      status: order.status,
      timestamp: new Date()
    });

    // Notify relevant parties
    if (status === 'confirmed') {
      // Notify available delivery partners nearby
      io.emit('new-delivery-order', {
        orderId: order._id,
        pickup: order.addresses.pickup,
        delivery: order.addresses.delivery
      });
    }

    res.json({
      success: true,
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    console.error('Update Order Status Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update order status',
      error: error.message
    });
  }
});

// @route   PUT /api/orders/:id/assign-delivery
// @desc    Assign delivery partner to order
// @access  Private (Delivery/Admin)
router.put('/:id/assign-delivery', protect, authorize('delivery', 'admin'), async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.status !== 'confirmed') {
      return res.status(400).json({
        success: false,
        message: 'Order must be confirmed before assigning delivery'
      });
    }

    if (order.deliveryPartner) {
      return res.status(400).json({
        success: false,
        message: 'Delivery partner already assigned'
      });
    }

    order.deliveryPartner = req.user._id;
    order.statusHistory.push({
      status: 'assigned',
      timestamp: new Date(),
      note: 'Delivery partner assigned'
    });

    await order.save();

    // Get Socket.IO instance
    const io = req.app.get('io');

    // Notify customer and seller
    io.emit(`order-${order._id}`, {
      type: 'delivery_assigned',
      deliveryPartner: req.user.name
    });

    res.json({
      success: true,
      message: 'Delivery partner assigned successfully',
      order
    });
  } catch (error) {
    console.error('Assign Delivery Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to assign delivery partner',
      error: error.message
    });
  }
});

// @route   PUT /api/orders/:id/location
// @desc    Update delivery location
// @access  Private (Delivery)
router.put('/:id/location', protect, authorize('delivery'), async (req, res) => {
  try {
    const { lat, lng } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if delivery partner
    if (order.deliveryPartner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    order.deliveryTracking = {
      currentLocation: {
        type: 'Point',
        coordinates: [lng, lat]
      },
      lastUpdated: new Date()
    };

    await order.save();

    // Get Socket.IO instance
    const io = req.app.get('io');

    // Emit location update
    io.to(`order-${order._id}`).emit('location-update', {
      lat,
      lng,
      timestamp: Date.now()
    });

    res.json({
      success: true,
      message: 'Location updated successfully'
    });
  } catch (error) {
    console.error('Update Location Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update location',
      error: error.message
    });
  }
});

// @route   PUT /api/orders/:id/cancel
// @desc    Cancel order
// @access  Private (Customer/Admin)
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const { reason } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (order.customer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this order'
      });
    }

    // Can only cancel if not delivered
    if (order.status === 'delivered') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel delivered order'
      });
    }

    order.status = 'cancelled';
    order.cancelReason = reason;
    order.statusHistory.push({
      status: 'cancelled',
      timestamp: new Date(),
      note: reason || 'Cancelled by customer'
    });

    await order.save();

    // Restore product stock
    await Product.findByIdAndUpdate(order.product, {
      $inc: { stock: order.quantity }
    });

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      order
    });
  } catch (error) {
    console.error('Cancel Order Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel order',
      error: error.message
    });
  }
});

// @route   POST /api/orders/:id/rate
// @desc    Rate order (product and delivery)
// @access  Private (Customer)
router.post('/:id/rate', protect, authorize('customer'), async (req, res) => {
  try {
    const { productRating, productReview, deliveryRating, deliveryReview } = req.body;

    const order = await Order.findById(req.params.id);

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

    // Must be delivered
    if (order.status !== 'delivered') {
      return res.status(400).json({
        success: false,
        message: 'Can only rate delivered orders'
      });
    }

    if (productRating) {
      order.ratings.product = {
        rating: productRating,
        review: productReview
      };

      // Update product rating
      const product = await Product.findById(order.product);
      if (product) {
        product.reviews.push({
          user: req.user._id,
          name: req.user.name,
          rating: productRating,
          comment: productReview
        });
        product.numReviews = product.reviews.length;
        product.rating = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;
        await product.save();
      }
    }

    if (deliveryRating && order.deliveryPartner) {
      order.ratings.delivery = {
        rating: deliveryRating,
        review: deliveryReview
      };

      // Update delivery partner rating
      const deliveryPartner = await User.findById(order.deliveryPartner);
      if (deliveryPartner) {
        const newTotal = (deliveryPartner.rating * deliveryPartner.totalRatings) + deliveryRating;
        deliveryPartner.totalRatings += 1;
        deliveryPartner.rating = newTotal / deliveryPartner.totalRatings;
        await deliveryPartner.save();
      }
    }

    await order.save();

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      order
    });
  } catch (error) {
    console.error('Rate Order Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit rating',
      error: error.message
    });
  }
});

module.exports = router;