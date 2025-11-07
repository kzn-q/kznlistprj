// Cart.js - FIXED ULTRA PREMIUM VERSION
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  Lock, 
  Shield,
  Truck,
  RotateCcw,
  Sparkles,
  Crown,
  Gem,
  Zap,
  CheckCircle,
  Star,
  Heart
} from "lucide-react";
import "./Cart.css";

function Cart({ 
  isOpen, 
  onClose, 
  cartItems = [], 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout, 
  darkMode = false,
  onProceedToCheckout 
}) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [suggestedItems, setSuggestedItems] = useState([]);
  const [checkoutStep, setCheckoutStep] = useState(0);

  // Calculate totals with safe defaults
  const subtotal = cartItems?.reduce((total, item) => total + (item?.price || 0) * (item?.quantity || 0), 0) || 0;
  const shipping = subtotal > 200 ? 0 : subtotal > 100 ? 4.99 : 9.99;
  const tax = subtotal * 0.0825;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      loadSuggestedItems();
      setCheckoutStep(0);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const loadSuggestedItems = () => {
    const suggestions = [
      { 
        id: 's1', 
        name: 'Artisanal Leather Wallet', 
        price: 129.99, 
        imageUrl: 'https://images.unsplash.com/photo-1556742044-3c6cbf8c55e6?w=300&h=300&fit=crop',
        isPremium: true,
        rating: 4.9
      },
      { 
        id: 's2', 
        name: 'Cashmere Travel Scarf', 
        price: 189.99, 
        imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop',
        isPremium: true,
        rating: 4.8
      },
      { 
        id: 's3', 
        name: 'Limited Edition Watch', 
        price: 459.99, 
        imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=300&h=300&fit=crop',
        isPremium: true,
        rating: 5.0
      }
    ];
    setSuggestedItems(suggestions);
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    setCheckoutStep(1);
    
    // Simulate checkout process
    await new Promise(resolve => setTimeout(resolve, 1500));
    setCheckoutStep(2);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsCheckingOut(false);
    if (onCheckout) onCheckout();
  };

  const handleProceedToCheckoutClick = () => {
    if (onProceedToCheckout) {
      onProceedToCheckout();
    }
  };

  const addSuggestedItem = (item) => {
    console.log('Add suggested item:', item);
    // You'll need to implement this function
  };

  const getTotalItems = () => {
    return cartItems?.reduce((total, item) => total + (item?.quantity || 0), 0) || 0;
  };

  const getSavings = () => {
    const potentialSavings = cartItems?.filter(item => item?.isPremium).length * 15 || 0;
    return Math.max(potentialSavings, 0);
  };

  // Safe item rendering
  const renderCartItem = (item, index) => {
    if (!item) return null;
    
    return (
      <motion.div 
        key={`${item.id}-${index}`}
        initial={{ opacity: 0, x: 50, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ 
          delay: index * 0.15,
          type: "spring",
          stiffness: 100
        }}
        className="ultra-cart-item"
        whileHover={{ y: -5 }}
      >
        {/* Item Glow Effect */}
        <div className="ultra-item-glow"></div>
        
        {/* Premium Image Container */}
        <div className="ultra-cart-item-image">
          <motion.img 
            src={item.imageUrl} 
            alt={item.name}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div 
            className="ultra-quantity-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            {item.quantity || 1}
          </motion.div>
          {item.isPremium && (
            <motion.div 
              className="ultra-premium-badge"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: index * 0.2 }}
            >
              <Crown size={12} />
              <span>Elite</span>
            </motion.div>
          )}
          <div className="image-overlay-ultra"></div>
        </div>
        
        {/* Enhanced Item Details */}
        <div className="ultra-cart-item-details">
          <div className="ultra-item-header">
            <div className="item-title-section-ultra">
              <h4 className="ultra-cart-item-name">{item.name}</h4>
              <div className="item-meta-ultra">
                {item.isPremium && (
                  <motion.span 
                    className="premium-indicator-ultra"
                    animate={{ opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles size={14} />
                    Premium Elite
                  </motion.span>
                )}
                <div className="item-rating-ultra">
                  <Star size={12} fill="currentColor" />
                  <span>{item.rating || '4.8'}</span>
                </div>
              </div>
            </div>
            <motion.button 
              whileHover={{ 
                scale: 1.2,
                backgroundColor: "rgba(239, 68, 68, 0.1)"
              }}
              whileTap={{ scale: 0.8 }}
              className="ultra-remove-item-btn"
              onClick={() => onRemoveItem && onRemoveItem(item.id)}
            >
              <Trash2 size={16} />
              <div className="remove-btn-glow"></div>
            </motion.button>
          </div>
          
          <p className="ultra-cart-item-description">
            {item.description || "Handcrafted with premium materials and exceptional attention to detail"}
          </p>
          
          {/* Enhanced Controls */}
          <div className="ultra-cart-item-controls">
            <div className="ultra-quantity-section">
              <div className="ultra-quantity-controls">
                <motion.button 
                  whileHover={{ scale: 1.2, backgroundColor: "rgba(102, 126, 234, 0.1)" }}
                  whileTap={{ scale: 0.8 }}
                  className="ultra-quantity-btn decrease"
                  onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, (item.quantity || 1) - 1)}
                  disabled={(item.quantity || 1) <= 1}
                >
                  <Minus size={16} />
                </motion.button>
                <motion.span 
                  className="ultra-quantity-display"
                  key={item.quantity}
                  initial={{ scale: 1.5 }}
                  animate={{ scale: 1 }}
                >
                  {item.quantity || 1}
                </motion.span>
                <motion.button 
                  whileHover={{ scale: 1.2, backgroundColor: "rgba(102, 126, 234, 0.1)" }}
                  whileTap={{ scale: 0.8 }}
                  className="ultra-quantity-btn increase"
                  onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                >
                  <Plus size={16} />
                </motion.button>
              </div>
            </div>
            
            <div className="ultra-price-section">
              <div className="ultra-item-price">${item.price?.toFixed(2) || '0.00'}</div>
              <motion.div 
                className="ultra-item-total"
                key={item.price * (item.quantity || 1)}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
              >
                ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Enhanced Overlay with Gradient */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="ultra-premium-cart-overlay"
            onClick={onClose}
          />
          
          {/* Main Cart Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 200 
            }}
            className={`ultra-premium-cart-sidebar ${darkMode ? 'dark' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Premium Glow Effects */}
            <div className="cart-glow-effect-1"></div>
            <div className="cart-glow-effect-2"></div>
            
            {/* Ultra Premium Header */}
            <div className="ultra-premium-cart-header">
              <div className="cart-title-section-ultra">
                <div className="cart-icon-ultra">
                  <motion.div
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Gem size={28} />
                  </motion.div>
                  <div className="icon-glow"></div>
                </div>
                <div className="cart-title-content-ultra">
                  <h2 className="ultra-cart-title">Your Luxury Collection</h2>
                  <div className="cart-count-ultra">
                    <motion.span
                      key={getTotalItems()}
                      initial={{ scale: 1.5 }}
                      animate={{ scale: 1 }}
                    >
                      {getTotalItems()} exquisite {getTotalItems() === 1 ? 'piece' : 'pieces'}
                    </motion.span>
                  </div>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="ultra-cart-close"
                onClick={onClose}
              >
                <X size={22} />
                <div className="close-glow"></div>
              </motion.button>
            </div>

            {/* Premium Content Area */}
            <div className="ultra-premium-cart-content">
              {!cartItems || cartItems.length === 0 ? (
                /* Ultra Premium Empty State */
                <div className="ultra-premium-empty-cart">
                  <div className="luxury-empty-animation">
                    <motion.div
                      className="floating-gem-container"
                      animate={{ 
                        y: [0, -20, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 4, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    >
                      <Gem size={64} className="floating-gem" />
                    </motion.div>
                    <div className="orbital-dots">
                      {[0, 1, 2].map(i => (
                        <motion.div
                          key={i}
                          className="orbital-dot"
                          animate={{
                            rotate: [0, 360],
                            scale: [1, 1.2, 1]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.3
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <motion.h3 
                    className="ultra-empty-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    Your Luxury Collection Awaits
                  </motion.h3>
                  <motion.p 
                    className="ultra-empty-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    Discover exquisite pieces crafted with unparalleled attention to detail and premium materials
                  </motion.p>
                  <motion.button 
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 20px 40px rgba(102, 126, 234, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="ultra-explore-btn"
                    onClick={onClose}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Sparkles size={18} />
                    Explore Exclusive Collection
                    <div className="btn-shine"></div>
                  </motion.button>
                </div>
              ) : (
                <>
                  {/* Cart Items with Enhanced Styling */}
                  <div className="ultra-cart-items-scroll">
                    <div className="ultra-cart-items">
                      {cartItems.map(renderCartItem)}
                    </div>

                    {/* Ultra Premium Suggested Items */}
                    {suggestedItems.length > 0 && (
                      <motion.div 
                        className="ultra-suggested-items"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <div className="suggested-header-ultra">
                          <div className="suggested-title-section">
                            <h4 className="suggested-title-ultra">Complete Your Luxury Collection</h4>
                            <div className="suggested-subtitle-ultra">Curated pieces that complement your style</div>
                          </div>
                          <div className="suggested-sparkle">
                            <Sparkles size={20} />
                          </div>
                        </div>
                        <div className="ultra-suggested-grid">
                          {suggestedItems.map((item, index) => (
                            <motion.div 
                              key={item.id}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.6 + index * 0.1 }}
                              whileHover={{ 
                                y: -8,
                                scale: 1.02,
                                transition: { type: "spring", stiffness: 300 }
                              }}
                              className="ultra-suggested-item"
                            >
                              <div className="ultra-suggested-image">
                                <img src={item.imageUrl} alt={item.name} />
                                {item.isPremium && (
                                  <motion.div 
                                    className="suggested-premium-badge-ultra"
                                    whileHover={{ scale: 1.1 }}
                                  >
                                    <Crown size={10} />
                                    Elite
                                  </motion.div>
                                )}
                                <div className="suggested-overlay-ultra">
                                  <motion.button 
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="ultra-add-suggested-btn"
                                    onClick={() => addSuggestedItem(item)}
                                  >
                                    <Plus size={16} />
                                  </motion.button>
                                </div>
                              </div>
                              <div className="ultra-suggested-details">
                                <h5 className="suggested-item-name-ultra">{item.name}</h5>
                                <div className="suggested-meta-ultra">
                                  <div className="suggested-rating">
                                    <Star size={12} fill="currentColor" />
                                    <span>{item.rating}</span>
                                  </div>
                                  <p className="ultra-suggested-price">${item.price}</p>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Ultra Premium Summary */}
                  <motion.div 
                    className="ultra-cart-summary"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {/* Savings Banner */}
                    {getSavings() > 0 && (
                      <motion.div 
                        className="savings-banner-ultra"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                      >
                        <Zap size={16} />
                        <span>Premium Member Savings: <strong>${getSavings()}</strong></span>
                      </motion.div>
                    )}

                    <div className="ultra-pricing-breakdown">
                      <div className="ultra-price-row">
                        <span className="ultra-price-label">Subtotal</span>
                        <span className="ultra-price-value">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="ultra-price-row">
                        <span className="ultra-price-label">
                          <Truck size={16} />
                          Shipping & Handling
                          {shipping === 0 && (
                            <motion.span 
                              className="free-shipping-badge-ultra"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                            >
                              FREE
                            </motion.span>
                          )}
                        </span>
                        <span className="ultra-price-value">
                          {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="ultra-price-row">
                        <span className="ultra-price-label">Tax</span>
                        <span className="ultra-price-value">${tax.toFixed(2)}</span>
                      </div>
                      <motion.div 
                        className="ultra-price-row total"
                        whileHover={{ scale: 1.02 }}
                      >
                        <span className="ultra-price-label">
                          <Gem size={16} />
                          Total Amount
                        </span>
                        <span className="ultra-price-value total-amount-ultra">
                          ${total.toFixed(2)}
                        </span>
                      </motion.div>
                    </div>

                    {/* Ultra Premium Action Buttons */}
                    <div className="ultra-cart-actions">
                      <motion.button 
                        whileHover={{ 
                          scale: 1.02,
                          boxShadow: "0 20px 40px rgba(102, 126, 234, 0.4)"
                        }}
                        whileTap={{ scale: 0.98 }}
                        className={`ultra-checkout-btn ${isCheckingOut ? 'processing' : ''}`}
                        onClick={handleCheckout}
                        disabled={isCheckingOut}
                      >
                        {isCheckingOut ? (
                          <>
                            <div className="ultra-spinner"></div>
                            <span>
                              {checkoutStep === 1 ? "Securing Your Order..." : "Finalizing Payment..."}
                            </span>
                          </>
                        ) : (
                          <>
                            <Lock size={20} />
                            <span>Secure Checkout</span>
                            <span className="checkout-total-ultra">${total.toFixed(2)}</span>
                            <div className="checkout-shine"></div>
                          </>
                        )}
                      </motion.button>
                      
                      {onProceedToCheckout && (
                        <motion.button 
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="ultra-continue-shopping-btn"
                          onClick={handleProceedToCheckoutClick}
                        >
                          Proceed to Checkout
                        </motion.button>
                      )}
                      
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="ultra-continue-shopping-btn"
                        onClick={onClose}
                      >
                        Continue Shopping
                      </motion.button>
                      
                      {/* Ultra Premium Trust Badges */}
                      <motion.div 
                        className="ultra-trust-badges"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        {[
                          { icon: Shield, text: "256-bit SSL Secure" },
                          { icon: Truck, text: "Free Shipping Over $200" },
                          { icon: RotateCcw, text: "30-Day Returns" },
                          { icon: CheckCircle, text: "Authenticity Guaranteed" }
                        ].map((badge, index) => (
                          <motion.div 
                            key={badge.text}
                            className="ultra-trust-badge"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <badge.icon size={16} />
                            <span>{badge.text}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default Cart;