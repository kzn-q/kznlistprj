// Contact.jsx - ULTIMATE PREMIUM EDITION v2.0
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  Star,
  Shield,
  Zap,
  Sparkles,
  Crown,
  MessageCircle,
  User,
  Award,
  Heart,
  Globe,
  Rocket,
  ThumbsUp,
  Target
} from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [hoveredMethod, setHoveredMethod] = useState(null);

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'support@fadelshop.com',
      description: 'Send us an email anytime',
      color: '#667eea',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '(555) 123-4567',
      description: 'Mon-Fri from 9am to 6pm',
      color: '#f5576c',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: '123 Luxury Avenue',
      description: 'Premium City, PC 12345',
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon-Fri: 9AM-6PM',
      description: 'Saturday: 10AM-4PM',
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const features = [
    { icon: Shield, text: 'Secure Communication', color: '#667eea' },
    { icon: Zap, text: 'Fast Response', color: '#f59e0b' },
    { icon: Star, text: 'Premium Support', color: '#f5576c' },
    { icon: Award, text: 'Expert Team', color: '#10b981' },
    { icon: Globe, text: 'Global Reach', color: '#4facfe' },
    { icon: Rocket, text: 'Quick Solutions', color: '#f093fb' }
  ];

  const stats = [
    { number: '24/7', label: 'Support', icon: Clock },
    { number: '99%', label: 'Satisfaction', icon: Heart },
    { number: '1h', label: 'Avg. Response', icon: Zap },
    { number: '50K+', label: 'Happy Clients', icon: ThumbsUp }
  ];

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  const handleFocus = (field) => {
    setFocusedField(field);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call with enhanced animation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Form submitted with data:', formData);
    setSubmittedData(formData);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  // Fixed easing functions
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 80, opacity: 0, scale: 0.8 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [-20, 20, -20],
      x: [0, 15, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="ultimate-contact">
      {/* Enhanced Animated Background */}
      <div className="contact-background">
        <motion.div 
          className="floating-shape shape-1"
          variants={floatingVariants}
          animate="float"
        />
        <motion.div 
          className="floating-shape shape-2"
          variants={floatingVariants}
          animate="float"
          transition={{ delay: 2 }}
        />
        <motion.div 
          className="floating-shape shape-3"
          variants={floatingVariants}
          animate="float"
          transition={{ delay: 4 }}
        />
        <div className="animated-grid"></div>
        <div className="glow-overlay"></div>
        <div className="particles-container">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      </div>

      <motion.div 
        className="contact-container"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Enhanced Header Section */}
        <motion.section className="contact-hero" variants={itemVariants}>
          <div className="hero-content">
            <motion.div 
              className="hero-badge"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                delay: 0.3, 
                type: "spring", 
                stiffness: 200,
                damping: 15 
              }}
              whileHover={{ scale: 1.1, rotate: -5 }}
            >
              <MessageCircle size={20} />
              <span>Premium Support</span>
              <div className="badge-sparkle"></div>
            </motion.div>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                delay: 0.5,
                duration: 1,
                ease: "easeOut"
              }}
            >
              Let's Create <span className="gradient-text">Magic</span> Together
              <div className="title-underline"></div>
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, ease: "easeOut" }}
            >
              Your vision deserves exceptional execution. Reach out to our premium support team 
              and experience service that goes beyond expectations.
            </motion.p>

            {/* Enhanced Stats */}
            <motion.div 
              className="hero-stats"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, ease: "easeOut" }}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="stat-card"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ 
                    delay: 1.1 + index * 0.1,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ 
                    scale: 1.08, 
                    y: -8,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                >
                  <div className="stat-icon">
                    <stat.icon size={24} />
                  </div>
                  <div className="stat-content">
                    <h3 className="stat-number">{stat.number}</h3>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                  <div className="stat-glow"></div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* Enhanced Success Message */}
        <AnimatePresence>
          {submittedData && (
            <motion.div 
              className="success-message"
              initial={{ scale: 0.8, opacity: 0, y: 50, rotateX: 90 }}
              animate={{ scale: 1, opacity: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: -50, rotateX: -90 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              <div className="success-content">
                <div className="success-glow"></div>
                <motion.div 
                  className="success-icon"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
                >
                  <CheckCircle size={52} />
                  <div className="icon-ring"></div>
                </motion.div>
                <motion.h2 
                  className="success-title"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Message Sent Successfully! 🎉
                </motion.h2>
                <motion.p 
                  className="success-subtitle"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Thank you for reaching out! Our team will get back to you within 24 hours.
                </motion.p>
                
                <motion.div 
                  className="submission-details"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3 className="details-title">Your Submission</h3>
                  <div className="details-grid">
                    <motion.div 
                      className="detail-item"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      <User size={18} />
                      <strong>Name:</strong>
                      <span>{submittedData.name}</span>
                    </motion.div>
                    <motion.div 
                      className="detail-item"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.7 }}
                    >
                      <Mail size={18} />
                      <strong>Email:</strong>
                      <span>{submittedData.email}</span>
                    </motion.div>
                    <motion.div 
                      className="detail-item"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      <MessageCircle size={18} />
                      <strong>Subject:</strong>
                      <span>{submittedData.subject}</span>
                    </motion.div>
                  </div>
                </motion.div>

                <motion.button
                  className="close-success"
                  onClick={() => setSubmittedData(null)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enhanced Main Content */}
        <div className="contact-content">
          {/* Enhanced Contact Information */}
          <motion.div 
            className="contact-info-section"
            variants={itemVariants}
          >
            <motion.div 
              className="section-header"
              initial={{ x: -80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ ease: "easeOut" }}
            >
              <h2 className="section-title">
                Get in <span className="gradient-text">Touch</span>
              </h2>
              <p className="section-description">
                Multiple ways to connect with our premium support team. We're here to help you 
                achieve extraordinary results.
              </p>
              <div className="section-divider">
                <Sparkles size={20} />
              </div>
            </motion.div>

            <div className="contact-methods">
              {contactInfo.map((method, index) => (
                <motion.div 
                  key={method.title}
                  className="contact-method-card"
                  initial={{ y: 80, opacity: 0, scale: 0.9 }}
                  whileInView={{ y: 0, opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.15,
                    duration: 0.6,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    y: -12,
                    scale: 1.03,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  onHoverStart={() => setHoveredMethod(method.title)}
                  onHoverEnd={() => setHoveredMethod(null)}
                  style={{ '--method-gradient': method.gradient }}
                >
                  <div className="method-icon-container">
                    <div className="method-icon-glow"></div>
                    <div className="method-icon">
                      <method.icon size={28} />
                    </div>
                    <div className="method-orb"></div>
                  </div>
                  <div className="method-content">
                    <h3 className="method-title">{method.title}</h3>
                    <p className="method-detail">{method.details}</p>
                    <p className="method-description">{method.description}</p>
                  </div>
                  <div className="method-decoration">
                    <div className="decoration-line"></div>
                  </div>
                  <div className="card-shine"></div>
                </motion.div>
              ))}
            </div>

            {/* Enhanced Features */}
            <motion.div 
              className="features-section"
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, ease: "easeOut" }}
            >
              <motion.h3 
                className="features-title"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                Why Choose Our Support?
              </motion.h3>
              <div className="features-grid">
                {features.map((feature, index) => (
                  <motion.div 
                    key={feature.text}
                    className="feature-item"
                    initial={{ scale: 0, rotateY: 90 }}
                    whileInView={{ scale: 1, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: 0.6 + index * 0.1, 
                      type: "spring",
                      stiffness: 100 
                    }}
                    whileHover={{ 
                      scale: 1.15,
                      y: -5,
                      transition: { type: "spring", stiffness: 300 }
                    }}
                    style={{ '--feature-color': feature.color }}
                  >
                    <div className="feature-icon">
                      <feature.icon size={22} />
                    </div>
                    <span>{feature.text}</span>
                    <div className="feature-glow"></div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Enhanced Contact Form */}
          <motion.div 
            className="contact-form-section"
            variants={itemVariants}
          >
            <motion.div 
              className="form-container"
              initial={{ x: 80, opacity: 0, scale: 0.95 }}
              whileInView={{ x: 0, opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ 
                delay: 0.3,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.005,
                transition: { type: "spring", stiffness: 200 }
              }}
            >
              <div className="form-glow"></div>
              <div className="form-header">
                <motion.div 
                  className="form-badge"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, type: "spring" }}
                >
                  <Crown size={18} />
                  <span>Premium Support Form</span>
                  <div className="badge-dot"></div>
                </motion.div>
                <motion.h2 
                  className="form-title"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  Send Us a Message
                </motion.h2>
                <motion.p 
                  className="form-subtitle"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  Let's start a conversation about your needs and how we can help you succeed.
                </motion.p>
              </div>

              <form className="ultimate-contact-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  <motion.div 
                    className={`form-group ${focusedField === 'name' ? 'focused' : ''}`}
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                  >
                    <label htmlFor="name" className="form-label">
                      <User size={20} />
                      Your Name
                    </label>
                    <input 
                      type="text" 
                      id="name" 
                      className="form-input"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => handleFocus('name')}
                      onBlur={handleBlur}
                      required
                    />
                    <div className="input-glow"></div>
                    <div className="input-highlight"></div>
                  </motion.div>

                  <motion.div 
                    className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.75 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                  >
                    <label htmlFor="email" className="form-label">
                      <Mail size={20} />
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      className="form-input"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => handleFocus('email')}
                      onBlur={handleBlur}
                      required
                    />
                    <div className="input-glow"></div>
                    <div className="input-highlight"></div>
                  </motion.div>
                </div>

                <motion.div 
                  className={`form-group ${focusedField === 'subject' ? 'focused' : ''}`}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <label htmlFor="subject" className="form-label">
                    <MessageCircle size={20} />
                    Subject
                  </label>
                  <input 
                    type="text" 
                    id="subject" 
                    className="form-input"
                    placeholder="What is this regarding?"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => handleFocus('subject')}
                    onBlur={handleBlur}
                    required
                  />
                  <div className="input-glow"></div>
                  <div className="input-highlight"></div>
                </motion.div>

                <motion.div 
                  className={`form-group ${focusedField === 'message' ? 'focused' : ''}`}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.85 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                >
                  <label htmlFor="message" className="form-label">
                    <Sparkles size={20} />
                    Your Message
                  </label>
                  <textarea 
                    id="message" 
                    rows="6" 
                    className="form-textarea"
                    placeholder="Tell us about your project, questions, or how we can help you..."
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={handleBlur}
                    required
                  ></textarea>
                  <div className="input-glow"></div>
                  <div className="input-highlight"></div>
                </motion.div>

                <motion.button 
                  type="submit" 
                  className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                  whileHover={{ 
                    scale: isSubmitting ? 1 : 1.05,
                    y: isSubmitting ? 0 : -3
                  }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div 
                        className="submit-spinner"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      <span>Sending Your Message...</span>
                      <motion.div 
                        className="sending-dots"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <motion.span
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                        >.</motion.span>
                        <motion.span
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                        >.</motion.span>
                        <motion.span
                          animate={{ opacity: [0, 1, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                        >.</motion.span>
                      </motion.div>
                    </>
                  ) : (
                    <>
                      <Send size={22} />
                      <span>Send Premium Message</span>
                      <div className="button-shine"></div>
                      <div className="button-particles">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="particle" style={{ '--i': i }}></div>
                        ))}
                      </div>
                    </>
                  )}
                </motion.button>
              </form>

              <motion.div 
                className="form-footer"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
              >
                <div className="guarantee-badge">
                  <Shield size={18} />
                  <span>We respond within 24 hours • 100% Secure • Premium Support</span>
                  <div className="guarantee-glow"></div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Enhanced CTA Section */}
        <motion.section 
          className="contact-cta"
          variants={itemVariants}
        >
          <div className="cta-content">
            <motion.div 
              className="cta-card"
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              whileInView={{ scale: 1, opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div className="cta-glow"></div>
              <Target size={52} className="cta-icon" />
              <motion.h2 
                className="cta-title"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Ready to Elevate Your Experience?
              </motion.h2>
              <motion.p 
                className="cta-description"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Join thousands of satisfied customers who trust us with their vision. 
                Let's build something extraordinary together.
              </motion.p>
              <motion.div 
                className="cta-stats"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                {stats.map((stat, index) => (
                  <motion.div 
                    key={stat.label}
                    className="cta-stat"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <stat.icon size={20} className="stat-icon" />
                    <span className="stat-number">{stat.number}</span>
                    <span className="stat-label">{stat.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

export default Contact;