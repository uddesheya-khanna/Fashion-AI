# .env.example
# Copy this to .env and fill in your values

# Server
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/fashionai
# OR use MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fashionai

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=30d

# Razorpay (Payment Gateway)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

# Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# SMS Gateway (Twilio or MSG91)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE=your_twilio_phone_number

# Email Service (SendGrid or AWS SES)
SENDGRID_API_KEY=your_sendgrid_api_key
FROM_EMAIL=noreply@fashionai.com

# Google Maps API
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Redis (optional, for caching)
REDIS_URL=redis://localhost:6379

# ============================================

# package.json
{
  "name": "fashionai-backend",
  "version": "1.0.0",
  "description": "Backend for FashionAI E-commerce Platform",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node utils/seedData.js"
  },
  "keywords": [
    "ecommerce",
    "fashion",
    "ai",
    "nodejs"
  ],
  "author": "Your Name",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.0",
    "dotenv": "^16.3.1",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "express-rate-limit": "^7.1.5",
    "socket.io": "^4.6.0",
    "razorpay": "^2.9.2",
    "@google/generative-ai": "^0.1.0",
    "twilio": "^4.19.0",
    "nodemailer": "^6.9.7",
    "cloudinary": "^1.41.0",
    "multer": "^1.4.5-lts.1",
    "redis": "^4.6.11",
    "axios": "^1.6.2",
    "validator": "^13.11.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}

# ============================================

# Installation Instructions

## Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local or Atlas)
- Redis (optional, for caching)

## Setup Steps

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Create .env file:
```bash
cp .env.example .env
# Edit .env with your actual values
```

3. Start MongoDB (if running locally):
```bash
mongod
```

4. Start Redis (optional):
```bash
redis-server
```

5. Run the server:
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

Server will run on http://localhost:5000

## API Endpoints Overview

### Authentication
- POST /api/auth/signup - Register new user
- POST /api/auth/login - Login user
- POST /api/auth/send-otp - Send OTP to phone
- POST /api/auth/verify-otp - Verify OTP
- POST /api/auth/google - Google OAuth login
- GET /api/auth/me - Get current user
- PUT /api/auth/profile - Update profile

### Products
- GET /api/products - Get products (with geolocation)
- GET /api/products/:id - Get single product
- POST /api/products - Create product (Seller)
- PUT /api/products/:id - Update product (Seller)
- DELETE /api/products/:id - Delete product (Seller)
- POST /api/products/:id/review - Add review

### Orders
- POST /api/orders - Create order
- GET /api/orders - Get user orders
- GET /api/orders/:id - Get single order
- PUT /api/orders/:id/status - Update order status
- PUT /api/orders/:id/assign-delivery - Assign delivery partner
- PUT /api/orders/:id/location - Update delivery location
- PUT /api/orders/:id/cancel - Cancel order
- POST /api/orders/:id/rate - Rate order

### AI Try-On
- POST /api/ai/try-on - Generate AI try-on
- PUT /api/ai/try-on/:id/feedback - Update feedback
- GET /api/ai/try-on/history - Get try-on history

### Payments
- POST /api/payments/create-order - Create Razorpay order
- POST /api/payments/verify - Verify payment
- POST /api/payments/webhook - Razorpay webhook
- POST /api/payments/refund - Process refund (Admin)

### Delivery
- GET /api/delivery/available-orders - Get available orders
- PUT /api/delivery/toggle-online - Toggle online status
- GET /api/delivery/earnings - Get earnings
- GET /api/delivery/stats - Get statistics

### Admin
- GET /api/admin/stats - Dashboard statistics
- GET /api/admin/users - Get all users
- PUT /api/admin/users/:id/verify - Verify user
- DELETE /api/admin/users/:id - Delete user
- GET /api/admin/orders - Get all orders
- GET /api/admin/revenue - Revenue analytics
- GET /api/admin/top-sellers - Top sellers

## Testing the API

Use tools like Postman or Thunder Client to test the API endpoints.

