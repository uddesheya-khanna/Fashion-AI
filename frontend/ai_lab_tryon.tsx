import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Upload, Camera, Sparkles, X, Check, RefreshCw, ShoppingCart, ArrowLeft, Loader2, Zap, Heart } from 'lucide-react';

const AILabTryOn = () => {
  const [step, setStep] = useState('upload'); // 'upload', 'processing', 'result', 'checkout'
  const [uploadedImage, setUploadedImage] = useState(null);
  const [tryOnResult, setTryOnResult] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragProgress, setDragProgress] = useState(0);
  
  const fileInputRef = useRef(null);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);

  const selectedProduct = {
    id: 1,
    name: 'Premium Cotton Shirt',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600',
    seller: 'Fashion Hub',
    color: 'Navy Blue'
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
        setStep('uploaded');
      };
      reader.readAsDataURL(file);
    }
  };

  const processWithAI = async () => {
    setStep('processing');
    setIsProcessing(true);

    // Simulate API call to Google Gemini
    // In production, you would call: 
    // const response = await fetch('/api/gemini-tryon', {
    //   method: 'POST',
    //   body: JSON.stringify({ userImage: uploadedImage, productImage: selectedProduct.image })
    // });

    setTimeout(() => {
      // Simulate AI result (in production, this would be the actual Gemini response)
      setTryOnResult('https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=600');
      setIsProcessing(false);
      setStep('result');
    }, 3000);
  };

  const handleDragEnd = (event, info) => {
    const threshold = 150;
    
    if (info.offset.x > threshold) {
      // Swiped right - Like it
      handleLike();
    } else if (info.offset.x < -threshold) {
      // Swiped left - Don't like it
      handleDislike();
    } else {
      // Reset position
      x.set(0);
    }
  };

  const handleLike = () => {
    setStep('checkout');
  };

  const handleDislike = () => {
    // Go back to product browsing
    setStep('upload');
    setUploadedImage(null);
    setTryOnResult(null);
  };

  const retryAI = () => {
    processWithAI();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 20%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 p-6 flex items-center justify-between"
      >
        <motion.button
          whileHover={{ x: -5 }}
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Shopping</span>
        </motion.button>

        <div className="flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-purple-500" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            AI Lab
          </h1>
        </div>

        <div className="w-24" /> {/* Spacer for center alignment */}
      </motion.header>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Upload Photo */}
          {step === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Product Preview */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold mb-4">Try This On</h2>
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-96 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{selectedProduct.name}</h3>
                    <p className="text-gray-400 mb-4">{selectedProduct.seller} • {selectedProduct.color}</p>
                    <div className="text-3xl font-bold text-purple-400">₹{selectedProduct.price}</div>
                  </div>
                </div>
              </motion.div>

              {/* Upload Area */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-3xl font-bold mb-2">Upload Your Photo</h2>
                  <p className="text-gray-400">See how this outfit looks on you with AI magic ✨</p>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onClick={() => fileInputRef.current?.click()}
                  className="relative bg-gray-800/30 backdrop-blur-sm rounded-2xl border-2 border-dashed border-gray-600 hover:border-purple-500 transition-all cursor-pointer overflow-hidden group"
                  style={{ minHeight: '400px' }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  {!uploadedImage ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                      >
                        <Upload className="w-12 h-12" />
                      </motion.div>
                      <h3 className="text-xl font-bold mb-2">Drop your photo here</h3>
                      <p className="text-gray-400 mb-4">or click to browse</p>
                      <div className="flex gap-4 text-sm text-gray-500">
                        <span>✓ Full body photo works best</span>
                        <span>✓ Clear lighting</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-full">
                      <img
                        src={uploadedImage}
                        alt="Uploaded"
                        className="w-full h-full object-cover"
                      />
                      <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedImage(null);
                        }}
                        className="absolute top-4 right-4 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </motion.button>
                    </div>
                  )}
                </motion.div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 py-4 bg-gray-800 border border-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2 hover:border-purple-500 transition-colors"
                  >
                    <Camera className="w-5 h-5" />
                    Take Photo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 py-4 bg-gray-800 border border-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2 hover:border-purple-500 transition-colors"
                  >
                    <Upload className="w-5 h-5" />
                    Upload Photo
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Step 1.5: Photo Uploaded - Ready to Process */}
          {step === 'uploaded' && (
            <motion.div
              key="uploaded"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-32 h-32 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-16 h-16" />
              </motion.div>

              <h2 className="text-4xl font-bold mb-4">Perfect! Photo Uploaded</h2>
              <p className="text-xl text-gray-400 mb-8">Ready to see the magic happen?</p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700">
                  <img src={uploadedImage} alt="Your photo" className="w-full h-64 object-cover" />
                  <div className="p-4 text-center font-semibold">Your Photo</div>
                </div>
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700">
                  <img src={selectedProduct.image} alt="Product" className="w-full h-64 object-cover" />
                  <div className="p-4 text-center font-semibold">{selectedProduct.name}</div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(168, 85, 247, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                onClick={processWithAI}
                className="px-12 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-xl flex items-center justify-center gap-3 mx-auto"
              >
                <Zap className="w-6 h-6" />
                Generate AI Try-On
              </motion.button>
            </motion.div>
          )}

          {/* Step 2: Processing with AI */}
          {step === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto text-center py-20"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 border-8 border-purple-600 border-t-transparent rounded-full mx-auto mb-8"
              />

              <h2 className="text-4xl font-bold mb-4">AI is Working Its Magic...</h2>
              <p className="text-xl text-gray-400 mb-8">Creating your virtual try-on</p>

              <div className="space-y-4 text-left max-w-md mx-auto">
                {[
                  { text: 'Analyzing your body shape', delay: 0 },
                  { text: 'Mapping outfit dimensions', delay: 0.5 },
                  { text: 'Generating realistic try-on', delay: 1 },
                  { text: 'Finalizing the look', delay: 1.5 }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: item.delay }}
                    className="flex items-center gap-3 bg-gray-800/30 p-4 rounded-lg"
                  >
                    <Loader2 className="w-5 h-5 animate-spin text-purple-500" />
                    <span>{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Result with Swipe Interaction */}
          {step === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-center mb-8"
              >
                <h2 className="text-4xl font-bold mb-4">Here's How You Look! 🎉</h2>
                <p className="text-xl text-gray-400">Swipe right if you love it, left to keep browsing</p>
              </motion.div>

              {/* Swipeable Card */}
              <div className="relative" style={{ height: '600px' }}>
                <motion.div
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={handleDragEnd}
                  style={{ x, rotate, opacity }}
                  className="absolute inset-0 cursor-grab active:cursor-grabbing"
                >
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl overflow-hidden border-4 border-gray-700 h-full">
                    <img
                      src={tryOnResult}
                      alt="Try-on result"
                      className="w-full h-full object-cover"
                    />

                    {/* Swipe Indicators */}
                    <motion.div
                      style={{
                        opacity: useTransform(x, [0, 100], [0, 1])
                      }}
                      className="absolute top-8 right-8 px-6 py-3 bg-green-500 rounded-full font-bold text-2xl rotate-12"
                    >
                      LOVE IT ❤️
                    </motion.div>

                    <motion.div
                      style={{
                        opacity: useTransform(x, [-100, 0], [1, 0])
                      }}
                      className="absolute top-8 left-8 px-6 py-3 bg-red-500 rounded-full font-bold text-2xl -rotate-12"
                    >
                      NOPE 👎
                    </motion.div>
                  </div>
                </motion.div>

                {/* Instruction Hint */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-center text-gray-500 text-sm"
                >
                  👈 Swipe left or right 👉
                </motion.div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-24">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDislike}
                  className="flex-1 py-4 bg-red-500/20 border border-red-500 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-500/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                  Not for me
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={retryAI}
                  className="flex-1 py-4 bg-gray-800 border border-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2 hover:border-purple-500 transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                  Try Another Angle
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(34, 197, 94, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLike}
                  className="flex-1 py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5" />
                  Love It!
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Checkout Confirmation */}
          {step === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-2xl mx-auto text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-32 h-32 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-16 h-16" />
              </motion.div>

              <h2 className="text-4xl font-bold mb-4">Awesome Choice! 🎉</h2>
              <p className="text-xl text-gray-400 mb-8">This look is absolutely stunning on you!</p>

              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 mb-8">
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <img src={tryOnResult} alt="Your look" className="rounded-xl w-full h-64 object-cover" />
                  <div className="text-left space-y-4">
                    <h3 className="text-2xl font-bold">{selectedProduct.name}</h3>
                    <p className="text-gray-400">{selectedProduct.seller}</p>
                    <div className="text-4xl font-bold text-purple-400">₹{selectedProduct.price}</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Product Price</span>
                        <span>₹{selectedProduct.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Delivery Charges</span>
                        <span>₹50</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Platform Fee (5%)</span>
                        <span>₹{Math.round(selectedProduct.price * 0.05)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">GST (18%)</span>
                        <span>₹{Math.round(selectedProduct.price * 0.18)}</span>
                      </div>
                      <div className="border-t border-gray-700 pt-2 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span className="text-purple-400">₹{selectedProduct.price + 50 + Math.round(selectedProduct.price * 0.05) + Math.round(selectedProduct.price * 0.18)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(168, 85, 247, 0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-xl flex items-center justify-center gap-3"
              >
                <ShoppingCart className="w-6 h-6" />
                Proceed to Checkout
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AILabTryOn;