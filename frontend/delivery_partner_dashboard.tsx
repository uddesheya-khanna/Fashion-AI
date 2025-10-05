import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Truck, DollarSign, Package, Star, Navigation, MapPin, 
  Phone, Clock, Check, X, Menu, Bell, User, TrendingUp,
  Calendar, ChevronRight, Home, Store, AlertCircle, Zap,
  Award, Target, Activity, LogOut, Settings
} from 'lucide-react';

const DeliveryPartnerDashboard = () => {
  const [activeTab, setActiveTab] = useState('available');
  const [isOnline, setIsOnline] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentLocation, setCurrentLocation] = useState({ lat: 30.7333, lng: 76.7794 });
  const [todayEarnings, setTodayEarnings] = useState(450);

  const partnerInfo = {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    rating: 4.8,
    totalDeliveries: 1250,
    vehicleType: 'Bike',
    vehicleNumber: 'CH01 AB 1234',
    joinDate: 'Jan 2024',
    verified: true
  };

  const stats = [
    {
      label: "Today's Earnings",
      value: `₹${todayEarnings}`,
      change: '+₹150',
      icon: DollarSign,
      color: 'green'
    },
    {
      label: 'Active Deliveries',
      value: '2',
      change: 'In Progress',
      icon: Truck,
      color: 'blue'
    },
    {
      label: 'Completed Today',
      value: '8',
      change: '2 more for bonus',
      icon: Package,
      color: 'purple'
    },
    {
      label: 'Rating',
      value: partnerInfo.rating,
      change: '1,250 deliveries',
      icon: Star,
      color: 'yellow'
    }
  ];

  const availableOrders = [
    {
      id: 'FAS2K3L8M9P',
      product: 'Premium Cotton Shirt',
      seller: {
        name: 'Fashion Hub',
        address: 'Sector 17, Chandigarh',
        distance: '2.3 km'
      },
      customer: {
        name: 'Rahul Sharma',
        address: 'House No. 123, Sector 17, Chandigarh',
        phone: '+91 98765 43210',
        distance: '1.5 km'
      },
      payment: {
        method: 'Prepaid',
        amount: 1632
      },
      earnings: 50,
      totalDistance: '3.8 km',
      estimatedTime: '25 mins'
    },
    {
      id: 'FAS1L2K3N4M',
      product: 'Casual Denim Jacket',
      seller: {
        name: 'Urban Style',
        address: 'Sector 22, Chandigarh',
        distance: '3.5 km'
      },
      customer: {
        name: 'Priya Singh',
        address: 'Flat 456, Sector 35, Chandigarh',
        phone: '+91 98765 54321',
        distance: '2.8 km'
      },
      payment: {
        method: 'COD',
        amount: 2849
      },
      earnings: 75,
      totalDistance: '6.3 km',
      estimatedTime: '35 mins'
    }
  ];

  const activeDeliveries = [
    {
      id: 'FAS5M6N7P8Q',
      product: 'Classic Black T-Shirt',
      status: 'picked_up',
      seller: {
        name: 'Trendz Store',
        address: 'Sector 17, Chandigarh'
      },
      customer: {
        name: 'Amit Kumar',
        address: 'House 789, Sector 35, Chandigarh',
        phone: '+91 98765 67890',
        distance: '2.1 km'
      },
      payment: {
        method: 'COD',
        amount: 849
      },
      earnings: 40,
      pickupTime: '3:15 PM',
      estimatedDelivery: '3:45 PM'
    }
  ];

  const completedDeliveries = [
    {
      id: 'FAS9P8Q7R6S',
      product: 'Slim Fit Jeans',
      customer: 'Neha Verma',
      earnings: 55,
      completedAt: '2:30 PM',
      rating: 5
    },
    {
      id: 'FAS3T4U5V6W',
      product: 'Summer Dress',
      customer: 'Ritu Sharma',
      earnings: 60,
      completedAt: '1:15 PM',
      rating: 5
    }
  ];

  const handleAcceptOrder = (orderId) => {
    const order = availableOrders.find(o => o.id === orderId);
    if (order) {
      setTodayEarnings(prev => prev + order.earnings);
    }
    alert(`Order ${orderId} accepted! Navigate to pickup location.`);
  };

  const handleRejectOrder = (orderId) => {
    alert(`Order ${orderId} rejected.`);
  };

  const handlePickedUp = (orderId) => {
    alert(`Order ${orderId} marked as picked up. Navigate to customer location.`);
  };

  const handleDelivered = (orderId) => {
    alert(`Order ${orderId} delivered successfully!`);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLocation(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const AvailableOrdersTab = () => (
    <div className="space-y-4">
      {availableOrders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">No Orders Available</h3>
          <p className="text-gray-400">New orders will appear here</p>
        </motion.div>
      ) : (
        availableOrders.map((order, idx) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">#{order.id}</h3>
                <p className="text-gray-400">{order.product}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-400">+₹{order.earnings}</div>
                <div className="text-xs text-gray-500">Your Earnings</div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-blue-500/10 border border-blue-500/50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Store className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold mb-1">Pickup from</div>
                    <div className="text-sm text-gray-300 mb-1">{order.seller.name}</div>
                    <div className="text-xs text-gray-400 mb-2">{order.seller.address}</div>
                    <div className="flex items-center gap-2 text-xs">
                      <Navigation className="w-3 h-3 text-blue-400" />
                      <span className="text-blue-400">{order.seller.distance} away</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-500/10 border border-green-500/50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Home className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold mb-1">Deliver to</div>
                    <div className="text-sm text-gray-300 mb-1">{order.customer.name}</div>
                    <div className="text-xs text-gray-400 mb-2">{order.customer.address}</div>
                    <div className="flex items-center gap-2 text-xs">
                      <Navigation className="w-3 h-3 text-green-400" />
                      <span className="text-green-400">{order.customer.distance} from pickup</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-700/30 rounded-xl">
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-1">Total Distance</div>
                <div className="font-bold">{order.totalDistance}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-1">Est. Time</div>
                <div className="font-bold">{order.estimatedTime}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400 mb-1">Payment</div>
                <div className={`font-bold ${order.payment.method === 'COD' ? 'text-orange-400' : 'text-green-400'}`}>
                  {order.payment.method}
                </div>
              </div>
            </div>

            {order.payment.method === 'COD' && (
              <div className="mb-4 p-3 bg-orange-500/10 border border-orange-500/50 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0" />
                <div className="text-sm">
                  <span className="font-semibold">Collect ₹{order.payment.amount}</span>
                  <span className="text-gray-400"> from customer on delivery</span>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRejectOrder(order.id)}
                className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-semibold transition-colors"
              >
                Decline
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(34, 197, 94, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAcceptOrder(order.id)}
                className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                Accept Order
              </motion.button>
            </div>
          </motion.div>
        ))
      )}
    </div>
  );

  const ActiveDeliveriesTab = () => (
    <div className="space-y-4">
      {activeDeliveries.map((order, idx) => (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <Truck className="w-6 h-6" />
                </motion.div>
                <div>
                  <div className="font-bold text-lg">#{order.id}</div>
                  <div className="text-sm opacity-90">{order.product}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">+₹{order.earnings}</div>
                <div className="text-xs opacity-90">Earnings</div>
              </div>
            </div>
          </div>

          <div className="p-6">
            {order.status === 'picked_up' ? (
              <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Check className="w-5 h-5 text-blue-400" />
                  <span className="font-semibold">Order Picked Up</span>
                </div>
                <div className="text-sm text-gray-400">Navigate to customer location for delivery</div>
              </div>
            ) : (
              <div className="mb-6 p-4 bg-orange-500/10 border border-orange-500 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5 text-orange-400 animate-pulse" />
                  <span className="font-semibold">En Route to Pickup</span>
                </div>
                <div className="text-sm text-gray-400">Navigate to seller location</div>
              </div>
            )}

            <div className="mb-4 p-4 bg-gray-700/30 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <Home className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <div className="font-semibold">{order.customer.name}</div>
                    <div className="text-xs text-gray-400">{order.customer.distance} away</div>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => window.location.href = `tel:${order.customer.phone}`}
                  className="w-10 h-10 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors"
                >
                  <Phone className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="text-sm text-gray-400">{order.customer.address}</div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold flex items-center justify-center gap-2 mb-3 transition-colors"
            >
              <Navigation className="w-5 h-5" />
              Start Navigation
            </motion.button>

            {order.status === 'picked_up' ? (
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(34, 197, 94, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleDelivered(order.id)}
                className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                Mark as Delivered
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handlePickedUp(order.id)}
                className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Package className="w-5 h-5" />
                Mark as Picked Up
              </motion.button>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );

  const CompletedDeliveriesTab = () => (
    <div className="space-y-4">
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-xl font-bold mb-4">Today's Completed Deliveries</h3>
        <div className="space-y-3">
          {completedDeliveries.map((delivery, idx) => (
            <motion.div
              key={delivery.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <div className="font-semibold mb-1">#{delivery.id}</div>
                  <div className="text-sm text-gray-400">{delivery.customer} • {delivery.product}</div>
                  <div className="text-xs text-gray-500 mt-1">Completed at {delivery.completedAt}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-green-400">+₹{delivery.earnings}</div>
                <div className="flex items-center gap-1 justify-end mt-1">
                  {[...Array(delivery.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const EarningsTab = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-6"
        >
          <DollarSign className="w-12 h-12 mb-4 opacity-80" />
          <div className="text-sm opacity-90 mb-1">Today's Earnings</div>
          <div className="text-4xl font-bold">₹{todayEarnings}</div>
          <div className="text-sm opacity-80 mt-2">8 deliveries completed</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
        >
          <Calendar className="w-12 h-12 text-blue-400 mb-4" />
          <div className="text-sm text-gray-400 mb-1">This Week</div>
          <div className="text-4xl font-bold">₹3,240</div>
          <div className="text-sm text-gray-500 mt-2">52 deliveries</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
        >
          <TrendingUp className="w-12 h-12 text-purple-400 mb-4" />
          <div className="text-sm text-gray-400 mb-1">This Month</div>
          <div className="text-4xl font-bold">₹12,580</div>
          <div className="text-sm text-gray-500 mt-2">234 deliveries</div>
        </motion.div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-xl font-bold mb-4">Earnings Breakdown</h3>
        <div className="space-y-3">
          {[
            { label: 'Base Earnings', amount: 400, color: 'blue' },
            { label: 'Distance Bonus', amount: 30, color: 'purple' },
            { label: 'Peak Hour Bonus', amount: 20, color: 'orange' },
            { label: 'Tips Received', amount: 0, color: 'green' }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-xl">
              <span className="text-gray-300">{item.label}</span>
              <span className={`font-bold text-${item.color}-400`}>+₹{item.amount}</span>
            </div>
          ))}
          <div className="pt-3 border-t border-gray-700 flex items-center justify-between">
            <span className="text-lg font-bold">Total Today</span>
            <span className="text-2xl font-bold text-green-400">₹{todayEarnings}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-xl font-bold mb-4">Performance Bonuses</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-yellow-500/10 border border-yellow-500/50 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-6 h-6 text-yellow-400" />
              <span className="font-semibold">10 Delivery Streak</span>
            </div>
            <div className="text-sm text-gray-400 mb-2">Complete 2 more deliveries</div>
            <div className="text-2xl font-bold text-yellow-400">+₹100 Bonus</div>
          </div>
          <div className="p-4 bg-purple-500/10 border border-purple-500/50 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-6 h-6 text-purple-400" />
              <span className="font-semibold">5-Star Rating</span>
            </div>
            <div className="text-sm text-gray-400 mb-2">Maintain for 20 orders</div>
            <div className="text-2xl font-bold text-purple-400">+₹200 Bonus</div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-xl font-bold">
                {partnerInfo.name.charAt(0)}
              </div>
              <div>
                <h2 className="font-bold text-lg">{partnerInfo.name}</h2>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  <span>{partnerInfo.rating}</span>
                  <span>•</span>
                  <span>{partnerInfo.totalDeliveries} deliveries</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOnline(!isOnline)}
                className={`px-6 py-2 rounded-full font-semibold flex items-center gap-2 transition-colors ${
                  isOnline
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                <Activity className="w-4 h-4" />
                {isOnline ? 'Online' : 'Offline'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Settings className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-500/20 rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-400`} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex gap-3 mb-6 overflow-x-auto">
          {[
            { id: 'available', label: 'Available Orders', count: availableOrders.length },
            { id: 'active', label: 'Active Deliveries', count: activeDeliveries.length },
            { id: 'completed', label: 'Completed', count: completedDeliveries.length },
            { id: 'earnings', label: 'Earnings', count: null }
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                  : 'bg-gray-800/50 border border-gray-700 hover:border-purple-500'
              }`}
            >
              {tab.label}
              {tab.count !== null && (
                <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'available' && <AvailableOrdersTab />}
            {activeTab === 'active' && <ActiveDeliveriesTab />}
            {activeTab === 'completed' && <CompletedDeliveriesTab />}
            {activeTab === 'earnings' && <EarningsTab />}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="fixed bottom-6 right-6 flex flex-col gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg"
          >
            <Zap className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default DeliveryPartnerDashboard;