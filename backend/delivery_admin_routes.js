// routes/delivery.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/delivery/available-orders
// @desc    Get available orders for delivery partners
// @access  Private (Delivery)
router.get('/available-orders', protect, authorize('delivery'), async (req, res) => {
  try {
    const { lat, lng, radius = 10000 } = req.query;

    let query = {
      status: 'confirmed',
      deliveryPartner: { $exists: false }
    };

    // Filter by location if provided
    if (lat && lng) {
      query['addresses.pickup.location'] = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(lng), parseFloat(lat)]
          },
          $maxDistance: parseInt(radius)
        }
      };
    }

    const orders = await Order.find(query)
      .populate('customer', 'name phone')
      .populate('seller', 'name storeName phone')
      .populate('product', 'name images')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    console.error('Get Available Orders Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch available orders',
      error: error.message
    });
  }
});

// @route   PUT /api/delivery/toggle-online
// @desc    Toggle delivery partner online status
// @access  Private (Delivery)
router.put('/toggle-online', protect, authorize('delivery'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.isOnline = !user.isOnline;
    await user.save();

    res.json({
      success: true,
      message: `You are now ${user.isOnline ? 'online' : 'offline'}`,
      isOnline: user.isOnline
    });
  } catch (error) {
    console.error('Toggle Online Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update status',
      error: error.message
    });
  }
});

// @route   GET /api/delivery/earnings
// @desc    Get delivery partner earnings
// @access  Private (Delivery)
router.get('/earnings', protect, authorize('delivery'), async (req, res) => {
  try {
    const { period = 'today' } = req.query;

    let startDate;
    const now = new Date();

    switch(period) {
      case 'today':
        startDate = new Date(now.setHours(0, 0, 0, 0));
        break;
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      default:
        startDate = new Date(now.setHours(0, 0, 0, 0));
    }

    const deliveredOrders = await Order.find({
      deliveryPartner: req.user._id,
      status: 'delivered',
      actualDeliveryTime: { $gte: startDate }
    });

    // Calculate earnings (example: ₹50 per delivery + distance bonus)
    const baseEarning = 50;
    const totalDeliveries = deliveredOrders.length;
    const baseEarnings = totalDeliveries * baseEarning;
    
    // Calculate bonuses
    const distanceBonus = Math.round(totalDeliveries * 5); // ₹5 per delivery as distance bonus
    const peakHourBonus = 0; // TODO: Calculate based on delivery time
    
    const totalEarnings = baseEarnings + distanceBonus + peakHourBonus;

    res.json({
      success: true,
      period,
      earnings: {
        base: baseEarnings,
        distanceBonus,
        peakHourBonus,
        total: totalEarnings
      },
      deliveries: totalDeliveries
    });
  } catch (error) {
    console.error('Get Earnings Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch earnings',
      error: error.message
    });
  }
});

// @route   GET /api/delivery/stats
// @desc    Get delivery partner statistics
// @access  Private (Delivery)
router.get('/stats', protect, authorize('delivery'), async (req, res) => {
  try {
    const totalDeliveries = await Order.countDocuments({
      deliveryPartner: req.user._id,
      status: 'delivered'
    });

    const activeDeliveries = await Order.countDocuments({
      deliveryPartner: req.user._id,
      status: { $in: ['picked_up', 'in_transit'] }
    });

    const todayDeliveries = await Order.countDocuments({
      deliveryPartner: req.user._id,
      status: 'delivered',
      actualDeliveryTime: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0))
      }
    });

    res.json({
      success: true,
      stats: {
        totalDeliveries,
        activeDeliveries,
        todayDeliveries,
        rating: req.user.rating,
        totalRatings: req.user.totalRatings
      }
    });
  } catch (error) {
    console.error('Get Stats Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message
    });
  }
});

module.exports = router;

// ============================================

// routes/admin.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/admin/stats
// @desc    Get admin dashboard statistics
// @access  Private (Admin)
router.get('/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const { period = 'today' } = req.query;

    let startDate;
    const now = new Date();

    switch(period) {
      case 'today':
        startDate = new Date(now.setHours(0, 0, 0, 0));
        break;
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      case 'year':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      default:
        startDate = new Date(now.setHours(0, 0, 0, 0));
    }

    // Total users by role
    const totalCustomers = await User.countDocuments({ role: 'customer' });
    const totalSellers = await User.countDocuments({ role: 'seller' });
    const totalDeliveryPartners = await User.countDocuments({ role: 'delivery' });

    // Active users (online delivery partners)
    const activeDeliveryPartners = await User.countDocuments({
      role: 'delivery',
      isOnline: true
    });

    // Orders statistics
    const totalOrders = await Order.countDocuments({
      createdAt: { $gte: startDate }
    });

    const activeOrders = await Order.countDocuments({
      status: { $in: ['pending', 'confirmed', 'picked_up', 'in_transit'] }
    });

    const deliveredOrders = await Order.countDocuments({
      status: 'delivered',
      actualDeliveryTime: { $gte: startDate }
    });

    const cancelledOrders = await Order.countDocuments({
      status: 'cancelled',
      createdAt: { $gte: startDate }
    });

    // Revenue calculation
    const orders = await Order.find({
      status: 'delivered',
      actualDeliveryTime: { $gte: startDate }
    });

    let totalRevenue = 0;
    let platformFee = 0;

    orders.forEach(order => {
      totalRevenue += order.pricing.total;
      platformFee += order.pricing.platformFee;
    });

    // Products statistics
    const totalProducts = await Product.countDocuments({ isActive: true });
    const outOfStockProducts = await Product.countDocuments({
      isActive: true,
      stock: 0
    });

    res.json({
      success: true,
      period,
      stats: {
        users: {
          customers: totalCustomers,
          sellers: totalSellers,
          deliveryPartners: totalDeliveryPartners,
          activeDeliveryPartners
        },
        orders: {
          total: totalOrders,
          active: activeOrders,
          delivered: deliveredOrders,
          cancelled: cancelledOrders
        },
        revenue: {
          total: totalRevenue,
          platformFee,
          productSales: totalRevenue - platformFee
        },
        products: {
          total: totalProducts,
          outOfStock: outOfStockProducts
        }
      }
    });
  } catch (error) {
    console.error('Get Admin Stats Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message
    });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users with filters
