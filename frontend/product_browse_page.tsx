import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Filter, Heart, ShoppingCart, Sparkles, Star, Navigation, SlidersHorizontal, X } from 'lucide-react';

const ProductBrowsePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const categories = [
    { id: 'all', name: 'All', icon: '🛍️' },
    { id: 'shirts', name: 'Shirts', icon: '👔' },
    { id: 'tshirts', name: 'T-Shirts', icon: '👕' },
    { id: 'jeans', name: 'Jeans', icon: '👖' },
    { id: 'dresses', name: 'Dresses', icon: '👗' },
    { id: 'jackets', name: 'Jackets', icon: '🧥' },
    { id: 'shoes', name: 'Shoes', icon: '👟' }
  ];

  const products = [
    {
      id: 1,
      name: 'Premium Cotton Shirt',
      price: 1299,
      originalPrice: 1999,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
      seller: 'Fashion Hub',
      distance: '2.3 km',
      rating: 4.5,
      reviews: 234,
      category: 'shirts',
      inStock: true
    },
    {
      id: 2,
      name: 'Casual Denim Jacket',
      price: 2499,
      originalPrice: 3999,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      seller: 'Urban Style',
      distance: '1.8 km',
      rating: 4.8,
      reviews: 456,
      category: 'jackets',
      inStock: true
    },
    {
      id: 3,
      name: 'Classic Black T-Shirt',
      price: 599,
      originalPrice: 999,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
      seller: 'Trendz Store',
      distance: '3.5 km',
      rating: 4.3,
      reviews: 189,
      category: 'tshirts',
      inStock: true
    },
    {
      id: 4,
      name: 'Summer Floral Dress',
      price: 1899,
      originalPrice: 2999,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      seller: 'Bella Fashion',
      distance: '4.2 km',
      rating: 4.7,
      reviews: 312,
      category: 'dresses',
      inStock: true
    },
    {
      id: 5,
      name: 'Slim Fit Blue Jeans',
      price: 1799,
      originalPrice: 2499,
      image: 'https://images.unsplash.com/photo-1542272454315-7ad9f1620e43?w=400',
      seller: 'Denim World',
      distance: '2.9 km',
      rating: 4.6,
      reviews: 278,
      category: 'jeans',
      inStock: true
    },
    {
      id: 6,
      name: 'White Sneakers',
      price: 2999,
      originalPrice: 4499,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
      seller: 'Shoe Paradise',
      distance: '1.2 km',
      rating: 4.9,
      reviews: 523,
      category: 'shoes',
      inStock: true
    },
    {
      id: 7,
      name: 'Striped Polo Shirt',
      price: 899,
      originalPrice: 1499,
      image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400',
      seller: 'Classic Wardrobe',
      distance: '3.1 km',
      rating: 4.4,
      reviews: 167,
      category: 'shirts',
      inStock: true
    },
    {
      id: 8,
      name: 'Leather Biker Jacket',
      price: 4999,
      originalPrice: 7999,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      seller: 'Luxury Leather',
      distance: '5.6 km',
      rating: 4.8,
      reviews: 389,
      category: 'jackets',
      inStock: false
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const toggleLike = (productId) => {
    setLikedProducts(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const ProductCard = ({ product }) => {
    const isLiked = likedProducts.includes(product.id);

    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ y: -8 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all cursor-pointer group"
        onClick={() => setSelectedProduct(product)}
      >
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Discount Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold"
          >
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </motion.div>

          {/* Like Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              toggleLike(product.id);
            }}
            className="absolute top-3 right-3 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
            />
          </motion.button>

          {/* Quick View on Hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProduct(product);
              }}
              className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Try with AI
            </motion.button>
          </motion.div>

          {/* Out of Stock Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          {/* Seller Info */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin className="w-3 h-3" />
              <span>{product.seller}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-green-400">
              <Navigation className="w-3 h-3" />
              <span>{product.distance}</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span className="text-sm font-semibold">{product.rating}</span>
            </div>
            <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-purple-400">₹{product.price}</span>
            <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
          </div>
        </div>
      </motion.div>
    );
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
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-8 h-8 text-purple-500" />
              <span className="text-2xl font-bold">FashionAI</span>
            </motion.div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for clothes, styles, brands..."
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            {/* Location & Cart */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 rounded-full border border-gray-700 hover:border-purple-500 transition-colors"
              >
                <MapPin className="w-4 h-4 text-purple-500" />
                <span className="text-sm">Chandigarh</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-3 bg-gray-800/50 rounded-full border border-gray-700 hover:border-purple-500 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-20 z-40 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600'
                    : 'bg-gray-800/50 border border-gray-700 hover:border-purple-500'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="font-medium">{category.name}</span>
              </motion.button>
            ))}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-gray-800/50 border border-gray-700 hover:border-purple-500 transition-all"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="font-medium">Filters</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Filters Sidebar */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              className="fixed right-0 top-0 h-full w-80 bg-gray-900 border-l border-gray-800 z-50 p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">Price Range</label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>₹0</span>
                      <span>₹{priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">Distance</label>
                  <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2">
                    <option>Within 5 km</option>
                    <option>Within 10 km</option>
                    <option>Within 20 km</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">Rating</label>
                  <div className="space-y-2">
                    {[4, 3, 2].map(rating => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded" />
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span>{rating}+ Stars</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between mb-6"
        >
          <h2 className="text-2xl font-bold">
            {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
            <span className="text-gray-500 ml-2">({filteredProducts.length})</span>
          </h2>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold mb-2">No products found</h3>
            <p className="text-gray-400">Try adjusting your filters or search terms</p>
          </motion.div>
        )}
      </div>

      {/* Product Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-700"
            >
              <div className="relative">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-96 object-cover rounded-t-3xl"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold mb-4">{selectedProduct.name}</h2>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    <span className="font-semibold">{selectedProduct.rating}</span>
                    <span className="text-gray-500">({selectedProduct.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedProduct.seller} • {selectedProduct.distance}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl font-bold text-purple-400">₹{selectedProduct.price}</span>
                  <span className="text-xl text-gray-500 line-through">₹{selectedProduct.originalPrice}</span>
                  <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-bold">
                    {Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)}% OFF
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-lg flex items-center justify-center gap-3 mb-4"
                >
                  <Sparkles className="w-6 h-6" />
                  Try with AI Lab
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCartCount(cartCount + 1)}
                  className="w-full py-4 bg-gray-800 rounded-xl font-bold text-lg flex items-center justify-center gap-3 border border-gray-700 hover:border-purple-500 transition-colors"
                >
                  <ShoppingCart className="w-6 h-6" />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductBrowsePage;