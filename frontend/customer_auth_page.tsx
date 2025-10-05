import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Lock, User, ArrowLeft, Chrome, Eye, EyeOff, Sparkles } from 'lucide-react';

const CustomerAuthPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [authMethod, setAuthMethod] = useState('email'); // 'email', 'phone', 'google'
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    otp: ''
  });
  const [otpSent, setOtpSent] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOTP = () => {
    setOtpSent(true);
    // Here you would call your backend API to send OTP
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle authentication logic
    console.log('Form submitted:', formData);
  };

  const FloatingOrb = ({ color, size, duration, delay }) => (
    <motion.div
      className={`absolute ${size} ${color} rounded-full blur-3xl opacity-20`}
      animate={{
        x: [0, 100, 0],
        y: [0, -100, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden relative flex items-center justify-center p-4">
      {/* Animated Background Orbs */}
      <FloatingOrb color="bg-purple-600" size="w-96 h-96" duration={8} delay={0} />
      <FloatingOrb color="bg-pink-600" size="w-80 h-80" duration={10} delay={2} />
      <FloatingOrb color="bg-blue-600" size="w-72 h-72" duration={12} delay={4} />

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(147, 51, 234, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(147, 51, 234, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: -5 }}
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </motion.button>

      {/* Main Auth Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-gray-800/40 backdrop-blur-xl rounded-3xl p-8 border border-gray-700 shadow-2xl">
          {/* Logo & Title */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <div className="flex justify-center mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8" />
              </motion.div>
            </div>
            <h2 className="text-3xl font-bold mb-2">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h2>
            <p className="text-gray-400">
              {isSignUp ? 'Start your fashion journey' : 'Sign in to continue shopping'}
            </p>
          </motion.div>

          {/* Toggle Sign In / Sign Up */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex bg-gray-700/50 rounded-full p-1 mb-6"
          >
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 py-2 rounded-full transition-all ${
                !isSignUp ? 'bg-purple-600 text-white' : 'text-gray-400'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 py-2 rounded-full transition-all ${
                isSignUp ? 'bg-purple-600 text-white' : 'text-gray-400'
              }`}
            >
              Sign Up
            </button>
          </motion.div>

          {/* Auth Method Selection */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-3 mb-6"
          >
            {[
              { id: 'email', icon: Mail, label: 'Email' },
              { id: 'phone', icon: Phone, label: 'Phone' },
              { id: 'google', icon: Chrome, label: 'Google' }
            ].map((method) => {
              const Icon = method.icon;
              return (
                <motion.button
                  key={method.id}
                  onClick={() => {
                    setAuthMethod(method.id);
                    setOtpSent(false);
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-xl border transition-all ${
                    authMethod === method.id
                      ? 'bg-purple-600 border-purple-500'
                      : 'bg-gray-700/50 border-gray-600 hover:border-gray-500'
                  }`}
                >
                  <Icon className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs">{method.label}</span>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Form */}
          <AnimatePresence mode="wait">
            <motion.form
              key={authMethod}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Google Auth */}
              {authMethod === 'google' && (
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-white text-gray-900 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  <Chrome className="w-5 h-5" />
                  Continue with Google
                </motion.button>
              )}

              {/* Email Auth */}
              {authMethod === 'email' && (
                <>
                  {isSignUp && (
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-purple-500 transition-colors"
                        />
                      </div>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className="w-full bg-gray-700/50 border border-gray-600 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="••••••••"
                        className="w-full bg-gray-700/50 border border-gray-600 rounded-xl py-3 pl-11 pr-12 focus:outline-none focus:border-purple-500 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Phone Auth with OTP */}
              {authMethod === 'phone' && (
                <>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full bg-gray-700/50 border border-gray-600 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-purple-500 transition-colors"
                        disabled={otpSent}
                      />
                    </div>
                  </div>

                  {!otpSent ? (
                    <motion.button
                      type="button"
                      onClick={handleSendOTP}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                    >
                      Send OTP
                    </motion.button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">Enter OTP</label>
                        <input
                          type="text"
                          name="otp"
                          value={formData.otp}
                          onChange={handleInputChange}
                          placeholder="123456"
                          maxLength={6}
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-xl py-3 px-4 text-center text-2xl tracking-widest focus:outline-none focus:border-purple-500 transition-colors"
                        />
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Didn't receive code?</span>
                        <button type="button" className="text-purple-400 hover:text-purple-300">
                          Resend
                        </button>
                      </div>
                    </motion.div>
                  )}
                </>
              )}

              {/* Submit Button */}
              {authMethod !== 'phone' || otpSent ? (
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(147, 51, 234, 0.5)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:opacity-90 transition-opacity mt-6"
                >
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </motion.button>
              ) : null}

              {/* Forgot Password */}
              {authMethod === 'email' && !isSignUp && (
                <div className="text-center">
                  <button type="button" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">
                    Forgot Password?
                  </button>
                </div>
              )}
            </motion.form>
          </AnimatePresence>

          {/* Terms & Privacy */}
          {isSignUp && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xs text-gray-500 text-center mt-6"
            >
              By signing up, you agree to our{' '}
              <a href="#" className="text-purple-400 hover:text-purple-300">Terms</a>
              {' '}and{' '}
              <a href="#" className="text-purple-400 hover:text-purple-300">Privacy Policy</a>
            </motion.p>
          )}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center mt-6 text-gray-400 text-sm"
        >
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-purple-400 hover:text-purple-300 font-semibold"
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CustomerAuthPage;