Example request (Login):
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

Example request with authentication:
```bash
GET http://localhost:5000/api/products
Authorization: Bearer YOUR_JWT_TOKEN
```

## Database Indexes

The models have predefined indexes for better performance:
- User: geospatial index on location
- Product: geospatial index on location, category, seller
- Order: orderId, customer, seller, deliveryPartner, status

## Socket.IO Events

### Client to Server:
- update-location: Update delivery partner location
- join-order: Join order room for tracking
- order-status-change: Notify status change

### Server to Client:
- location-update: Real-time location updates
- status-update: Order status changes
- new-delivery-order: New order for delivery partners
- seller-{sellerId}: Notifications for sellers

## Security Features

1. **JWT Authentication**: Secure token-based auth
2. **Password Hashing**: bcrypt with salt rounds
3. **Rate Limiting**: Prevents API abuse
4. **Helmet**: Security headers
5. **CORS**: Controlled cross-origin requests
6. **Input Validation**: Mongoose schema validation
7. **Role-based Access**: Authorization middleware

## Performance Optimization

1. **Geospatial Queries**: MongoDB 2dsphere indexes
2. **Pagination**: All list endpoints support pagination
3. **Selective Population**: Only necessary fields populated
4. **Redis Caching**: (Optional) Cache frequently accessed data
5. **Aggregation Pipelines**: Efficient data analysis

## Deployment Checklist

### Backend Deployment (Railway/Heroku/AWS):
- [ ] Set all environment variables
- [ ] Change NODE_ENV to production
- [ ] Use strong JWT_SECRET
- [ ] Enable MongoDB Atlas
- [ ] Configure CORS for production URL
- [ ] Set up monitoring (PM2, New Relic)
- [ ] Enable HTTPS
- [ ] Set up logging service

### Database:
- [ ] Use MongoDB Atlas for production
- [ ] Set up database backups
- [ ] Configure connection pooling
- [ ] Enable authentication

### External Services:
- [ ] Razorpay production credentials
- [ ] Google Gemini API production key
- [ ] SMS gateway production account
- [ ] Cloudinary for image hosting
- [ ] Google Maps API key

## Folder Structure

```
backend/
├── server.js              # Entry point
├── models/                # Database models
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   ├── AITryOn.js
│   └── Notification.js
├── routes/                # API routes
│   ├── auth.js
│   ├── products.js
│   ├── orders.js
│   ├── ai.js
│   ├── payments.js
│   ├── delivery.js
│   └── admin.js
├── middleware/            # Custom middleware
│   └── auth.js
├── utils/                 # Utility functions
│   ├── sendEmail.js
│   ├── sendSMS.js
│   └── uploadImage.js
├── .env                   # Environment variables
├── .env.example           # Example env file
├── package.json           # Dependencies
└── README.md              # Documentation
```

## Common Issues & Solutions

### MongoDB Connection Error:
- Check MongoDB is running
- Verify MONGODB_URI in .env
- Check network connectivity for Atlas

### Socket.IO Not Working:
- Verify CORS settings
- Check frontend Socket.IO client version matches server
- Ensure frontend connects to correct URL

### Payment Webhook Not Working:
- Use ngrok for local testing
- Verify webhook URL in Razorpay dashboard
- Check webhook signature validation

### Image Upload Issues:
- Configure Cloudinary credentials
- Check file size limits
- Verify multer middleware

## Support & Documentation

- Express.js: https://expressjs.com/
- MongoDB/Mongoose: https://mongoosejs.com/
- Socket.IO: https://socket.io/docs/
- Razorpay: https://razorpay.com/docs/
- Google Gemini: https://ai.google.dev/docs

## Next Steps

1. Implement image upload to Cloudinary
2. Add SMS notifications for order updates
3. Implement email notifications
4. Add caching with Redis
5. Set up logging service (Winston)
6. Add API documentation (Swagger)
7. Implement rate limiting per user
8. Add data export functionality
9. Implement backup system
10. Set up monitoring and alerts