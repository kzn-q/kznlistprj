// Shop.js - Premium Shopping Experience (CSS Version)
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, 
  Heart, 
  Star, 
  X, 
  Search, 
  Sparkles,
  Truck,
  Shield,
  RotateCcw,
  Crown,
  Sun,
  Moon
} from "lucide-react";
import SHOP_DATA from "./shop-data";
import Checkout from "./Checkout";
import "./Shop.css";

// Reusable Product Card Component
const ProductCard = ({ 
  item, 
  onAddToCart, 
  onToggleFavorite, 
  onOpenModal, 
  isFavorite,
  index 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const renderStars = (rating) => {
    return (
      <div className="stars-container-premium">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className="star-wrapper-premium">
            <Star
              size={14}
              fill={star <= rating ? "currentColor" : "none"}
              color={star <= rating ? "#f59e0b" : "#d1d5db"}
            />
          </span>
        ))}
        <span className="rating-text-premium">({rating})</span>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className={`premium-product-card ${item.isPremium ? 'premium-elite' : ''} ${item.isTrending ? 'trending' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpenModal(item)}
    >
      {/* Image Container */}
      <div className="product-image-premium">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          src={item.imageUrl}
          alt={item.name}
          className="product-img-premium"
        />
        
        {/* Premium Badges */}
        <div className="product-badges-premium">
          {item.isNew && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="badge new-premium"
            >
              <Sparkles size={12} />
              NEW
            </motion.span>
          )}
          {item.isPremium && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="badge premium-badge"
            >
              <Crown size={12} />
              PREMIUM
            </motion.span>
          )}
        </div>

        {/* Favorite Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(item);
          }}
          className={`favorite-btn-premium ${isFavorite ? 'active' : ''}`}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </motion.button>

        {/* Quick Add Button */}
        <AnimatePresence>
          {isHovered && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(item);
              }}
              className={`quick-add-btn ${isHovered ? 'visible' : ''}`}
            >
              <ShoppingBag size={16} />
              Add to Cart
            </motion.button>
          )}
        </AnimatePresence>

        {/* Image Overlay */}
        <div className="product-image-overlay">
          <button 
            className="quick-view-btn"
            onClick={(e) => { e.stopPropagation(); onOpenModal(item); }}
          >
            <Search size={16} />
            Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="product-content-premium">
        <div className="product-header-premium">
          <h3 className="product-title-premium">{item.name}</h3>
          {item.isPremium && (
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
            >
              <Sparkles size={16} color="#f59e0b" />
            </motion.div>
          )}
        </div>

        <p className="product-description-premium">
          {item.description?.substring(0, 80)}...
        </p>

        <div className="product-rating-premium">
          {renderStars(item.rating)}
          <span className="review-count-premium">{item.reviewCount} reviews</span>
        </div>

        <div className="product-footer-premium">
          <div className="price-section-premium">
            <p className="product-price-premium">${item.price}</p>
            {item.isPremium && (
              <div className="premium-shipping">
                <Truck size={12} />
                Free Shipping
              </div>
            )}
          </div>
          
          <div className="product-actions-premium">
            <button 
              className="premium-button primary small"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(item);
              }}
            >
              <ShoppingBag size={16} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="card-glow"></div>
    </motion.div>
  );
};

// Reusable Notification Component
const Notification = ({ message, type = "success" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className={`premium-notification ${type}`}
    >
      <div className="notification-content">
        <div className={`notification-dot ${type === "success" ? "success-dot" : "info-dot"}`} />
        <span className="notification-message">{message}</span>
      </div>
      <div className="notification-progress"></div>
    </motion.div>
  );
};

// Reusable Modal Component
const ProductModal = ({ product, isOpen, onClose, onAddToCart, onToggleFavorite, isFavorite }) => {
  const renderStars = (rating) => {
    return (
      <div className="stars-container-premium">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className="star-wrapper-premium">
            <Star
              size={16}
              fill={star <= rating ? "currentColor" : "none"}
              color={star <= rating ? "#f59e0b" : "#d1d5db"}
            />
          </span>
        ))}
        <span className="rating-text-premium">({rating})</span>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="premium-modal-overlay"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", damping: 25 }}
          className="premium-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="premium-modal-close"
          >
            <X size={20} />
          </button>
          
          <div className="premium-modal-content">
            <div className="modal-image-section">
              <div className="modal-image-container">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="modal-image-premium"
                />
                <div className="modal-image-badges">
                  {product.isPremium && (
                    <span className="badge premium-badge">
                      <Crown size={12} />
                      PREMIUM COLLECTION
                    </span>
                  )}
                  {product.isNew && (
                    <span className="badge new-premium">
                      <Sparkles size={12} />
                      NEW ARRIVAL
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="modal-details-section">
              <div className="modal-header-premium">
                <h2 className="modal-title-premium">{product.name}</h2>
                {product.isPremium && (
                  <div className="premium-badge-modal">
                    ⚡ Premium Elite
                  </div>
                )}
              </div>
              
              <div className="modal-rating-premium">
                {renderStars(product.rating)}
                <span className="review-count-modal">
                  {product.reviewCount} verified reviews
                </span>
              </div>
              
              <div className="modal-price-premium">
                <span className="current-price-premium">${product.price}</span>
                {product.isPremium && (
                  <p className="premium-shipping">
                    <Truck size={16} />
                    Free Express Shipping
                  </p>
                )}
              </div>
              
              <p className="modal-description-premium">
                {product.description || "Experience the pinnacle of luxury and craftsmanship. Each piece in our collection is meticulously crafted with premium materials and unparalleled attention to detail."}
              </p>
              
              {/* Premium Features */}
              {product.isPremium && (
                <div className="premium-features-grid">
                  <div className="feature-item">
                    <Truck size={16} />
                    Free Shipping
                  </div>
                  <div className="feature-item">
                    <Shield size={16} />
                    2-Year Warranty
                  </div>
                  <div className="feature-item">
                    <RotateCcw size={16} />
                    60-Day Returns
                  </div>
                  <div className="feature-item">
                    <Crown size={16} />
                    VIP Support
                  </div>
                </div>
              )}
              
              {/* Action Buttons */}
              <div className="modal-actions-premium">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onToggleFavorite(product)}
                  className={`premium-button secondary ${isFavorite ? 'favorite-active' : ''}`}
                >
                  <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
                  {isFavorite ? 'Saved to Wishlist' : 'Save for Later'}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="premium-button primary large"
                >
                  <ShoppingBag size={18} />
                  Add to Collection - ${product.price}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Enhanced Header Component
const Header = ({ 
  categories, 
  activeCategory, 
  onCategoryChange, 
  cartCount, 
  onCartClick,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  darkMode,
  onThemeToggle,
  currentPage,
  onBackToShop 
}) => {
  if (currentPage === 'checkout') {
    return (
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="premium-header"
      >
        <div className="header-content">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBackToShop}
            className="back-button"
          >
            ← Back to Shop
          </motion.button>
          
          <div className="checkout-title-section">
            <h1 className="checkout-title">Checkout</h1>
            <p className="checkout-subtitle">Complete your purchase</p>
          </div>
          
          <div className="trust-badges">
            <div className="trust-badge">
              <Shield size={16} />
              <span>Secure</span>
            </div>
          </div>
        </div>
      </motion.header>
    );
  }

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="premium-header"
    >
      <div className="header-content">
        {/* Logo */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="logo"
        >
          <div className="logo-icon">
            <Sparkles size={24} />
          </div>
          <span>Kzn Store</span>
        </motion.div>

        {/* Categories */}
        <div className="categories">
          <button
            onClick={() => onCategoryChange('all')}
            className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="header-actions">
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onThemeToggle}
            className="theme-toggle-btn"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          {/* Search */}
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
          </div>

          {/* Cart */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCartClick}
            className="cart-btn"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="cart-badge"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Categories & Filters */}
      <div className="mobile-filters">
        <select
          value={activeCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="category-select"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
        >
          <option value="name">Sort by Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>
    </motion.header>
  );
};

// Enhanced Cart Component
const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout, darkMode, onProceedToCheckout }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="cart-overlay"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30 }}
            className="cart-sidebar"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="cart-header">
              <div className="cart-header-content">
                <h2>Your Cart</h2>
                <button
                  onClick={onClose}
                  className="cart-close-btn"
                >
                  <X size={20} />
                </button>
              </div>
              <p className="cart-item-count">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}
              </p>
            </div>

            {/* Cart Items */}
            <div className="cart-items">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <ShoppingBag size={48} className="empty-cart-icon" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <motion.div
                      key={`${item.id}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="cart-item"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="cart-item-image"
                      />
                      <div className="cart-item-details">
                        <h3 className="cart-item-name">{item.name}</h3>
                        <p className="cart-item-price">${item.price}</p>
                      </div>
                      <div className="cart-item-controls">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="quantity-btn"
                        >
                          -
                        </button>
                        <span className="quantity-display">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="quantity-btn"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="remove-item-btn"
                      >
                        <X size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total</span>
                  <span className="total-amount">${total.toFixed(2)}</span>
                </div>
                <div className="cart-action-buttons">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onProceedToCheckout}
                    className="checkout-btn primary"
                  >
                    Proceed to Checkout
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onCheckout}
                    className="checkout-btn secondary"
                  >
                    Quick Checkout
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

