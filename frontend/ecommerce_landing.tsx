import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Store, Truck, Shield, Sparkles, Map, Zap } from 'lucide-react';

const LandingPage = () => {
  const [selectedUserType, setSelectedUserType] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const userTypes = [
    {
      id: 'customer',
      title: 'Customer',
      subtitle: 'Browse & Shop with AI Try-On',
      icon: ShoppingBag,
      gradient: 'from-purple-600 to-pink-600',
      features: ['AI Outfit Try-On', 'Local Sellers', 'Real-time Tracking']
    },
    {
      id: 'seller',
      title: 'Seller',
      subtitle: 'Sell Your Fashion Collection',
      icon: Store,
      gradient: 'from-blue-600 to-cyan-600',
      features: ['Easy Product Upload', 'Order Management', 'Analytics Dashboard']
    },
    {
      id: 'porter',
      title: 'Delivery Partner',
      subtitle: 'Deliver & Earn',
      icon: Truck,
      gradient: 'from-green-600 to-emerald-600',
      features: ['Flexible Hours', 'Real-time Navigation', 'Instant Payouts']
    },
    {
      id: 'admin',
      title: 'Admin',
      subtitle: 'Manage Everything',
      icon: Shield,
      gradient: 'from-orange-600 to-red-600',
      features: ['Full Control', 'Analytics', 'User Management']
    }
  ];

  const FloatingParticle = ({ delay }) => (
    <motion.div
      className="absolute w-2 h-2 bg-purple-500/30 rounded-full"
      initial={{ x: Math.random() * window.innerWidth, y: -20 }}
      animate={{
        y: window.innerHeight + 20,
        x: Math.random() * window.innerWidth
      }}
      transition={{
        duration: Math.random() * 10 + 10,
        repeat: Infinity,
        delay: delay,
        ease: "linear"
      }}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden relative">
      {/* Animated Background Particles */}
      {[...Array(20)].map((_, i) => (
        <FloatingParticle key={i} delay={i * 0.5} />
      ))}

      {/* Animated Gradient Overlay */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 0% 0%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 100% 100%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 0% 100%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 100% 0%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)',
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="p-6 flex justify-between items-center"
        >
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles className="w-8 h-8 text-purple-500" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              FashionAI
            </h1>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(147, 51, 234, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-purple-600 rounded-full font-semibold hover:bg-purple-700 transition-colors"
          >
            About Us
          </motion.button>
        </motion.header>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center mt-20 px-6"
        >
          <motion.h2
            className="text-6xl md:text-7xl font-bold mb-6"
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 5, repeat: Infinity }}
            style={{
              backgroundImage: 'linear-gradient(90deg, #fff, #a855f7, #ec4899, #fff)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Fashion Meets AI
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-gray-400 mb-4"
          >
            Try before you buy with AI-powered virtual fitting rooms
          </motion.p>
          <div className="flex justify-center gap-6 text-sm text-gray-500 mb-16">
            <motion.div
              whileHover={{ y: -2 }}
              className="flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-yellow-500" />
              <span>Instant Try-On</span>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              className="flex items-center gap-2"
            >
              <Map className="w-4 h-4 text-blue-500" />
              <span>Local Sellers</span>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              className="flex items-center gap-2"
            >
              <Truck className="w-4 h-4 text-green-500" />
              <span>Fast Delivery</span>
            </motion.div>
          </div>
        </motion.div>

        {/* User Type Selection */}
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-3xl font-bold text-center mb-12"
          >
            Choose Your Journey
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userTypes.map((type, index) => {
              const Icon = type.icon;
              const isHovered = hoveredCard === type.id;

              return (
                <motion.div
                  key={type.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                  whileHover={{ y: -10 }}
                  onMouseEnter={() => setHoveredCard(type.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => setSelectedUserType(type.id)}
                  className="cursor-pointer relative group"
                >
                  <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-all overflow-hidden">
                    {/* Gradient Background on Hover */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${type.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    />

                    {/* Glow Effect */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`absolute -inset-1 bg-gradient-to-r ${type.gradient} opacity-20 blur-xl`}
                        />
                      )}
                    </AnimatePresence>

                    <div className="relative z-10">
                      <motion.div
                        animate={isHovered ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${type.gradient} flex items-center justify-center mb-4 mx-auto`}
                      >
                        <Icon className="w-8 h-8" />
                      </motion.div>

                      <h4 className="text-2xl font-bold mb-2 text-center">{type.title}</h4>
                      <p className="text-gray-400 text-sm mb-4 text-center">{type.subtitle}</p>

                      <div className="space-y-2">
                        {type.features.map((feature, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ x: -20, opacity: 0 }}
                            animate={isHovered ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center gap-2 text-sm text-gray-500"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                            <span>{feature}</span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full mt-6 py-3 rounded-lg bg-gradient-to-r ${type.gradient} font-semibold opacity-0 group-hover:opacity-100 transition-opacity`}
                      >
                        Get Started
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto px-6 py-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Why Choose FashionAI?</h3>
            <p className="text-gray-400">Experience the future of online fashion shopping</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'AI Virtual Try-On', desc: 'See how clothes look on you before buying', icon: '✨' },
              { title: 'Local Sellers', desc: 'Support nearby businesses, faster delivery', icon: '📍' },
              { title: 'Secure Payments', desc: 'UPI, Cards, Wallets - all supported', icon: '🔒' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;