// utils/sendEmail.js
const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  const mailOptions = {
    from: process.env.FROM_EMAIL,
    to: options.email,
    subject: options.subject,
    html: options.html
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;

// ============================================

// utils/sendSMS.js
const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendSMS = async (phone, message) => {
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE,
      to: phone
    });
    return result;
  } catch (error) {
    console.error('SMS Error:', error);
    throw error;
  }
};

module.exports = sendSMS;

// ============================================

// utils/uploadImage.js
const cloudinary = require('cloudinary').v2;
const multer = require('multer');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Multer memory storage
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images are allowed'), false);
    }
  }
});

// Upload to Cloudinary
const uploadToCloudinary = async (file, folder = 'fashionai') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto'
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    uploadStream.end(file.buffer);
  });
};

// Delete from Cloudinary
const deleteFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error('Delete Image Error:', error);
  }
};

module.exports = {
  upload,
  uploadToCloudinary,
  deleteFromCloudinary
};

// ============================================

// utils/notifications.js
const Notification = require('../models/Notification');

const createNotification = async (userId, type, title, message, data = {}, link = null) => {
  try {
    await Notification.create({
      user: userId,
      type,
      title,
      message,
      data,
      link
    });

    // Emit socket event if needed
    const io = global.io;
    if (io) {
      io.to(`user-${userId}`).emit('notification', {
        type,
        title,
        message
      });
    }
  } catch (error) {
    console.error('Create Notification Error:', error);
  }
};

const sendOrderNotification = async (order, status) => {
  const messages = {
    pending: 'Your order has been placed successfully!',
    confirmed: 'Your order has been confirmed by the seller.',
    picked_up: 'Your order has been picked up by delivery partner.',
    in_transit: 'Your order is on the way!',
    delivered: 'Your order has been delivered. Enjoy!',
    cancelled: 'Your order has been cancelled.'
  };

  // Notify customer
  await createNotification(
    order.customer,
    'order',
    'Order Update',
    messages[status],
    { orderId: order._id },
    `/orders/${order._id}`
  );

  // Notify seller
  if (status === 'pending') {
    await createNotification(
      order.seller,
      'order',
      'New Order',
      'You have received a new order!',
      { orderId: order._id },
      `/seller/orders/${order._id}`
    );
  }

  // Notify delivery partner
  if (status === 'confirmed' && order.deliveryPartner) {
    await createNotification(
      order.deliveryPartner,
      'delivery',
      'New Delivery',
      'New delivery order assigned to you.',
      { orderId: order._id },
      `/delivery/orders/${order._id}`
    );
  }
};

module.exports = {
  createNotification,
  sendOrderNotification
};

// ============================================

// utils/seedData.js
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@fashionai.com',
      phone: '+919999999999',
      password: 'admin123',
      role: 'admin',
      verified: true
    });
    console.log('Admin created:', admin.email);

    // Create seller
    const seller = await User.create({
      name: 'Fashion Hub',
      email: 'seller@fashionai.com',
      phone: '+919999999998',
      password: 'seller123',
      role: 'seller',
      storeName: 'Fashion Hub',
      verified: true,
      location: {
        type: 'Point',
        coordinates: [76.7794, 30.7333], // Chandigarh
        address: 'Sector 17, Chandigarh',
        city: 'Chandigarh',
        state: 'Chandigarh'
      }
    });
    console.log('Seller created:', seller.email);

    // Create delivery partner
    const delivery = await User.create({
      name: 'Rajesh Kumar',
      email: 'delivery@fashionai.com',
      phone: '+919999999997',
      password: 'delivery123',
      role: 'delivery',
      verified: true,
      vehicleType: 'Bike',
      vehicleNumber: 'CH01AB1234',
      location: {
        type: 'Point',
        coordinates: [76.7794, 30.7333]
      }
    });
    console.log('Delivery partner created:', delivery.email);

    // Create customer
    const customer = await User.create({
      name: 'Rahul Sharma',
      email: 'customer@fashionai.com',
      phone: '+919999999996',
      password: 'customer123',
      role: 'customer',
      verified: true,
      addresses: [{
        type: 'home',
        name: 'Rahul Sharma',
        phone: '+919999999996',
        address: 'House No. 123, Sector 17',
        landmark: 'Near City Center Mall',
        city: 'Chandigarh',
        state: 'Chandigarh',
        pincode: '160017',
        isDefault: true
      }]
    });
    console.log('Customer created:', customer.email);

    // Create sample products
    const products = [
      {
        seller: seller._id,
        name: 'Premium Cotton Shirt',
        description: 'High quality cotton shirt perfect for formal occasions',
        category: 'shirts',
        price: 1299,
        originalPrice: 1999,
        images: [{
          url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400'
        }],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Navy Blue', 'White', 'Black'],
        stock: 50,
        location: seller.location,
        rating: 4.5,
        numReviews: 234
      },
      {
        seller: seller._id,
        name: 'Casual Denim Jacket',
        description: 'Stylish denim jacket for everyday wear',
        category: 'jackets',
        price: 2499,
        originalPrice: 3999,
        images: [{
          url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400'
        }],
        sizes: ['M', 'L', 'XL'],
        colors: ['Blue', 'Black'],
        stock: 30,
        location: seller.location,
        rating: 4.8,
        numReviews: 456
      },
      {
        seller: seller._id,
        name: 'Classic Black T-Shirt',
        description: 'Comfortable cotton t-shirt',
        category: 'tshirts',
        price: 599,
        originalPrice: 999,
        images: [{
          url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'
        }],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'White', 'Grey'],
        stock: 100,
        location: seller.location,
        rating: 4.3,
        numReviews: 189
      }
    ];

    await Product.insertMany(products);
    console.log('Sample products created');

    console.log('\n✅ Seed data created successfully!');
    console.log('\nTest Credentials:');
    console.log('Admin: admin@fashionai.com / admin123');
    console.log('Seller: seller@fashionai.com / seller123');
    console.log('Delivery: delivery@fashionai.com / delivery123');
    console.log('Customer: customer@fashionai.com / customer123');

    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedData();

