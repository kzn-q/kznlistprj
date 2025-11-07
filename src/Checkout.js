// Checkout.js - Premium Checkout Experience
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Lock, 
  Shield, 
  Truck, 
  RotateCcw,
  CreditCard,
  Wallet,
  Sparkles,
  CheckCircle,
  MapPin,
  User,
  Mail,
  Phone
} from "lucide-react";
import "./Checkout.css";

// PayPal icon component since it's not in lucide-react
const Paypal = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M7.5 14.25c-.5 0-.9.3-1 .8l-1.4 6.9c-.1.5.3 1 .8 1h2.1c.4 0 .8-.3.9-.7l.3-1.3c.1-.4.5-.7.9-.7h1.6c3.5 0 6.2-1.6 6.9-5 .2-.9.2-1.7.1-2.4-.1-.4-.5-.7-.9-.7h-3.3c-.5 0-.9.4-1 .9l-.3 1.8c-.1.5-.5.9-1 .9h-2.1zm11.1-6.9c-.7-3.4-3.4-5-6.9-5H8.5c-.5 0-.9.4-1 .9L5.1 15.1c-.1.5.3 1 .8 1h2.8l.9-4.5c.1-.5.5-.9 1-.9h2.2c3.5 0 6.2-1.6 6.9-5 .2-.9.2-1.7.1-2.4z"/>
  </svg>
);

