// Header.js - Enhanced Mobile Navigation Section
function Header({ 
  categories, 
  activeCategory, 
  onCategoryChange, 
  cartCount, 
  favoritesCount, 
  onCartClick,
  searchQuery = '',
  onSearchChange,
  sortBy = 'name',
  onSortChange,
  darkMode = false,
  onThemeToggle,
  isScrolled = false
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // Enhanced responsive detection
  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 768);
      setIsTablet(width <= 1024 && width > 768);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Enhanced mobile menu handler
  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'unset';
  };

  const handleCategorySelect = (categoryId) => {
    onCategoryChange(categoryId);
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  // Enhanced Header Actions for Mobile
  const renderMobileActions = () => (
    <div className="mobile-header-actions">
      {/* Search Button */}
      <motion.button 
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowMobileSearch(true)}
        className="mobile-action-btn"
      >
        <Search size={20} />
      </motion.button>

      {/* Favorites */}
      <motion.button 
        whileTap={{ scale: 0.95 }}
        className="mobile-action-btn"
      >
        <Heart 
          size={20} 
          fill={favoritesCount > 0 ? "currentColor" : "none"} 
        />
        {favoritesCount > 0 && (
          <span className="mobile-action-badge">{favoritesCount}</span>
        )}
      </motion.button>

      {/* Cart */}
      <motion.button 
        whileTap={{ scale: 0.95 }}
        className="mobile-action-btn"
        onClick={onCartClick}
      >
        <ShoppingBag size={20} />
        {cartCount > 0 && (
          <span className="mobile-action-badge cart-badge">{cartCount}</span>
        )}
      </motion.button>

      {/* Theme Toggle */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onThemeToggle}
        className="mobile-action-btn"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </motion.button>
    </div>
  );

  return (
    <>
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`premium-header ${isScrolled ? 'scrolled' : ''} ${darkMode ? 'dark' : ''} ${isMobile ? 'mobile' : ''}`}
      >
        <div className="header-content">
          {/* Logo Section */}
          <motion.div 
            whileTap={{ scale: 0.95 }}
            className="logo"
          >
            <div className="logo-icon">
              <Sparkles size={isMobile ? 20 : 24} />
            </div>
            <span className="brand-text">
              <span className="brand-name">Kzn</span>
              {!isMobile && <span className="brand-subtitle">Shop</span>}
            </span>
          </motion.div>

          {/* Desktop Navigation - Hidden on Mobile */}
          {!isMobile && (
            <nav className="header-nav">
              <div className="page-nav">
                <Link to="/" className="nav-link premium-nav-link">
                  <span className="nav-icon">🏠</span>
                  Home
                </Link>
                <Link to="/collections" className="nav-link premium-nav-link">
                  <span className="nav-icon">🛍️</span>
                  Collections
                </Link>
                <Link to="/about" className="nav-link premium-nav-link">
                  <span className="nav-icon">ℹ️</span>
                  About
                </Link>
                <Link to="/contact" className="nav-link premium-nav-link">
                  <span className="nav-icon">📞</span>
                  Contact
                </Link>
              </div>
            </nav>
          )}

          {/* Header Actions */}
          <div className="header-actions">
            {/* Desktop Actions */}
            {!isMobile && (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onThemeToggle}
                  className="theme-toggle-btn"
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </motion.button>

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

                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="header-action favorites-btn"
                >
                  <Heart 
                    size={22} 
                    fill={favoritesCount > 0 ? "currentColor" : "none"} 
                  />
                  {favoritesCount > 0 && (
                    <span className="action-badge">{favoritesCount}</span>
                  )}
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="header-action cart-btn" 
                  onClick={onCartClick}
                >
                  <ShoppingBag size={22} />
                  {cartCount > 0 && (
                    <span className="action-badge cart-badge">{cartCount}</span>
                  )}
                </motion.button>
              </>
            )}

            {/* Mobile Actions */}
            {isMobile && renderMobileActions()}

            {/* Mobile Menu Toggle */}
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="mobile-menu-toggle"
              onClick={handleMobileMenuToggle}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Filters Bar */}
        {isMobile && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mobile-filters-bar"
          >
            <select
              value={activeCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="mobile-category-select"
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
              className="mobile-sort-select"
            >
              <option value="name">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
            </select>
          </motion.div>
        )}
      </motion.header>

      {/* Enhanced Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mobile-menu-backdrop"
              onClick={handleMobileMenuToggle}
            />
            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="mobile-menu"
            >
              <div className="mobile-menu-content">
                {/* Mobile Menu Header */}
                <div className="mobile-menu-header">
                  <div className="mobile-logo">
                    <Sparkles size={20} />
                    <span>Kzn Shop</span>
                  </div>
                  <button 
                    className="mobile-menu-close"
                    onClick={handleMobileMenuToggle}
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Enhanced Mobile Navigation */}
                <nav className="mobile-nav">
                  {/* Quick Stats */}
                  <div className="mobile-quick-stats">
                    <div className="quick-stat">
                      <Heart size={16} />
                      <span>{favoritesCount} Wishlist</span>
                    </div>
                    <div className="quick-stat">
                      <ShoppingBag size={16} />
                      <span>{cartCount} in Cart</span>
                    </div>
                  </div>

                  {/* Main Navigation */}
                  <div className="mobile-section">
                    <div className="mobile-section-title">Navigation</div>
                    <Link 
                      to="/" 
                      className="mobile-nav-link"
                      onClick={handleMobileMenuToggle}
                    >
                      <span className="mobile-nav-icon">🏠</span>
                      Home
                    </Link>
                    <Link 
                      to="/collections" 
                      className="mobile-nav-link"
                      onClick={handleMobileMenuToggle}
                    >
                      <span className="mobile-nav-icon">🛍️</span>
                      Collections
                    </Link>
                    <Link 
                      to="/about" 
                      className="mobile-nav-link"
                      onClick={handleMobileMenuToggle}
                    >
                      <span className="mobile-nav-icon">ℹ️</span>
                      About
                    </Link>
                    <Link 
                      to="/contact" 
                      className="mobile-nav-link"
                      onClick={handleMobileMenuToggle}
                    >
                      <span className="mobile-nav-icon">📞</span>
                      Contact
                    </Link>
                  </div>

                  {/* Categories */}
                  <div className="mobile-section">
                    <div className="mobile-section-title">Categories</div>
                    <button
                      className={`mobile-category-btn ${activeCategory === 'all' ? 'active' : ''}`}
                      onClick={() => handleCategorySelect('all')}
                    >
                      <Crown size={16} />
                      <span>All Products</span>
                    </button>
                    
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        className={`mobile-category-btn ${activeCategory === category.id ? 'active' : ''}`}
                        onClick={() => handleCategorySelect(category.id)}
                      >
                        <span>{category.title}</span>
                      </button>
                    ))}
                  </div>

                  {/* Account Actions */}
                  <div className="mobile-section">
                    <div className="mobile-section-title">Account</div>
                    <button className="mobile-action-btn">
                      <User size={18} />
                      <span>Profile</span>
                    </button>
                    <button className="mobile-action-btn">
                      <Heart size={18} />
                      <span>Wishlist</span>
                    </button>
                    <button 
                      className="mobile-action-btn" 
                      onClick={() => {
                        onCartClick();
                        handleMobileMenuToggle();
                      }}
                    >
                      <ShoppingBag size={18} />
                      <span>Cart</span>
                    </button>
                  </div>
                </nav>

                {/* Mobile Menu Footer */}
                <div className="mobile-menu-footer">
                  <p>Premium Shopping Experience</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Search Panel */}
      <AnimatePresence>
        {showMobileSearch && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mobile-search-backdrop"
              onClick={() => setShowMobileSearch(false)}
            />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="mobile-search-panel"
            >
              <div className="mobile-search-header">
                <h3>Search Products</h3>
                <button onClick={() => setShowMobileSearch(false)}>
                  <X size={20} />
                </button>
              </div>
              
              <div className="mobile-search-input-container">
                <Search size={20} />
                <input
                  type="text"
                  placeholder="What are you looking for?"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  autoFocus
                  className="mobile-search-input"
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;