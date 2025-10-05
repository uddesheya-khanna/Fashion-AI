import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, ShoppingBag, TrendingUp, DollarSign, Plus, 
  Search, Filter, Edit, Trash2, Eye, EyeOff, Check, X,
  Upload, AlertCircle, Clock, Truck, BarChart3, Users, 
  Star, Bell, Settings, LogOut, Menu, ChevronDown, 
  ChevronRight, MapPin, Phone
} from 'lucide-react';

const SellerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview'); // overview, products, orders, analytics
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    price: '',
    originalPrice: '',
    description: '',
    sizes: [],
    colors: [],
    stock: '',
    images: []
  });

  const sellerInfo = {
    name: 'Fashion Hub',
    storeName: 'Fashion Hub',
    rating: 4.7,
    totalProducts: 45,
    totalOrders: 234,
    location: 'Sector 17, Chandigarh',
    phone: '+91 98765 12345',
    verified: true
  };

  const stats = [
    { 
      label: 'Total Revenue', 
      value: '₹2,45,680', 
      change: '+12.5%', 
      icon: DollarSign, 
      color: 'green',
      trend: 'up'
    },
    { 
      label: 'Pending Orders', 
      value: '8', 
      change: '3 urgent', 
      icon: Clock, 
      color: 'orange',
      trend: 'neutral'
    },
    { 
      label: 'Products Listed', 
      value: '45', 
      change: '+5 this week', 
      icon: Package, 
      color: 'blue',
      trend: 'up'
    },
    { 
      label: 'Customer Rating', 
      value: '4.7', 
      change: '234 reviews', 
      icon: Star, 
      color: 'yellow',
      trend: 'up'
    }
  ];

  const products = [
    {
      id: 1,
      name: 'Premium Cotton Shirt',
      category: 'Shirts',
      price: 1299,
      originalPrice: 1999,
      stock: 25,
      sales: 45,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=100',
      status: 'active',
      rating: 4.5
    },
    {
      id: 2,
      name: 'Casual Denim Jacket',
      category: 'Jackets',
      price: 2499,
      originalPrice: 3999,
      stock: 12,
      sales: 32,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=100',
      status: 'active',
      rating: 4.8
    },
    {
      id: 3,
      name: 'Classic Black T-Shirt',
      category: 'T-Shirts',
      price: 599,
      originalPrice: 999,
      stock: 0,
      sales: 89,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100',
      status: 'out_of_stock',
      rating: 4.3
    }
  ];

  const orders = [
    {
      id: 'FAS2K3L8M9P',
      customer: 'Rahul Sharma',
      product: 'Premium Cotton Shirt',
      amount: 1632,
      status: 'pending',
      date: 'Oct 5, 2025',
      time: '2:30 PM',
      address: 'House No. 123, Sector 17, Chandigarh',
      phone: '+91 98765 43210',
      paymentMethod: 'UPI'
    },
    {
      id: 'FAS1L2K3N4M',
      customer: 'Priya Singh',
      product: 'Casual Denim Jacket',
      amount: 2849,
      status: 'confirmed',
      date: 'Oct 5, 2025',
      time: '1:15 PM',
      address: 'Flat 456, Sector 22, Chandigarh',
      phone: '+91 98765 54321',
      paymentMethod: 'Card'
    },
    {
      id: 'FAS5M6N7P8Q',
      customer: 'Amit Kumar',
      product: 'Classic Black T-Shirt',
      amount: 849,
      status: 'shipped',
      date: 'Oct 4, 2025',
      time: '11:30 AM',
      address: 'House 789, Sector 35, Chandigarh',
      phone: '+91 98765 67890',
      paymentMethod: 'COD'
    }
  ];

  const handleAcceptOrder = (orderId) => {
    alert(`Order ${orderId} accepted! Delivery partner will be notified.`);
  };

  const handleRejectOrder = (orderId) => {
    alert(`Order ${orderId} rejected.`);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-orange-500/20 text-orange-400 border-orange-500';
      case 'confirmed': return 'bg-blue-500/20 text-blue-400 border-blue-500';
      case 'shipped': return 'bg-purple-500/20 text-purple-400 border-purple-500';
      case 'delivered': return 'bg-green-500/20 text-green-400 border-green-500';
      case 'cancelled': return 'bg-red-500/20 text-red-400 border-red-500';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500';
    }
  };

  const Sidebar = () => (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-800/50 backdrop-blur-sm border-r border-gray-700 flex flex-col transition-all duration-300`}
    >
      {/* Store Info */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0">
            {sellerInfo.storeName.charAt(0)}
          </div>
          {sidebarOpen && (
            <div className="flex-1 min-w-0">
              <h3 className="font-bold truncate">{sellerInfo.storeName}</h3>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                <span>{sellerInfo.rating}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {[
          { id: 'overview', label: 'Overview', icon: BarChart3 },
          { id: 'products', label: 'Products', icon: Package },
          { id: 'orders', label: 'Orders', icon: ShoppingBag },
          { id: 'analytics', label: 'Analytics', icon: TrendingUp }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 5 }}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                activeTab === item.id
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-semibold">{item.label}</span>}
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-700 space-y-2">
        <motion.button
          whileHover={{ x: 5 }}
          className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-700/50 hover:text-white rounded-xl transition-colors"
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {sidebarOpen && <span>Settings</span>}
        </motion.button>
        <motion.button
          whileHover={{ x: 5 }}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {sidebarOpen && <span>Logout</span>}
        </motion.button>
      </div>
    </motion.div>
  );

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <span className={`text-xs px-2 py-1 rounded-full ${
                  stat.trend === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Recent Orders</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => setActiveTab('orders')}
            className="text-purple-400 hover:text-purple-300 text-sm font-semibold flex items-center gap-1"
          >
            View All <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>

        <div className="space-y-4">
          {orders.slice(0, 3).map((order) => (
            <motion.div
              key={order.id}
              whileHover={{ x: 5 }}
              className="flex items-center justify-between p-4 bg-gray-700/30 rounded-xl"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-bold">#{order.id}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{order.customer} • {order.product}</p>
                <p className="text-xs text-gray-500 mt-1">{order.date} at {order.time}</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-purple-400">₹{order.amount}</p>
                {order.status === 'pending' && (
                  <div className="flex gap-2 mt-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleAcceptOrder(order.id)}
                      className="p-2 bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
                    >
                      <Check className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleRejectOrder(order.id)}
                      className="p-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  const ProductsTab = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Products</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddProduct(true)}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </motion.button>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-gray-800/50 border border-gray-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="px-6 py-3 bg-gray-800/50 border border-gray-700 rounded-xl flex items-center gap-2 hover:border-purple-500 transition-colors"
        >
          <Filter className="w-5 h-5" />
          <span>Filter</span>
        </motion.button>
      </div>

      {/* Products List */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="text-left p-4 font-semibold">Product</th>
                <th className="text-left p-4 font-semibold">Category</th>
                <th className="text-left p-4 font-semibold">Price</th>
                <th className="text-left p-4 font-semibold">Stock</th>
                <th className="text-left p-4 font-semibold">Sales</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, idx) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-t border-gray-700 hover:bg-gray-700/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div>
                        <p className="font-semibold">{product.name}</p>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          <span>{product.rating}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-400">{product.category}</td>
                  <td className="p-4">
                    <div>
                      <p className="font-bold text-purple-400">₹{product.price}</p>
                      <p className="text-xs text-gray-500 line-through">₹{product.originalPrice}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`font-semibold ${product.stock === 0 ? 'text-red-400' : product.stock < 10 ? 'text-orange-400' : 'text-green-400'}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="p-4 text-gray-400">{product.sales} sold</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      product.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {product.status === 'active' ? 'Active' : 'Out of Stock'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4 text-blue-400" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                      >
                        {product.status === 'active' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const OrdersTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Orders</h2>

      {/* Order Filters */}
      <div className="flex gap-3 overflow-x-auto">
        {['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map((filter) => (
          <motion.button
            key={filter}
            whileHover={{ scale: 1.05 }}
            className="px-6 py-2 bg-gray-800/50 border border-gray-700 rounded-full whitespace-nowrap hover:border-purple-500 transition-colors"
          >
            {filter}
          </motion.button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order, idx) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold">#{order.id}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-sm text-gray-400">{order.date} at {order.time}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-400">₹{order.amount}</p>
                <p className="text-xs text-gray-500">{order.paymentMethod}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-400" />
                  Customer Details
                </h4>
                <p className="text-sm text-gray-300 mb-1">{order.customer}</p>
                <p className="text-sm text-gray-400">{order.phone}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-green-400" />
                  Delivery Address
                </h4>
                <p className="text-sm text-gray-400">{order.address}</p>
              </div>
            </div>

            <div className="mb-4 p-4 bg-gray-700/30 rounded-xl">
              <p className="font-semibold mb-1">Product</p>
              <p className="text-gray-400">{order.product}</p>
            </div>

            {order.status === 'pending' && (
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAcceptOrder(order.id)}
                  className="flex-1 py-3 bg-green-600 hover:bg-green-700 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Check className="w-5 h-5" />
                  Accept Order
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleRejectOrder(order.id)}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-700 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <X className="w-5 h-5" />
                  Reject Order
                </motion.button>
              </div>
            )}

            {order.status === 'confirmed' && (
              <div className="flex items-center justify-between p-4 bg-blue-500/10 border border-blue-500 rounded-xl">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-blue-400" />
                  <span className="text-sm">Waiting for delivery partner assignment</span>
                </div>
                <Clock className="w-5 h-5 text-blue-400 animate-pulse" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );

  const AnalyticsTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Analytics</h2>
      
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 text-center">
        <BarChart3 className="w-16 h-16 text-purple-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Analytics Dashboard</h3>
        <p className="text-gray-400 mb-6">Detailed analytics and insights coming soon!</p>
        <div className="grid md:grid-cols-3 gap-6 text-left">
          <div className="bg-gray-700/30 rounded-xl p-4">
            <p className="text-sm text-gray-400 mb-1">This Month Sales</p>
            <p className="text-2xl font-bold text-green-400">₹45,680</p>
          </div>
          <div className="bg-gray-700/30 rounded-xl p-4">
            <p className="text-sm text-gray-400 mb-1">Total Customers</p>
            <p className="text-2xl font-bold text-blue-400">156</p>
          </div>
          <div className="bg-gray-700/30 rounded-xl p-4">
            <p className="text-sm text-gray-400 mb-1">Avg Order Value</p>
            <p className="text-2xl font-bold text-purple-400">₹1,049</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Top Bar */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 px-8 py-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <Menu className="w-6 h-6" />
              </motion.button>
              <h1 className="text-2xl font-bold">Seller Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 hover:bg-gray-700 rounded-lg transition-colors"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </motion.button>
              
              <div className="flex items-center gap-3 px-4 py-2 bg-gray-800 rounded-xl">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-sm font-bold">
                  {sellerInfo.name.charAt(0)}
                </div>
                <span className="font-semibold">{sellerInfo.name}</span>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Content Area */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'products' && <ProductsTab />}
            {activeTab === 'orders' && <OrdersTab />}
            {activeTab === 'analytics' && <AnalyticsTab />}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddProduct(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-gray-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
                <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Add New Product</h2>
                  <button
                    onClick={() => setShowAddProduct(false)}
                    className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Product Images */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Product Images</label>
                    <div className="grid grid-cols-4 gap-3">
                      {[1, 2, 3, 4].map((i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.05 }}
                          className="aspect-square bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl flex items-center justify-center cursor-pointer hover:border-purple-500 transition-colors"
                        >
                          <Upload className="w-8 h-8 text-gray-500" />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Product Name */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Product Name</label>
                    <input
                      type="text"
                      placeholder="Enter product name"
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Category</label>
                    <select className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors">
                      <option>Select Category</option>
                      <option>Shirts</option>
                      <option>T-Shirts</option>
                      <option>Jeans</option>
                      <option>Dresses</option>
                      <option>Jackets</option>
                      <option>Shoes</option>
                    </select>
                  </div>

                  {/* Price & Original Price */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Selling Price</label>
                      <input
                        type="number"
                        placeholder="₹1299"
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Original Price</label>
                      <input
                        type="number"
                        placeholder="₹1999"
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Description</label>
                    <textarea
                      rows={4}
                      placeholder="Describe your product..."
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Stock */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Stock Quantity</label>
                    <input
                      type="number"
                      placeholder="25"
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  {/* Sizes */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Available Sizes</label>
                    <div className="flex gap-3">
                      {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                        <motion.button
                          key={size}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 bg-gray-800 border border-gray-700 rounded-lg hover:border-purple-500 transition-colors"
                        >
                          {size}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Colors */}
                  <div>
                    <label className="block text-sm font-semibold mb-3">Available Colors</label>
                    <div className="flex gap-3">
                      {['#000000', '#FFFFFF', '#3B82F6', '#EF4444', '#10B981', '#F59E0B'].map((color) => (
                        <motion.button
                          key={color}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-12 h-12 rounded-lg border-2 border-gray-700 hover:border-purple-500 transition-colors"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex gap-4 pt-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowAddProduct(false)}
                      className="flex-1 py-3 bg-gray-800 border border-gray-700 rounded-xl font-semibold hover:border-purple-500 transition-colors"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold"
                    >
                      Add Product
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SellerDashboard;