const Checkout = ({ 
  cartItems = [], 
  onBackToShop, 
  onOrderComplete,
  darkMode = false 
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    // Shipping Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    
    // Payment Information
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
    
    // Shipping Method
    shippingMethod: 'standard',
  });

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shippingCost = formData.shippingMethod === 'express' ? 15.99 : 
                      formData.shippingMethod === 'priority' ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmitOrder = async () => {
    setIsProcessing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setOrderComplete(true);
    
    // Notify parent component after a delay
    setTimeout(() => {
      onOrderComplete();
    }, 2000);
  };

  const steps = [
    { number: 1, title: "Shipping", icon: MapPin },
    { number: 2, title: "Payment", icon: CreditCard },
    { number: 3, title: "Review", icon: CheckCircle }
  ];

  if (orderComplete) {
    return (
      <div className={`checkout-container ${darkMode ? 'dark' : ''}`}>
        <OrderConfirmation 
          orderTotal={total}
          itemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          darkMode={darkMode}
        />
      </div>
    );
  }

  return (
    <div className={`checkout-container ${darkMode ? 'dark' : ''}`}>
      {/* Header */}
      <div className="checkout-header">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBackToShop}
          className="back-button"
        >
          <ArrowLeft size={20} />
          Back to Shop
        </motion.button>
        
        <div className="checkout-title-section">
          <h1 className="checkout-title">Complete Your Purchase</h1>
          <p className="checkout-subtitle">Secure checkout with premium protection</p>
        </div>

        <div className="trust-badges">
          <div className="trust-badge">
            <Shield size={16} />
            <span>Secure</span>
          </div>
          <div className="trust-badge">
            <Lock size={16} />
            <span>Encrypted</span>
          </div>
        </div>
      </div>

      <div className="checkout-content">
        {/* Progress Steps */}
        <div className="progress-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="step-container">
                <div className={`step ${currentStep >= step.number ? 'active' : ''} ${currentStep > step.number ? 'completed' : ''}`}>
                  <div className="step-icon">
                    {currentStep > step.number ? (
                      <CheckCircle size={16} />
                    ) : (
                      <Icon size={16} />
                    )}
                  </div>
                  <span className="step-number">Step {step.number}</span>
                  <span className="step-title">{step.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`step-connector ${currentStep > step.number ? 'active' : ''}`} />
                )}
              </div>
            );
          })}
        </div>

        <div className="checkout-main">
          {/* Checkout Form */}
          <div className="checkout-form-section">
            {currentStep === 1 && (
              <ShippingStep 
                formData={formData}
                onInputChange={handleInputChange}
                darkMode={darkMode}
              />
            )}

            {currentStep === 2 && (
              <PaymentStep 
                formData={formData}
                onInputChange={handleInputChange}
                darkMode={darkMode}
              />
            )}

            {currentStep === 3 && (
              <ReviewStep 
                formData={formData}
                cartItems={cartItems}
                darkMode={darkMode}
              />
            )}

            {/* Navigation Buttons */}
            <div className="checkout-navigation">
              {currentStep > 1 && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePreviousStep}
                  className="nav-button secondary"
                >
                  Previous
                </motion.button>
              )}
              
              <div className="nav-spacer"></div>
              
              {currentStep < 3 ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleNextStep}
                  className="nav-button primary"
                >
                  Continue to {steps[currentStep].title}
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmitOrder}
                  disabled={isProcessing}
                  className={`submit-order-button ${isProcessing ? 'processing' : ''}`}
                >
                  {isProcessing ? (
                    <>
                      <div className="spinner"></div>
                      Processing Your Order...
                    </>
                  ) : (
                    <>
                      <Lock size={18} />
                      Complete Order - ${total.toFixed(2)}
                    </>
                  )}
                </motion.button>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary-section">
            <OrderSummary 
              cartItems={cartItems}
              subtotal={subtotal}
              shippingCost={shippingCost}
              tax={tax}
              total={total}
              shippingMethod={formData.shippingMethod}
              darkMode={darkMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Shipping Step Component
const ShippingStep = ({ formData, onInputChange, darkMode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="checkout-step"
    >
      <h2 className="step-title">Shipping Information</h2>
      <p className="step-description">Enter your shipping details</p>

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">
            <User size={16} />
            First Name *
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => onInputChange('firstName', e.target.value)}
            className="form-input"
            placeholder="Enter your first name"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Last Name *</label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => onInputChange('lastName', e.target.value)}
            className="form-input"
            placeholder="Enter your last name"
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <Mail size={16} />
            Email Address *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => onInputChange('email', e.target.value)}
            className="form-input"
            placeholder="your@email.com"
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <Phone size={16} />
            Phone Number *
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => onInputChange('phone', e.target.value)}
            className="form-input"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div className="form-group full-width">
          <label className="form-label">Street Address *</label>
          <input
            type="text"
            value={formData.address}
            onChange={(e) => onInputChange('address', e.target.value)}
            className="form-input"
            placeholder="123 Main Street"
          />
        </div>

        <div className="form-group">
          <label className="form-label">City *</label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => onInputChange('city', e.target.value)}
            className="form-input"
            placeholder="New York"
          />
        </div>

        <div className="form-group">
          <label className="form-label">ZIP Code *</label>
          <input
            type="text"
            value={formData.zipCode}
            onChange={(e) => onInputChange('zipCode', e.target.value)}
            className="form-input"
            placeholder="10001"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Country *</label>
          <select
            value={formData.country}
            onChange={(e) => onInputChange('country', e.target.value)}
            className="form-input"
          >
            <option value="">Select Country</option>
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="UK">United Kingdom</option>
            <option value="AU">Australia</option>
          </select>
        </div>
      </div>

      {/* Shipping Method */}
      <div className="shipping-methods">
        <h3 className="section-title">Shipping Method</h3>
        <div className="method-options">
          <label className={`method-option ${formData.shippingMethod === 'standard' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="shipping"
              value="standard"
              checked={formData.shippingMethod === 'standard'}
              onChange={(e) => onInputChange('shippingMethod', e.target.value)}
            />
            <div className="method-content">
              <div className="method-header">
                <Truck size={20} />
                <span className="method-name">Standard Shipping</span>
                <span className="method-price">FREE</span>
              </div>
              <p className="method-description">5-7 business days</p>
            </div>
          </label>

          <label className={`method-option ${formData.shippingMethod === 'priority' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="shipping"
              value="priority"
              checked={formData.shippingMethod === 'priority'}
              onChange={(e) => onInputChange('shippingMethod', e.target.value)}
            />
            <div className="method-content">
              <div className="method-header">
                <Truck size={20} />
                <span className="method-name">Priority Shipping</span>
                <span className="method-price">$9.99</span>
              </div>
              <p className="method-description">2-3 business days</p>
            </div>
          </label>

          <label className={`method-option ${formData.shippingMethod === 'express' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="shipping"
              value="express"
              checked={formData.shippingMethod === 'express'}
              onChange={(e) => onInputChange('shippingMethod', e.target.value)}
            />
            <div className="method-content">
              <div className="method-header">
                <Sparkles size={20} />
                <span className="method-name">Express Shipping</span>
                <span className="method-price">$15.99</span>
              </div>
              <p className="method-description">Next business day</p>
            </div>
          </label>
        </div>
      </div>
    </motion.div>
  );
};

// Payment Step Component
const PaymentStep = ({ formData, onInputChange, darkMode }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="checkout-step"
    >
      <h2 className="step-title">Payment Method</h2>
      <p className="step-description">Choose your preferred payment method</p>

      {/* Payment Method Selection */}
      <div className="payment-methods">
        <label className={`payment-method ${paymentMethod === 'card' ? 'selected' : ''}`}>
          <input
            type="radio"
            name="payment"
            value="card"
            checked={paymentMethod === 'card'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div className="method-content">
            <CreditCard size={20} />
            <span>Credit/Debit Card</span>
          </div>
        </label>

        <label className={`payment-method ${paymentMethod === 'paypal' ? 'selected' : ''}`}>
          <input
            type="radio"
            name="payment"
            value="paypal"
            checked={paymentMethod === 'paypal'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div className="method-content">
            <Paypal size={20} />
            <span>PayPal</span>
          </div>
        </label>

        <label className={`payment-method ${paymentMethod === 'wallet' ? 'selected' : ''}`}>
          <input
            type="radio"
            name="payment"
            value="wallet"
            checked={paymentMethod === 'wallet'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <div className="method-content">
            <Wallet size={20} />
            <span>Digital Wallet</span>
          </div>
        </label>
      </div>

      {/* Card Details */}
      {paymentMethod === 'card' && (
        <div className="form-grid">
          <div className="form-group full-width">
            <label className="form-label">Name on Card *</label>
            <input
              type="text"
              value={formData.nameOnCard}
              onChange={(e) => onInputChange('nameOnCard', e.target.value)}
              className="form-input"
              placeholder="John Doe"
            />
          </div>

          <div className="form-group full-width">
            <label className="form-label">Card Number *</label>
            <input
              type="text"
              value={formData.cardNumber}
              onChange={(e) => onInputChange('cardNumber', e.target.value)}
              className="form-input"
              placeholder="1234 5678 9012 3456"
              maxLength="19"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Expiry Date *</label>
            <input
              type="text"
              value={formData.expiryDate}
              onChange={(e) => onInputChange('expiryDate', e.target.value)}
              className="form-input"
              placeholder="MM/YY"
              maxLength="5"
            />
          </div>

          <div className="form-group">
            <label className="form-label">CVV *</label>
            <input
              type="text"
              value={formData.cvv}
              onChange={(e) => onInputChange('cvv', e.target.value)}
              className="form-input"
              placeholder="123"
              maxLength="3"
            />
          </div>
        </div>
      )}

      {/* Security Badges */}
      <div className="security-badges">
        <div className="security-badge">
          <Shield size={16} />
          <span>256-bit SSL Encryption</span>
        </div>
        <div className="security-badge">
          <Lock size={16} />
          <span>PCI DSS Compliant</span>
        </div>
      </div>
    </motion.div>
  );
};

// Review Step Component
const ReviewStep = ({ formData, cartItems, darkMode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="checkout-step"
    >
      <h2 className="step-title">Review Your Order</h2>
      <p className="step-description">Please review your information before placing the order</p>

      {/* Order Items */}
      <div className="review-section">
        <h3 className="section-title">Order Items</h3>
        <div className="review-items">
          {cartItems.map((item) => (
            <div key={item.id} className="review-item">
              <img src={item.imageUrl} alt={item.name} className="review-item-image" />
              <div className="review-item-details">
                <h4 className="review-item-name">{item.name}</h4>
                <p className="review-item-price">${item.price} x {item.quantity}</p>
              </div>
              <div className="review-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Information */}
      <div className="review-section">
        <h3 className="section-title">Shipping Information</h3>
        <div className="review-info">
          <p><strong>{formData.firstName} {formData.lastName}</strong></p>
          <p>{formData.address}</p>
          <p>{formData.city}, {formData.zipCode}</p>
          <p>{formData.country}</p>
          <p>{formData.email}</p>
          <p>{formData.phone}</p>
        </div>
      </div>

      {/* Shipping Method */}
      <div className="review-section">
        <h3 className="section-title">Shipping Method</h3>
        <div className="review-shipping">
          {formData.shippingMethod === 'standard' && 'Standard Shipping (5-7 business days)'}
          {formData.shippingMethod === 'priority' && 'Priority Shipping (2-3 business days)'}
          {formData.shippingMethod === 'express' && 'Express Shipping (Next business day)'}
        </div>
      </div>

      {/* Trust Assurance */}
      <div className="trust-assurance">
        <div className="assurance-item">
          <Shield size={20} />
          <div>
            <strong>Buyer Protection</strong>
            <p>Full refund if you don't receive your order</p>
          </div>
        </div>
        <div className="assurance-item">
          <RotateCcw size={20} />
          <div>
            <strong>30-Day Returns</strong>
            <p>Easy returns within 30 days</p>
          </div>
        </div>
        <div className="assurance-item">
          <Truck size={20} />
          <div>
            <strong>Free Shipping</strong>
            <p>On all orders over $100</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Order Summary Component
const OrderSummary = ({ cartItems, subtotal, shippingCost, tax, total, shippingMethod, darkMode }) => {
  return (
    <div className="order-summary">
      <h3 className="summary-title">Order Summary</h3>
      
      <div className="summary-items">
        {cartItems.map((item) => (
          <div key={item.id} className="summary-item">
            <div className="item-image">
              <img src={item.imageUrl} alt={item.name} />
              <span className="item-quantity">{item.quantity}</span>
            </div>
            <div className="item-details">
              <h4 className="item-name">{item.name}</h4>
              <p className="item-price">${item.price}</p>
            </div>
            <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>
          </div>
        ))}
      </div>

      <div className="summary-totals">
        <div className="total-row">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="total-row">
          <span>Shipping</span>
          <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
        </div>
        <div className="total-row">
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="total-row grand-total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="summary-shipping">
        <Truck size={16} />
        <span>
          {shippingMethod === 'standard' && 'Standard Shipping (5-7 days)'}
          {shippingMethod === 'priority' && 'Priority Shipping (2-3 days)'}
          {shippingMethod === 'express' && 'Express Shipping (Next day)'}
        </span>
      </div>
    </div>
  );
};

// Order Confirmation Component
const OrderConfirmation = ({ orderTotal, itemsCount, darkMode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="order-confirmation"
    >
      <div className="confirmation-icon">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <CheckCircle size={64} />
        </motion.div>
      </div>
      
      <h1 className="confirmation-title">Order Confirmed!</h1>
      <p className="confirmation-message">
        Thank you for your purchase. Your order has been successfully processed.
      </p>
      
      <div className="confirmation-details">
        <div className="detail-item">
          <strong>Order Total:</strong>
          <span>${orderTotal.toFixed(2)}</span>
        </div>
        <div className="detail-item">
          <strong>Items:</strong>
          <span>{itemsCount}</span>
        </div>
        <div className="detail-item">
          <strong>Order Number:</strong>
          <span>#{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="continue-shopping-btn"
        onClick={() => window.location.reload()} // Or navigate to shop
      >
        Continue Shopping
      </motion.button>
    </motion.div>
  );
};

export default Checkout;