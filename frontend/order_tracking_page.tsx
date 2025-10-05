import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, MapPin, Phone, Clock, Package, Truck, 
  CheckCircle, User, Star, MessageCircle, Navigation,
  Home, AlertCircle, ChevronRight, X
} from 'lucide-react';

const OrderTrackingPage = () => {
  const [currentStatus, setCurrentStatus] = useState(2); // 0: Placed, 1: Confirmed, 2: Picked Up, 3: On The Way, 4: Delivered
  const [showContactModal, setShowContactModal] = useState(false);
  const [deliveryPersonLocation, setDeliveryPersonLocation] = useState({ lat: 30.7333, lng: 76.7794 });
  const [estimatedTime, setEstimatedTime] = useState(25);

  const orderDetails = {
    orderId: 'FAS2K3L8M9P',
    placedDate: 'Oct 5, 2025',
    placedTime: '2:30 PM',
    expectedDelivery: 'Oct 5, 2025',
    expectedTime: '5:00 PM',
    totalAmount: 1632,
    paymentMethod: 'UPI',
    items: [
      {
        id: 1,
        name: 'Premium Cotton Shirt',
        color: 'Navy Blue',
        size: 'M',
        price: 1299,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200'
      }
    ]
  };

  const deliveryPerson = {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    rating: 4.8,
    totalDeliveries: 1250,
    vehicleNumber: 'CH01 AB 1234'
  };

  const seller = {
    name: 'Fashion Hub',
    address: 'Sector 17, Chandigarh',
    phone: '+91 98765 12345',
    distance: '2.3 km'
  };

  const deliveryAddress = {
    name: 'Rahul Sharma',
    address: 'House No. 123, Sector 17',
    landmark: 'Near City Center Mall',
    city: 'Chandigarh',
    phone: '+91 98765 43210'
  };

  const orderSteps = [
    {
      id: 0,
      title: 'Order Placed',
      description: 'We have received your order',
      icon: Package,
      time: '2:30 PM',
      color: 'blue'
    },
    {
      id: 1,
      title: 'Seller Confirmed',
      description: 'Seller accepted your order',
      icon: CheckCircle,
      time: '2:45 PM',
      color: 'green'
    },
    {
      id: 2,
      title: 'Picked Up',
      description: 'Order picked by delivery partner',
      icon: Package,
      time: '3:15 PM',
      color: 'purple'
    },
    {
      id: 3,
      title: 'On The Way',
      description: 'Your order is on the way',
      icon: Truck,
      time: '3:30 PM',
      color: 'orange'
    },
    {
      id: 4,
      title: 'Delivered',
      description: 'Order delivered successfully',
      icon: Home,
      time: 'Expected: 5:00 PM',
      color: 'emerald'
    }
  ];

  // Simulate real-time location updates
  useEffect(() => {
    if (currentStatus >= 2 && currentStatus < 4) {
      const interval = setInterval(() => {
        setDeliveryPersonLocation(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001
        }));
        setEstimatedTime(prev => Math.max(5, prev - 1));
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [currentStatus]);

  const handleCancelOrder = () => {
    alert('Cancel order functionality would be implemented here');
  };

  const handleCallDeliveryPerson = () => {
    window.location.href = `tel:${deliveryPerson.phone}`;
  };

  const handleCallSeller = () => {
    window.location.href = `tel:${seller.phone}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Orders</span>
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">Order ID:</span>
              <span className="font-mono font-bold text-purple-400">#{orderDetails.orderId}</span>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live Tracking Map */}
            {currentStatus >= 2 && currentStatus < 4 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700"
              >
                {/* Map Placeholder - Replace with actual Google Maps */}
                <div className="relative h-96 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
                  {/* Map Background Pattern */}
                  <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
                                     linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                  }} />

                  {/* Delivery Route Line */}
                  <svg className="absolute inset-0 w-full h-full">
                    <motion.path
                      d="M 50 350 Q 200 200 350 150"
                      stroke="rgba(168, 85, 247, 0.5)"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray="10,5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 2 }}
                    />
                  </svg>

                  {/* Seller Location Pin */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute bottom-12 left-12 flex flex-col items-center"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <MapPin className="w-6 h-6" />
                    </motion.div>
                    <div className="mt-2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      {seller.name}
                    </div>
                  </motion.div>

                  {/* Delivery Person Location (Animated) */}
                  <motion.div
                    animate={{
                      left: ['12%', '50%'],
                      bottom: ['12%', '40%']
                    }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute flex flex-col items-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="relative"
                    >
                      <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-xl">
                        <Truck className="w-8 h-8" />
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-orange-500 rounded-full"
                      />
                    </motion.div>
                    <div className="mt-2 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      {deliveryPerson.name}
                    </div>
                  </motion.div>

                  {/* Delivery Address Pin */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-12 right-12 flex flex-col items-center"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Home className="w-6 h-6" />
                    </motion.div>
                    <div className="mt-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      Your Location
                    </div>
                  </motion.div>

                  {/* ETA Card */}
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="absolute top-6 left-1/2 -translate-x-1/2 bg-gray-900/90 backdrop-blur-md rounded-full px-6 py-3 flex items-center gap-3 border border-gray-700"
                  >
                    <Clock className="w-5 h-5 text-orange-500" />
                    <div>
                      <div className="text-xs text-gray-400">Estimated Arrival</div>
                      <div className="font-bold text-lg">{estimatedTime} mins</div>
                    </div>
                  </motion.div>
                </div>

                {/* Delivery Partner Info */}
                <div className="p-6 bg-gray-900/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-2xl font-bold">
                        {deliveryPerson.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{deliveryPerson.name}</h3>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                            <span>{deliveryPerson.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{deliveryPerson.totalDeliveries} deliveries</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{deliveryPerson.vehicleNumber}</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCallDeliveryPerson}
                        className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors"
                      >
                        <Phone className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center transition-colors"
                      >
                        <MessageCircle className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Order Status Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
            >
              <h2 className="text-2xl font-bold mb-6">Order Status</h2>

              <div className="space-y-6">
                {orderSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = currentStatus >= step.id;
                  const isCurrent = currentStatus === step.id;

                  return (
                    <div key={step.id} className="relative">
                      {index < orderSteps.length - 1 && (
                        <div className={`absolute left-6 top-14 w-0.5 h-12 transition-colors ${
                          isCompleted ? 'bg-purple-600' : 'bg-gray-700'
                        }`} />
                      )}

                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                          isCurrent ? 'bg-purple-600/10 border-2 border-purple-500' : 'border-2 border-transparent'
                        }`}
                      >
                        <motion.div
                          animate={isCurrent ? { scale: [1, 1.2, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                            isCompleted 
                              ? `bg-${step.color}-500` 
                              : 'bg-gray-700'
                          }`}
                        >
                          {isCompleted && step.id < currentStatus ? (
                            <CheckCircle className="w-6 h-6" />
                          ) : (
                            <Icon className="w-6 h-6" />
                          )}
                        </motion.div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="font-bold text-lg">{step.title}</h3>
                            <span className="text-sm text-gray-400">{step.time}</span>
                          </div>
                          <p className="text-gray-400 text-sm">{step.description}</p>

                          {isCurrent && currentStatus >= 2 && currentStatus < 4 && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="mt-3 flex items-center gap-2 text-sm"
                            >
                              <Navigation className="w-4 h-4 text-orange-500" />
                              <span className="text-orange-400 font-semibold">
                                {estimatedTime} minutes away
                              </span>
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Delivery Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
            >
              <h3 className="text-xl font-bold mb-4">Delivery Address</h3>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Home className="w-6 h-6 text-green-400" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-2">{deliveryAddress.name}</h4>
                  <p className="text-sm text-gray-300 mb-1">{deliveryAddress.address}</p>
                  <p className="text-sm text-gray-300 mb-1">{deliveryAddress.landmark}</p>
                  <p className="text-sm text-gray-300 mb-2">{deliveryAddress.city}</p>
                  <p className="text-sm text-gray-400">{deliveryAddress.phone}</p>
                </div>
              </div>
            </motion.div>

            {/* Seller Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
            >
              <h3 className="text-xl font-bold mb-4">Seller Information</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{seller.name}</h4>
                    <p className="text-sm text-gray-400">{seller.address}</p>
                    <p className="text-xs text-gray-500 mt-1">{seller.distance} away</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCallSeller}
                  className="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
                >
                  <Phone className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>

            {/* Cancel Order Button */}
            {currentStatus < 3 && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCancelOrder}
                className="w-full py-4 bg-red-500/10 border border-red-500 text-red-400 rounded-xl font-semibold hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2"
              >
                <X className="w-5 h-5" />
                Cancel Order
              </motion.button>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 sticky top-24 space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold mb-4">Order Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Order Date</span>
                    <span className="font-semibold">{orderDetails.placedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Order Time</span>
                    <span className="font-semibold">{orderDetails.placedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Expected Delivery</span>
                    <span className="font-semibold text-green-400">{orderDetails.expectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Payment Method</span>
                    <span className="font-semibold">{orderDetails.paymentMethod}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-700">
                <h4 className="font-bold mb-4">Items Ordered</h4>
                {orderDetails.items.map((item) => (
                  <div key={item.id} className="flex gap-3 mb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h5 className="font-semibold text-sm mb-1">{item.name}</h5>
                      <p className="text-xs text-gray-400">
                        {item.color} • {item.size} • Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-bold text-purple-400 mt-1">₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total Amount</span>
                  <span className="text-2xl font-bold text-purple-400">₹{orderDetails.totalAmount}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gray-700 rounded-xl font-semibold hover:bg-gray-600 transition-colors"
              >
                Download Invoice
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold transition-colors"
              >
                Need Help?
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;