function Shop() {
  const [currentPage, setCurrentPage] = useState('shop'); // 'shop' or 'checkout'
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  // Enhanced product data with premium properties
  const enhancedCategories = SHOP_DATA.map(category => ({
    ...category,
    items: category.items.map(item => ({
      ...item,
      sizes: item.sizes || ['XS', 'S', 'M', 'L', 'XL'],
      colors: item.colors || ['Black', 'White', 'Navy', 'Beige'],
      rating: item.rating || (4.0 + Math.random() * 1).toFixed(1),
      reviewCount: item.reviewCount || Math.floor(Math.random() * 200) + 50,
      isPremium: Math.random() > 0.7,
      isNew: Math.random() > 0.8,
      isTrending: Math.random() > 0.5,
    }))
  }));

  // Loading effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Notification system
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Cart functions with animations
  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
      const updatedCart = cart.map(cartItem =>
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
      setCart(updatedCart);
      showNotification(`Updated ${item.name} quantity!`, 'info');
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
      showNotification(`${item.name} added to cart!`, 'success');
    }
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    
    const updatedCart = cart.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
  };

  const removeFromCart = (itemId) => {
    const item = cart.find(item => item.id === itemId);
    const updatedCart = cart.filter(item => item.id !== itemId);
    setCart(updatedCart);
    showNotification(`${item.name} removed from cart`, 'info');
  };

  // Favorites functions
  const toggleFavorite = (item) => {
    if (favorites.some(fav => fav.id === item.id)) {
      setFavorites(favorites.filter(fav => fav.id !== item.id));
      showNotification(`${item.name} removed from favorites`, 'info');
    } else {
      setFavorites([...favorites, item]);
      showNotification(`${item.name} added to favorites!`, 'success');
    }
  };

  const isFavorite = (itemId) => favorites.some(fav => fav.id === itemId);

  // Modal functions
  const openModal = (item) => setSelectedProduct(item);
  const closeModal = () => setSelectedProduct(null);

  // Cart functions
  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const handleQuickCheckout = () => {
    const total = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    showNotification(`🎉 Order confirmed! Total: $${total.toFixed(2)}`, 'success');
    setCart([]);
    closeCart();
  };

  const handleProceedToCheckout = () => {
    closeCart();
    setCurrentPage('checkout');
  };

  const handleBackToShop = () => {
    setCurrentPage('shop');
  };

  const handleOrderComplete = () => {
    setCart([]);
    setCurrentPage('shop');
    showNotification('🎉 Thank you for your order! Your items will be shipped soon.', 'success');
  };

  // Filter and sort products
  const filteredCategories = enhancedCategories
    .filter(category => activeCategory === 'all' || category.id === activeCategory)
    .map(category => ({
      ...category,
      items: category.items
        .filter(item => 
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .sort((a, b) => {
          switch (sortBy) {
            case 'price-low': return a.price - b.price;
            case 'price-high': return b.price - a.price;
            case 'rating': return b.rating - a.rating;
            default: return a.name.localeCompare(b.name);
          }
        })
    }))
    .filter(category => category.items.length > 0);

  // Loading Skeleton
  if (isLoading) {
    return (
      <div className={`shop-container ${darkMode ? 'dark' : ''}`}>
        <div className="premium-skeleton-grid">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="premium-skeleton-card">
              <div className="skeleton-image"></div>
              <div className="skeleton-content">
                <div className="skeleton-line skeleton-title"></div>
                <div className="skeleton-line skeleton-text"></div>
                <div className="skeleton-line skeleton-price"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Show Checkout Page
  if (currentPage === 'checkout') {
    return (
      <Checkout
        cartItems={cart}
        onBackToShop={handleBackToShop}
        onOrderComplete={handleOrderComplete}
        darkMode={darkMode}
      />
    );
  }

  // Show Shop Page
  return (
    <div className={`shop-container ${darkMode ? 'dark' : ''}`}>
      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <Notification message={notification.message} type={notification.type} />
        )}
      </AnimatePresence>

      <Header 
        categories={enhancedCategories.map(cat => ({ id: cat.id, title: cat.title }))}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
        onCartClick={openCart}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode(!darkMode)}
        currentPage={currentPage}
        onBackToShop={handleBackToShop}
      />

      <div className="premium-shop-content">
        {filteredCategories.length === 0 ? (
          <div className="premium-empty-state">
            <div className="empty-state-icon">
              <Search size={32} />
            </div>
            <h3>No Premium Items Found</h3>
            <p>Try adjusting your search or explore our exclusive collections</p>
            <button 
              className="premium-button secondary"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
            >
              <Sparkles size={18} />
              Explore All Collections
            </button>
          </div>
        ) : (
          filteredCategories.map((category) => (
            <section className="premium-category-section" key={category.id}>
              <div className="category-header-premium">
                <h2 className="category-title-premium">{category.title}</h2>
                <span className="category-count-premium">
                  {category.items.length} {category.items.length === 1 ? 'Masterpiece' : 'Masterpieces'}
                </span>
              </div>
              
              <div className="premium-items-grid">
                {category.items.map((item, index) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    index={index}
                    onAddToCart={addToCart}
                    onToggleFavorite={toggleFavorite}
                    onOpenModal={openModal}
                    isFavorite={isFavorite(item.id)}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={closeModal}
        onAddToCart={addToCart}
        onToggleFavorite={toggleFavorite}
        isFavorite={isFavorite(selectedProduct?.id)}
      />

      {/* Cart */}
      <Cart
        isOpen={isCartOpen}
        onClose={closeCart}
        cartItems={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleQuickCheckout}
        onProceedToCheckout={handleProceedToCheckout}
        darkMode={darkMode}
      />

      {/* Floating Cart Button */}
      <AnimatePresence>
        {cart.length > 0 && currentPage === 'shop' && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={openCart}
            className="premium-floating-cart-btn"
          >
            <ShoppingBag size={24} />
            <motion.span
              key={cart.reduce((total, item) => total + item.quantity, 0)}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              className="cart-badge-premium"
            >
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </motion.span>
            <div className="floating-glow"></div>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Shop;