// ============================================

// README.md

# FashionAI E-Commerce Backend

Complete backend API for AI-powered fashion e-commerce platform with virtual try-on, geolocation-based shopping, and real-time order tracking.

## 🚀 Features

- ✅ JWT Authentication with multiple methods (Email, Phone OTP, Google OAuth)
- ✅ Role-based access control (Customer, Seller, Delivery Partner, Admin)
- ✅ AI-powered virtual try-on using Google Gemini
- ✅ Geolocation-based product discovery
- ✅ Real-time order tracking with Socket.IO
- ✅ Payment integration with Razorpay (UPI, Cards, Wallets, COD)
- ✅ Indian GST and platform fee calculation
- ✅ Complete order management workflow
- ✅ Delivery partner earnings tracking
- ✅ Admin analytics dashboard
- ✅ Product reviews and ratings
- ✅ Image upload to Cloudinary
- ✅ Email and SMS notifications

## 📋 Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Redis (optional, for caching)
- Razorpay account
- Google Gemini API key
- Twilio/MSG91 account (for SMS)
- Cloudinary account (for images)

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create .env file:
```bash
cp .env.example .env
```

3. Update .env with your credentials

4. Seed database with sample data:
```bash
npm run seed
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Required
Add header: `Authorization: Bearer YOUR_JWT_TOKEN`

## 🔐 Test Credentials

After running seed script:
- **Admin**: admin@fashionai.com / admin123
- **Seller**: seller@fashionai.com / seller123
- **Delivery**: delivery@fashionai.com / delivery123
- **Customer**: customer@fashionai.com / customer123

## 🏗️ Architecture

```
Client → Express Server → MongoDB
              ↓
         Socket.IO (Real-time)
              ↓
    External Services (Razorpay, Gemini, Twilio)
```

## 📦 Tech Stack

- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Real-time**: Socket.IO
- **Authentication**: JWT + bcrypt
- **Payment**: Razorpay
- **AI**: Google Gemini
- **SMS**: Twilio
- **Images**: Cloudinary
- **Security**: Helmet, CORS, Rate Limiting

## 🚀 Deployment

### Deploy to Railway/Heroku:

1. Create new project
2. Connect GitHub repository
3. Add environment variables
4. Deploy!

### MongoDB Atlas Setup:

1. Create cluster at mongodb.com/atlas
2. Whitelist IP: 0.0.0.0/0 (all IPs)
3. Create database user
4. Copy connection string to MONGODB_URI

## 📊 Database Schema

- **User**: Authentication, profiles, locations
- **Product**: Items with geolocation
- **Order**: Complete order lifecycle
- **AITryOn**: Virtual try-on records
- **Notification**: User notifications

## 🔄 Order Flow

1. Customer places order
2. Notification sent to seller
3. Seller confirms/rejects order
4. System notifies available delivery partners
5. Delivery partner accepts order
6. Real-time location tracking
7. Order delivered
8. Ratings and reviews

## 🎯 Key APIs

- `/api/auth/*` - Authentication
- `/api/products/*` - Product management
- `/api/orders/*` - Order management
- `/api/ai/try-on` - AI virtual try-on
- `/api/payments/*` - Payment processing
- `/api/delivery/*` - Delivery operations
- `/api/admin/*` - Admin dashboard

## 🔧 Configuration

Edit `.env` file for:
- Database connection
- API keys
- Payment credentials
- Email/SMS settings
- Frontend URL

## 🐛 Troubleshooting

**MongoDB Connection Error**:
- Check MongoDB is running
- Verify connection string

**Socket.IO Issues**:
- Check CORS settings
- Verify frontend URL

**Payment Failures**:
- Use Razorpay test mode
- Check webhook configuration

## 📝 License

MIT

## 👨‍💻 Author

Your Name

## 🤝 Contributing

Contributions welcome! Please open an issue or PR.

---

Built with ❤️ for the future of online fashion shopping