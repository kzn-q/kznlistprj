// About.jsx - ULTIMATE PREMIUM EDITION v2.0 - FIXED
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  Shield, 
  Truck, 
  Heart, 
  Users, 
  Award, 
  Globe,
  Sparkles,
  Crown,
  Gem,
  Zap,
  CheckCircle,
  ThumbsUp,
  Target,
  Clock,
  TrendingUp,
  Palette
} from 'lucide-react';
import './About.css';

function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const stats = [
    { number: '50K+', label: 'Happy Customers', icon: Users, color: '#FF6B6B' },
    { number: '99.8%', label: 'Satisfaction Rate', icon: ThumbsUp, color: '#4ECDC4' },
    { number: '24/7', label: 'Customer Support', icon: Shield, color: '#45B7D1' },
    { number: '100+', label: 'Premium Brands', icon: Crown, color: '#FFA07A' }
  ];

  const values = [
    {
      icon: Gem,
      title: 'Uncompromising Quality',
      description: 'Every product is meticulously curated and tested to meet our premium standards.',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: Sparkles,
      title: 'Luxury Experience',
      description: 'From browsing to unboxing, we deliver an exceptional luxury shopping journey.',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We go above and beyond for every customer.',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: Globe,
      title: 'Global Excellence',
      description: 'Serving customers worldwide with premium international shipping and support.',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const team = [
    {
      name: 'Sasuke Utchiha',
      role: 'Founder & CEO',
      image: 'https://yt3.ggpht.com/a/AGF-l7_Vwkl9G3i-CML35baoZegsDhRrYatDYar3CA=s900-mo-c-c0xffffffff-rj-k-no',
      description: 'Visionary leader with 15+ years in luxury retail',
      social: ['in', 'ig', 'tw']
    },
    {
      name: 'Edward Elric',
      role: 'Creative Director',
      image: 'https://th.bing.com/th/id/R.0fd8f9e8518975545fff225047baafdd?rik=3OPmrZGKnTuQAA&riu=http%3a%2f%2fwallpapercave.com%2fwp%2fzYpEFms.jpg&ehk=SyNXu%2f41ziIxZW1XGWosxprnCtg5iwF5XltJI%2fNdFbI%3d&risl=&pid=ImgRaw&r=0',
      description: 'Award-winning designer and brand strategist',
      social: ['in', 'ig', 'tw']
    },
    {
      name: 'Roy Mustang',
      role: 'Head of Customer Experience',
      image: 'https://rare-gallery.com/uploads/posts/207765-roy-mustang-4000x3544.jpg',
      description: 'Dedicated to creating unforgettable customer journeys',
      social: ['in', 'ig', 'tw']
    }
  ];

  // FIXED: All easing functions use valid values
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
      x: [0, 10, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="ultimate-about">
      {/* Enhanced Animated Background */}
      <div className="background-elements">
        <motion.div 
          className="floating-orb orb-1" 
          variants={floatingVariants}
          animate="float"
        />
        <motion.div 
          className="floating-orb orb-2"
          variants={floatingVariants}
          animate="float"
          transition={{ delay: 2 }}
        />
        <motion.div 
          className="floating-orb orb-3"
          variants={floatingVariants}
          animate="float"
          transition={{ delay: 4 }}
        />
        <div className="animated-grid"></div>
        <div className="glow-effect"></div>
      </div>

      <motion.div 
        className="about-container"
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {/* Enhanced Hero Section */}
        <motion.section className="about-hero" variants={itemVariants}>
          <div className="hero-content">
            <motion.div 
              className="hero-badge"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ 
                delay: 0.5, 
                type: "spring", 
                stiffness: 200,
                damping: 15 
              }}
              whileHover={{ scale: 1.1, rotate: -5 }}
            >
              <Crown size={20} />
              <span>Premium Experience</span>
              <div className="badge-sparkle"></div>
            </motion.div>
            
            <motion.h1 
              className="hero-title"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                delay: 0.3,
                duration: 1,
                ease: "easeOut"
              }}
            >
              Redefining <span className="gradient-text">Luxury</span> Shopping
              <div className="title-underline"></div>
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, ease: "easeOut" }}
            >
              Where exceptional quality meets unparalleled service. We're not just a store; 
              we're a destination for those who appreciate the finer things in life.
            </motion.p>

            <motion.div 
              className="hero-stats"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, ease: "easeOut" }}
            >
              {stats.map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="stat-card"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ 
                    delay: 1 + index * 0.1,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ 
                    scale: 1.08, 
                    y: -8,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div 
                    className="stat-icon"
                    style={{ '--icon-color': stat.color }}
                  >
                    <stat.icon size={28} />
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

          {/* Hero Visual Element */}
          <motion.div 
            className="hero-visual"
            initial={{ x: 100, opacity: 0, rotate: 10 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            transition={{ delay: 1.2, ease: "easeOut" }}
          >
            <div className="visual-container">
              <div className="floating-shape shape-1"></div>
              <div className="floating-shape shape-2"></div>
              <div className="floating-shape shape-3"></div>
            </div>
          </motion.div>
        </motion.section>

        {/* Enhanced Story Section */}
        <motion.section className="about-story" variants={itemVariants}>
          <div className="story-content">
            <motion.div 
              className="story-header"
              initial={{ x: -80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ ease: "easeOut" }}
            >
              <h2 className="section-title">
                Our <span className="gradient-text">Journey</span> to Excellence
              </h2>
              <div className="section-divider">
                <Sparkles size={20} />
              </div>
            </motion.div>

            <div className="story-grid">
              <motion.div 
                className="story-text"
                initial={{ x: -80, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, ease: "easeOut" }}
              >
                <motion.h3 
                  className="story-title"
                  whileInView={{ y: 0, opacity: 1 }}
                  initial={{ y: 40, opacity: 0 }}
                  viewport={{ once: true }}
                  transition={{ ease: "easeOut" }}
                >
                  Crafting Dreams into Reality
                </motion.h3>
                <p className="story-description">
                  Founded in 2018, FadelShop emerged from a simple yet powerful vision: 
                  to create a shopping experience that transcends ordinary e-commerce. 
                  We believe that luxury isn't just about price—it's about craftsmanship, 
                  attention to detail, and creating moments that matter.
                </p>
                <p className="story-description">
                  Our journey began with a small collection of handpicked items and has 
                  evolved into a global destination for discerning shoppers who value 
                  quality, authenticity, and exceptional service.
                </p>
                
                <motion.div 
                  className="milestone-highlights"
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, ease: "easeOut" }}
                >
                  {[
                    { icon: Award, text: '2023 Luxury Retailer of the Year' },
                    { icon: Star, text: '4.9/5 Customer Rating' },
                    { icon: Globe, text: 'Serving 50+ Countries' },
                    { icon: TrendingUp, text: '300% Growth in 2024' }
                  ].map((milestone, index) => (
                    <motion.div 
                      key={index}
                      className="milestone"
                      whileHover={{ scale: 1.05, x: 10 }}
                      transition={{ ease: "easeOut" }}
                    >
                      <milestone.icon size={20} className="milestone-icon" />
                      <span>{milestone.text}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.div 
                className="story-visual"
                initial={{ x: 80, opacity: 0, rotate: -5 }}
                whileInView={{ x: 0, opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, ease: "easeOut" }}
              >
                <div className="visual-card">
                  <div className="card-glow"></div>
                  <div className="card-reflection"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop" 
                    alt="Our premium store"
                    className="visual-image"
                  />
                  <div className="visual-overlay">
                    <Sparkles size={32} />
                    <p>Where Excellence Meets Elegance</p>
                  </div>
                  <div className="corner-decoration"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Enhanced Values Section */}
        <motion.section className="about-values" variants={itemVariants}>
          <div className="values-content">
            <motion.div 
              className="values-header"
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ease: "easeOut" }}
            >
              <h2 className="section-title">
                Our Core <span className="gradient-text">Values</span>
              </h2>
              <p className="section-subtitle">
                The principles that guide every decision we make and every experience we create
              </p>
            </motion.div>

            <div className="values-grid">
              {values.map((value, index) => (
                <motion.div 
                  key={value.title}
                  className="value-card"
                  initial={{ y: 80, opacity: 0, scale: 0.8, rotateY: 90 }}
                  whileInView={{ y: 0, opacity: 1, scale: 1, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.15,
                    duration: 0.8,
                    ease: "easeOut"
                  }}
                  whileHover={{ 
                    y: -15,
                    scale: 1.05,
                    rotateZ: index % 2 === 0 ? 2 : -2,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                  style={{ '--card-gradient': value.gradient }}
                >
                  <div className="value-icon-container">
                    <div className="value-icon-glow"></div>
                    <value.icon size={36} className="value-icon" />
                    <div className="value-orb"></div>
                  </div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                  <div className="value-decoration">
                    <div className="decoration-line"></div>
                  </div>
                  <div className="card-shine"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Enhanced Team Section */}
        <motion.section className="about-team" variants={itemVariants}>
          <div className="team-content">
            <motion.div 
              className="team-header"
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ ease: "easeOut" }}
            >
              <h2 className="section-title">
                Meet Our <span className="gradient-text">Dream Team</span>
              </h2>
              <p className="section-subtitle">
                The passionate individuals behind our exceptional service and curated collections
              </p>
            </motion.div>

            <div className="team-grid">
              {team.map((member, index) => (
                <motion.div 
                  key={member.name}
                  className="team-card"
                  initial={{ y: 80, opacity: 0, scale: 0.9 }}
                  whileInView={{ y: 0, opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -12,
                    scale: 1.03,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                >
                  <div className="member-image-container">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="member-image"
                    />
                    <div className="member-overlay">
                      <div className="social-links">
                        {member.social.map((platform, i) => (
                          <motion.button 
                            key={i}
                            className="social-btn"
                            whileHover={{ scale: 1.2, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ ease: "easeOut" }}
                          >
                            {platform}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                    <div className="member-glow"></div>
                    <div className="member-frame"></div>
                  </div>
                  <div className="member-info">
                    <h3 className="member-name">{member.name}</h3>
                    <p className="member-role">{member.role}</p>
                    <p className="member-description">{member.description}</p>
                    <div className="member-skills">
                      <span className="skill-tag">Leadership</span>
                      <span className="skill-tag">Innovation</span>
                      <span className="skill-tag">Strategy</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Enhanced Mission Section */}
        <motion.section className="about-mission" variants={itemVariants}>
          <div className="mission-content">
            <motion.div 
              className="mission-card"
              initial={{ scale: 0.8, opacity: 0, rotateX: 45 }}
              whileInView={{ scale: 1, opacity: 1, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ 
                type: "spring", 
                stiffness: 80,
                damping: 15
              }}
              whileHover={{ 
                scale: 1.02,
                transition: { type: "spring", stiffness: 200 }
              }}
            >
              <div className="mission-glow"></div>
              <div className="mission-particles">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="particle" style={{ '--i': i }}></div>
                ))}
              </div>
              <Target size={52} className="mission-icon" />
              <h2 className="mission-title">Our Mission</h2>
              <p className="mission-statement">
                To redefine luxury e-commerce by delivering unparalleled quality, 
                exceptional service, and creating meaningful connections with our 
                community of discerning customers worldwide.
              </p>
              <motion.div 
                className="mission-cta"
                whileHover={{ 
                  scale: 1.08,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}
                whileTap={{ scale: 0.92 }}
                transition={{ ease: "easeOut" }}
              >
                <Zap size={22} />
                <span>Join Our Journey</span>
                <div className="cta-sparkle"></div>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Enhanced Trust Section */}
        <motion.section className="about-trust" variants={itemVariants}>
          <div className="trust-content">
            <motion.div 
              className="trust-badges"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.1 }}
            >
              {[
                { icon: Shield, text: 'Secure Shopping' },
                { icon: Truck, text: 'Global Shipping' },
                { icon: CheckCircle, text: 'Quality Guaranteed' },
                { icon: Heart, text: 'Customer Love' },
                { icon: Clock, text: 'Fast Delivery' },
                { icon: Palette, text: 'Curated Selection' }
              ].map((badge, index) => (
                <motion.div 
                  key={badge.text}
                  className="trust-badge"
                  initial={{ scale: 0, rotate: 180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 150
                  }}
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 5,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <badge.icon size={26} />
                  <span>{badge.text}</span>
                  <div className="badge-dot"></div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

export default About;