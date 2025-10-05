import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Users, ShoppingBag, Truck, DollarSign, 
  TrendingUp, Package, Store, Activity, AlertCircle, 
  Settings, Bell, Search, Filter, Download, Eye, 
  Ban, CheckCircle, XCircle, MapPin, BarChart3, 
  PieChart, Calendar, Clock, Star, ArrowUp, ArrowDown,
  Menu, X, ChevronDown, RefreshCw, Zap, Shield
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [timeRange, setTimeRange] = useState('today');
  const [selectedUser, setSelectedUser] = useState(null);

  const overviewStats = [
    {
      label: 'Total Revenue',
      value: '₹8,45,680',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'green',
      description: 'vs last month'
    },
    {
      label: 'Active Orders',
      value: '156',
      change: '+8',
      trend: 'up',
      icon: ShoppingBag,
      color: 'blue',
      description: 'in progress'
    },
    {
      label: 'Total Users',
      value: '2,847',
      change: '+145',
      trend: 'up',
      icon: Users,
      color: 'purple',
      description: 'this month'
    },
    {
      label: 'Platform Fee',
      value: '₹42,284',
      change: '+15.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'orange',
      description: '5% commission'
    }
  ];

  const recentOrders = [
    {
      id: 'FAS2K3L8M9P',
      customer: 'Rahul Sharma',
      seller: 'Fashion Hub',
      delivery: 'Rajesh Kumar',
      amount: 1632,
      status: 'in_transit',
      time: '15 mins ago',
      location: 'Sector 17, Chandigarh'
    },
    {
      id: 'FAS1L2K3N4M',
      customer: 'Priya Singh',
      seller: 'Urban Style',
      delivery: 'Amit Patel',
      amount: 2849,
      status: 'delivered',
      time: '1 hour ago',
      location: 'Sector 22, Chandigarh'
    },
    {
      id: 'FAS5M6N7P8Q',
      customer: 'Amit Kumar',
      seller: 'Trendz Store',
      delivery: 'Pending',
      amount: 849,
      status: 'confirmed',
      time: '2 hours ago',
      location: 'Sector 35, Chandigarh'
    }
  ];

  const userCategories = [
    { type: 'Customers', count: 2145, active: 1876, icon: Users, color: 'blue' },
    { type: 'Sellers', count: 156, active: 134, icon: Store, color: 'purple' },
    { type: 'Delivery Partners', count: 546, active: 342, icon: Truck, color: 'green' }
  ];

  const topSellers = [
    { name: 'Fashion Hub', revenue: '₹1,24,560', orders: 234, rating: 4.8 },
    { name: 'Urban Style', revenue: '₹98,450', orders: 189, rating: 4.7 },
    { name: 'Trendz Store', revenue: '₹87,230', orders: 156, rating: 4.6 }
  ];

  const revenueBreakdown = [
    { label: 'Product Sales', amount: 803396, percentage: 95 },
    { label: 'Platform Fee (5%)', amount: 42284, percentage: 5 }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-orange-500/20 text-orange-400 border-orange-500';
      case 'confirmed': return 'bg-blue-500/20 text-blue-400 border-blue-500';
      case 'in_transit': return 'bg-purple-500/20 text-purple-400 border-purple-500';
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
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          {sidebarOpen && (
            <div>
              <h3 className="font-bold">Admin Panel</h3>
              <p className="text-xs text-gray-400">FashionAI</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'orders', label: 'Orders', icon: ShoppingBag },
          { id: 'users', label: 'Users', icon: Users },
          { id: 'sellers', label: 'Sellers', icon: Store },
          { id: 'delivery', label: 'Delivery', icon: Truck },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'revenue', label: 'Revenue', icon: DollarSign }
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

      <div className="p-4 border-t border-gray-700">
        <motion.button
          whileHover={{ x: 5 }}
          className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-gray-700/50 hover:text-white rounded-xl transition-colors"
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          {sidebarOpen && <span>Settings</span>}
        </motion.button>
      </div>
    </motion.div>
  );

  const OverviewTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, idx) => {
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
                <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                  stat.trend === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {stat.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Recent Orders</h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="text-sm text-purple-400 hover:text-purple-300"
            >
              View All
            </motion.button>
          </div>

          <div className="space-y-4">
            {recentOrders.map((order, idx) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-4 bg-gray-700/30 rounded-xl"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold">#{order.id}</span>
                      <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(order.status)}`}>
                        {order.status.replace('_', ' ')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">{order.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-purple-400">₹{order.amount}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Customer</p>
                    <p className="text-gray-300">{order.customer}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Seller</p>
                    <p className="text-gray-300">{order.seller}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Delivery</p>
                    <p className="text-gray-300">{order.delivery}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                  <MapPin className="w-3 h-3" />
                  <span>{order.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4">User Categories</h3>
            <div className="space-y-4">
              {userCategories.map((category, idx) => {
                const Icon = category.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 bg-gray-700/30 rounded-xl"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 bg-${category.color}-500/20 rounded-lg flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 text-${category.color}-400`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{category.type}</p>
                        <p className="text-xs text-gray-500">{category.active} active now</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">{category.count}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <h3 className="text-xl font-bold mb-4">Top Sellers</h3>
            <div className="space-y-3">
              {topSellers.map((seller, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold mb-1">{seller.name}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span>{seller.rating}</span>
                      <span>•</span>
                      <span>{seller.orders} orders</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-400">{seller.revenue}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const OrdersTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">All Orders</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search orders..."
              className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:border-purple-500"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl flex items-center gap-2 hover:border-purple-500 transition-colors"
          >
            <Filter className="w-5 h-5" />
            Filter
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-xl flex items-center gap-2 transition-colors"
          >
            <Download className="w-5 h-5" />
            Export
          </motion.button>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="text-left p-4 font-semibold">Order ID</th>
                <th className="text-left p-4 font-semibold">Customer</th>
                <th className="text-left p-4 font-semibold">Seller</th>
                <th className="text-left p-4 font-semibold">Amount</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Time</th>
                <th className="text-left p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, idx) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="border-t border-gray-700 hover:bg-gray-700/30 transition-colors"
                >
                  <td className="p-4 font-mono font-semibold">#{order.id}</td>
                  <td className="p-4">{order.customer}</td>
                  <td className="p-4 text-gray-400">{order.seller}</td>
                  <td className="p-4 font-bold text-purple-400">₹{order.amount}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400 text-sm">{order.time}</td>
                  <td className="p-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4 text-blue-400" />
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const RevenueTab = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Revenue Analytics</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-6">
          <DollarSign className="w-12 h-12 mb-4 opacity-80" />
          <p className="text-sm opacity-90 mb-1">Total Platform Revenue</p>
          <h3 className="text-5xl font-bold mb-2">₹8,45,680</h3>
          <div className="flex items-center gap-2 text-sm">
            <ArrowUp className="w-4 h-4" />
            <span>+12.5% from last month</span>
          </div>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
          <h3 className="text-xl font-bold mb-4">Revenue Breakdown</h3>
          <div className="space-y-4">
            {revenueBreakdown.map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="font-bold">₹{item.amount.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.percentage}%` }}
                    transition={{ duration: 1, delay: idx * 0.2 }}
                    className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: 'Today', amount: '₹28,450', icon: Calendar },
          { label: 'This Week', amount: '₹1,89,680', icon: Activity },
          { label: 'This Month', amount: '₹8,45,680', icon: TrendingUp }
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
            >
              <Icon className="w-10 h-10 text-purple-400 mb-3" />
              <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold">{stat.amount}</h3>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <h3 className="text-xl font-bold mb-4">Payment Methods Distribution</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { method: 'UPI', percentage: 45, color: 'purple' },
            { method: 'Cards', percentage: 30, color: 'blue' },
            { method: 'Wallets', percentage: 15, color: 'green' },
            { method: 'COD', percentage: 10, color: 'orange' }
          ].map((payment, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="text-center p-4 bg-gray-700/30 rounded-xl"
            >
              <div className="text-3xl font-bold mb-1">{payment.percentage}%</div>
              <div className="text-sm text-gray-400">{payment.method}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex">
      <Sidebar />

      <div className="flex-1 overflow-auto">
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
              <div>
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-sm text-gray-400">Welcome back, Admin</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:border-purple-500"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <RefreshCw className="w-6 h-6" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative p-2 hover:bg-gray-800 rounded-lg transition-colors"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </motion.button>

              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center font-bold">
                A
              </div>
            </div>
          </div>
        </motion.header>

        <div className="p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'overview' && <OverviewTab />}
              {activeTab === 'orders' && <OrdersTab />}
              {activeTab === 'revenue' && <RevenueTab />}
              {activeTab === 'users' && (
                <div className="text-center py-20">
                  <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Users Management</h3>
                  <p className="text-gray-400">User management interface coming soon</p>
                </div>
              )}
              {activeTab === 'sellers' && (
                <div className="text-center py-20">
                  <Store className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Sellers Management</h3>
                  <p className="text-gray-400">Seller management interface coming soon</p>
                </div>
              )}
              {activeTab === 'delivery' && (
                <div className="text-center py-20">
                  <Truck className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Delivery Management</h3>
                  <p className="text-gray-400">Delivery management interface coming soon</p>
                </div>
              )}
              {activeTab === 'analytics' && (
                <div className="text-center py-20">
                  <BarChart3 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Advanced Analytics</h3>
                  <p className="text-gray-400">Detailed analytics coming soon</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;