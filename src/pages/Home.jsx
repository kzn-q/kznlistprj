// Home.jsx - Enhanced Welcome Page
import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      {/* Floating Background Elements */}
      <div className="floating-elements">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
      </div>
      
      {/* Main Content */}
      <div className="home-content">
        <h1 className="home-title">
          Bienvenue sur la page d'accueil
        </h1>
        
        <p className="home-subtitle">
          Découvrez une expérience exceptionnelle avec notre plateforme moderne et intuitive
        </p>
        
        {/* Action Buttons */}
        <div className="home-actions">
          <button className="home-btn home-btn-primary">
            <span>🚀</span>
            Commencer
          </button>
          <button className="home-btn home-btn-secondary">
            <span>📚</span>
            En savoir plus
          </button>
        </div>
        
        {/* Features Grid */}
        <div className="home-features">
          <div className="feature-card">
            <span className="feature-icon">⚡</span>
            <h3 className="feature-title">Rapide</h3>
            <p className="feature-description">
              Performance optimisée pour une expérience fluide
            </p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">🎨</span>
            <h3 className="feature-title">Moderne</h3>
            <p className="feature-description">
              Design élégant et interface utilisateur intuitive
            </p>
          </div>
          
          <div className="feature-card">
            <span className="feature-icon">🔒</span>
            <h3 className="feature-title">Sécurisé</h3>
            <p className="feature-description">
              Protection avancée de vos données et vie privée
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;