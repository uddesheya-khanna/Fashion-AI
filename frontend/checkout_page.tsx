import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, MapPin, Edit, Plus, CreditCard, Smartphone, 
  Building, Wallet, Check, Lock, ShoppingBag, Truck, 
  PackageCheck, AlertCircle, ChevronRight, X, Home, Briefcase, Loader2
} from 'lucide-react';

const CheckoutPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'home',
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      address: 'House No. 123, Sector 17',
      landmark: 'Near City Center Mall',
      city: 'Chandigarh',
      state: 'Chandigarh',
      pincode: '160017',
      isDefault: true
    },
    {
      id: 2,
      type: 'work',
      name: 'Rahul Sharma',
      phone: '+91 98765 43210',
      address: 'Office 456, IT Park',
      landmark: 'Tower B, 5th Floor',
      city: 'Mohali',
      state: 'Punjab',
      pincode: '160055',
      isDefault: false
    }
  ]);

  const [newAddress, setNewAddress] = useState({
    name: '',
    phone: '',
    address: '',
    landmark: '',
    city: '',
    state: '',
    pincode: '',
    type: 'home'
  });

  const orderItems = [
    {
      id: 1,
      name: 'Premium Cotton Shirt',
      color: 'Navy Blue',
      size: 'M',
      price: 1299,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=200',
      seller: 'Fashion Hub',
      distance: '2.3 km'
    }
  ];

  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI',
      icon: Smartphone,
      options: ['GPay', 'PhonePe', 'Paytm', 'Amazon Pay'],
      popular: true
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      options: ['Visa', 'Mastercard', 'RuPay', 'American Express']
    },
    {
      id: 'wallet',
      name: 'Wallets',
      icon: Wallet,
      options: ['Paytm Wallet', 'PhonePe Wallet', 'Amazon Pay Balance', 'Mobikwik']
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: Building,
      options: ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'Other Banks']
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: PackageCheck,
      options: ['Pay when you receive']
    }
  ];

  const calculateTotals = () => {
    const subtotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCharges = 50;
    const platformFee = Math.round(subtotal * 0.05);
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + deliveryCharges + platformFee + gst;
    
    return { subtotal, deliveryCharges, platformFee, gst, total };
  };

  const totals = calculateTotals();

  const handleAddAddress = () => {
    const newAddr = {
      ...newAddress,
      id: addresses.length + 1,
      isDefault: addresses.length === 0
    };
    setAddresses([...addresses, newAddr]);
    setSelectedAddress(newAddr.id);
    setShowAddressForm(false);
    setNewAddress({
      name: '',
      phone: '',
      address: '',
      landmark: '',
      city: '',
      state: '',
      pincode: '',
      type: 'home'
    });
  };

  const handlePlaceOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setOrderPlaced(true);
    }, 2000);
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center gap-4 mb-8">
      {[
        { num: 1, label: 'Address' },
        { num: 2, label: 'Payment' },
        { num: 3, label: 'Review' }
      ].map((step, idx) => (
        <React.Fragment key={step.num}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-3"
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
              currentStep >= step.num
                ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                : 'bg-gray-700 text-gray-500'
            }`}>
              {currentStep > step.num ? <Check className="w-6 h-6" /> : step.num}
            </div>
            <span className={`text-sm font-semibold ${
              currentStep >= step.num ? 'text-white' : 'text-gray-500'
            }`}>
              {step.label}
            </span>
          </motion.div>
          {idx < 2 && (
            <div className={`w-12 h-1 rounded transition-colors ${
              currentStep > step.num ? 'bg-purple-600' : 'bg-gray-700'
            }`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center p-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="max-w-2xl w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-32 h-32 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Check className="w-16 h-16" />
          </motion.div>

          <h1 className="text-5xl font-bold mb-4">Order Placed! 🎉</h1>
          <p className="text-xl text-gray-400 mb-8">Your fashion journey begins now</p>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 mb-8">
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl mb-2">📦</div>
                <div className="font-bold mb-1">Order ID</div>
                <div className="text-sm text-purple-400">#FAS{Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">💰</div>
                <div className="font-bold mb-1">Amount Paid</div>
                <div className="text-sm text-green-400">₹{totals.total}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl mb-2">🚚</div>
                <div className="font-bold mb-1">Delivery</div>
                <div className="text-sm text-gray-400">2-3 Days</div>
              </div>
            </div>

            <div className="bg-gray-900/50 rounded-xl p-6 mb-6">
              <h3 className="font-bold mb-4">What's Next?</h3>
              <div className="space-y-3 text-left">
                {[
                  { icon: '✅', text: 'Order confirmed with seller', status: 'Done' },
                  { icon: '📞', text: 'Seller will confirm your order', status: 'Pending' },
                  { icon: '🚴', text: 'Delivery partner assigned', status: 'Pending' },
                  { icon: '📍', text: 'Track delivery in real-time', status: 'Soon' }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span>{item.text}</span>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      item.status === 'Done' ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'
                    }`}>
                      {item.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-4 bg-gray-800 border border-gray-700 rounded-xl font-semibold hover:border-purple-500 transition-colors"
            >
              View Order Details
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold"
            >
              Continue Shopping
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-green-500" />
            <span className="text-sm text-gray-400">Secure Checkout</span>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <StepIndicator />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="address"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold mb-4">Select Delivery Address</h2>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setShowAddressForm(true)}
                    className="w-full p-6 bg-gray-800/30 border-2 border-dashed border-gray-600 rounded-xl hover:border-purple-500 transition-colors flex items-center justify-center gap-3"
                  >
                    <Plus className="w-6 h-6" />
                    <span className="font-semibold">Add New Address</span>
                  </motion.button>

                  {addresses.map((address) => (
                    <motion.div
                      key={address.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedAddress(address.id)}
                      className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedAddress === address.id
                          ? 'bg-purple-600/10 border-purple-500'
                          : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            address.type === 'home' ? 'bg-blue-500/20' : 'bg-orange-500/20'
                          }`}>
                            {address.type === 'home' ? <Home className="w-5 h-5 text-blue-400" /> : <Briefcase className="w-5 h-5 text-orange-400" />}
                          </div>
                          <div>
                            <span className="font-bold text-lg capitalize">{address.type}</span>
                            {address.isDefault && (
                              <span className="ml-2 px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Default</span>
                            )}
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-white">
                          <Edit className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="space-y-2 text-gray-300">
                        <div className="font-semibold">{address.name}</div>
                        <div className="text-sm">{address.phone}</div>
                        <div className="text-sm">{address.address}</div>
                        <div className="text-sm">{address.landmark}</div>
                        <div className="text-sm">{address.city}, {address.state} - {address.pincode}</div>
                      </div>

                      {selectedAddress === address.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute top-4 right-4 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center"
                        >
                          <Check className="w-5 h-5" />
                        </motion.div>
                      )}
                    </motion.div>
                  ))}

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => selectedAddress && setCurrentStep(2)}
                    disabled={!selectedAddress}
                    className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 ${
                      selectedAddress
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Continue to Payment
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold mb-4">Choose Payment Method</h2>

                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <motion.div
                        key={method.id}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedPayment === method.id
                            ? 'bg-purple-600/10 border-purple-500'
                            : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center">
                              <Icon className="w-6 h-6 text-purple-400" />
                            </div>
                            <div>
                              <div className="font-bold text-lg">{method.name}</div>
                              {method.popular && (
                                <span className="text-xs text-purple-400">Most Popular</span>
                              )}
                            </div>
                          </div>
                          {selectedPayment === method.id && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center"
                            >
                              <Check className="w-5 h-5" />
                            </motion.div>
                          )}
                        </div>

                        {selectedPayment === method.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-700"
                          >
                            {method.options.map((option) => (
                              <motion.button
                                key={option}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-3 bg-gray-700/50 rounded-lg text-sm hover:bg-gray-700 transition-colors"
                              >
                                {option}
                              </motion.button>
                            ))}
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}

                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCurrentStep(1)}
                      className="flex-1 py-4 bg-gray-800 border border-gray-700 rounded-xl font-semibold hover:border-purple-500 transition-colors"
                    >
                      Back
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => selectedPayment && setCurrentStep(3)}
                      disabled={!selectedPayment}
                      className={`flex-1 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 ${
                        selectedPayment
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90'
                          : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      Review Order
                      <ChevronRight className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold">Review Your Order</h2>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">Delivery Address</h3>
                      <button onClick={() => setCurrentStep(1)} className="text-purple-400 text-sm hover:text-purple-300">
                        Change
                      </button>
                    </div>
                    {addresses.find(a => a.id === selectedAddress) && (
                      <div className="text-gray-300 space-y-1 text-sm">
                        <div className="font-semibold">{addresses.find(a => a.id === selectedAddress).name}</div>
                        <div>{addresses.find(a => a.id === selectedAddress).address}</div>
                        <div>{addresses.find(a => a.id === selectedAddress).city}, {addresses.find(a => a.id === selectedAddress).state} - {addresses.find(a => a.id === selectedAddress).pincode}</div>
                      </div>
                    )}
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg">Payment Method</h3>
                      <button onClick={() => setCurrentStep(2)} className="text-purple-400 text-sm hover:text-purple-300">
                        Change
                      </button>
                    </div>
                    <div className="text-gray-300 capitalize">
                      {paymentMethods.find(p => p.id === selectedPayment)?.name}
                    </div>
                  </div>

                  <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-xl p-4 flex gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                    <div className="text-sm">
                      <div className="font-bold text-yellow-500 mb-1">Order Confirmation Process</div>
                      <div className="text-gray-300">After placing order, the seller will confirm availability. Once confirmed, a delivery partner will be assigned and you can track your order in real-time.</div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCurrentStep(2)}
                      className="flex-1 py-4 bg-gray-800 border border-gray-700 rounded-xl font-semibold hover:border-purple-500 transition-colors"
                    >
                      Back
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(168, 85, 247, 0.6)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handlePlaceOrder}
                      disabled={isProcessing}
                      className="flex-1 py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isProcessing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Loader2 className="w-5 h-5" />
                          </motion.div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <Lock className="w-5 h-5" />
                          Place Order - ₹{totals.total}
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 sticky top-24"
            >
              <h3 className="text-xl font-bold mb-4">Order Summary</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-gray-700">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 line-clamp-1">{item.name}</h4>
                      <div className="text-xs text-gray-400 space-y-1">
                        <div>Color: {item.color} • Size: {item.size}</div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{item.seller} • {item.distance}</span>
                        </div>
                      </div>
                      <div className="font-bold text-purple-400 mt-1">₹{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal</span>
                  <span>₹{totals.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Delivery Charges</span>
                  <span>₹{totals.deliveryCharges}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Platform Fee (5%)</span>
                  <span>₹{totals.platformFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">GST (18%)</span>
                  <span>₹{totals.gst}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">Total Amount</span>
                  <span className="text-2xl font-bold text-purple-400">₹{totals.total}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700 space-y-3 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-green-500" />
                  <span>100% Secure Payments</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-blue-500" />
                  <span>Real-time Delivery Tracking</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-purple-500" />
                  <span>7-Day Easy Returns</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;