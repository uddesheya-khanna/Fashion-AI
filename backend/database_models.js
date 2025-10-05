// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    unique: true,
    sparse: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  password: {
    type: String,
    select: false
  },
  role: {
    type: String,
    enum: ['customer', 'seller', 'delivery', 'admin'],
    default: 'customer'
  },
  profileImage: String,
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      default: [0, 0]
    },
    address: String,
    city: String,
    state: String,
    pincode: String
  },
  addresses: [{
    type: {
      type: String,
      enum: ['home', 'work', 'other'],
      default: 'home'
    },
    name: String,
    phone: String,
    address: String,
    landmark: String,
    city: String,
    state: String,
    pincode: String,
    isDefault: Boolean
  }],
  // Seller specific
  storeName: String,
  storeDescription: String,
  gstNumber: String,
  bankDetails: {
    accountNumber: String,
    ifscCode: String,
    accountHolderName: String
  },
  // Delivery partner specific
  vehicleType: String,
  vehicleNumber: String,
  drivingLicense: String,
  isOnline: {
    type: Boolean,
    default: false
  },
  // Common
  rating: {
    type: Number,
    default: 0
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  verified: {
    type: Boolean,
    default: false
  },
  otp: String,
  otpExpiry: Date,
  refreshToken: String
}, {
  timestamps: true
});

// Index for geospatial queries
userSchema.index({ 'location': '2dsphere' });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

// ============================================

// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['shirts', 'tshirts', 'jeans', 'dresses', 'jackets', 'shoes', 'accessories']
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  images: [{
    url: String,
    publicId: String
  }],
  sizes: [{
    type: String,
    enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  }],
  colors: [String],
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: [Number],
    address: String,
    city: String,
    state: String
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    name: String,
    rating: Number,
    comment: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  salesCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

productSchema.index({ location: '2dsphere' });
productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ seller: 1 });

module.exports = mongoose.model('Product', productSchema);

// ============================================

// models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    unique: true,
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  deliveryPartner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  productSnapshot: {
    name: String,
    image: String,
    price: Number
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1
  },
  size: String,
  color: String,
  pricing: {
    subtotal: Number,
    deliveryCharges: Number,
    platformFee: Number,
    gst: Number,
    total: Number
  },
  payment: {
    method: {
      type: String,
      enum: ['upi', 'card', 'wallet', 'netbanking', 'cod'],
      required: true
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    transactionId: String,
    razorpayOrderId: String,
    razorpayPaymentId: String,
    razorpaySignature: String
  },
  addresses: {
    pickup: {
      name: String,
      address: String,
      phone: String,
      location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number]
      }
    },
    delivery: {
      name: String,
      address: String,
      phone: String,
      landmark: String,
      city: String,
      state: String,
      pincode: String,
      location: {
        type: { type: String, default: 'Point' },
        coordinates: [Number]
      }
    }
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'rejected', 'picked_up', 'in_transit', 'delivered', 'cancelled'],
    default: 'pending'
  },
  statusHistory: [{
    status: String,
    timestamp: Date,
    note: String
  }],
  deliveryTracking: {
    currentLocation: {
      type: { type: String, default: 'Point' },
      coordinates: [Number]
    },
    lastUpdated: Date
  },
  ratings: {
    product: {
      rating: Number,
      review: String
    },
    delivery: {
      rating: Number,
      review: String
    }
  },
  estimatedDeliveryTime: Date,
  actualDeliveryTime: Date,
  cancelReason: String
}, {
  timestamps: true
});

orderSchema.index({ orderId: 1 });
orderSchema.index({ customer: 1, createdAt: -1 });
orderSchema.index({ seller: 1, status: 1 });
orderSchema.index({ deliveryPartner: 1, status: 1 });
orderSchema.index({ status: 1 });

// Generate unique order ID
orderSchema.pre('save', async function(next) {
  if (!this.orderId) {
    this.orderId = 'FAS' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);

// ============================================

// models/AITryOn.js
const mongoose = require('mongoose');

const aiTryOnSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  userImage: {
    url: String,
    publicId: String
  },
  resultImage: {
    url: String,
    publicId: String
  },
  liked: {
    type: Boolean,
    default: false
  },
  proceededToCheckout: {
    type: Boolean,
    default: false
  },
  processingTime: Number, // in seconds
  geminiResponse: mongoose.Schema.Types.Mixed
}, {
  timestamps: true
});

aiTryOnSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('AITryOn', aiTryOnSchema);

// ============================================

// models/Notification.js
const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['order', 'delivery', 'payment', 'system', 'promotion'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  data: mongoose.Schema.Types.Mixed,
  read: {
    type: Boolean,
    default: false
  },
  link: String
}, {
  timestamps: true
});

notificationSchema.index({ user: 1, read: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', notificationSchema);