// @access  Private (Admin)
router.get('/users', protect, authorize('admin'), async (req, res) => {
  try {
    const { role, verified, page = 1, limit = 20, search } = req.query;

    let query = {};

    if (role) query.role = role;
    if (verified !== undefined) query.verified = verified === 'true';
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const users = await User.find(query)
      .select('-password -otp -refreshToken')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      count: users.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      users
    });
  } catch (error) {
    console.error('Get Users Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch users',
      error: error.message
    });
  }
});

// @route   PUT /api/admin/users/:id/verify
// @desc    Verify/Unverify user
// @access  Private (Admin)
router.put('/users/:id/verify', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.verified = !user.verified;
    await user.save();

    res.json({
      success: true,
      message: `User ${user.verified ? 'verified' : 'unverified'} successfully`,
      user
    });
  } catch (error) {
    console.error('Verify User Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update user',
      error: error.message
    });
  }
});

// @route   DELETE /api/admin/users/:id
// @desc    Delete user
// @access  Private (Admin)
router.delete('/users/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await user.remove();

    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('Delete User Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete user',
      error: error.message
    });
  }
});

// @route   GET /api/admin/orders
// @desc    Get all orders with filters
// @access  Private (Admin)
router.get('/orders', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, page = 1, limit = 20, startDate, endDate } = req.query;

    let query = {};

    if (status) query.status = status;
    
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find(query)
      .populate('customer', 'name phone')
      .populate('seller', 'name storeName')
      .populate('deliveryPartner', 'name phone')
      .populate('product', 'name images')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      count: orders.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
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

// @route   GET /api/admin/revenue
// @desc    Get revenue analytics
// @access  Private (Admin)
router.get('/revenue', protect, authorize('admin'), async (req, res) => {
  try {
    const { startDate, endDate, groupBy = 'day' } = req.query;

    let matchStage = {
      status: 'delivered'
    };

    if (startDate || endDate) {
      matchStage.actualDeliveryTime = {};
      if (startDate) matchStage.actualDeliveryTime.$gte = new Date(startDate);
      if (endDate) matchStage.actualDeliveryTime.$lte = new Date(endDate);
    }

    // Group by date format
    let dateFormat;
    switch(groupBy) {
      case 'hour':
        dateFormat = { $dateToString: { format: '%Y-%m-%d %H:00', date: '$actualDeliveryTime' } };
        break;
      case 'day':
        dateFormat = { $dateToString: { format: '%Y-%m-%d', date: '$actualDeliveryTime' } };
        break;
      case 'month':
        dateFormat = { $dateToString: { format: '%Y-%m', date: '$actualDeliveryTime' } };
        break;
      default:
        dateFormat = { $dateToString: { format: '%Y-%m-%d', date: '$actualDeliveryTime' } };
    }

    const revenueData = await Order.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: dateFormat,
          totalRevenue: { $sum: '$pricing.total' },
          platformFee: { $sum: '$pricing.platformFee' },
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      revenueData
    });
  } catch (error) {
    console.error('Get Revenue Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch revenue data',
      error: error.message
    });
  }
});

// @route   GET /api/admin/top-sellers
// @desc    Get top performing sellers
// @access  Private (Admin)
router.get('/top-sellers', protect, authorize('admin'), async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const topSellers = await Order.aggregate([
      { $match: { status: 'delivered' } },
      {
        $group: {
          _id: '$seller',
          totalRevenue: { $sum: '$pricing.total' },
          orderCount: { $sum: 1 }
        }
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: parseInt(limit) }
    ]);

    // Populate seller details
    await User.populate(topSellers, {
      path: '_id',
      select: 'name storeName rating'
    });

    res.json({
      success: true,
      topSellers
    });
  } catch (error) {
    console.error('Get Top Sellers Error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch top sellers',
      error: error.message
    });
  }
});

module.exports = router;