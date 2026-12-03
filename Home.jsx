import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
        <div className="bg-circle circle-4"></div>

        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Every drop counts.<br />
              Every donor matters.
            </h1>
            <p className="hero-subtitle">
              Connect with life-saving blood donors instantly. Our AI-powered
              platform matches donors with patients in real-time, ensuring no life is
              lost due to blood shortages.
            </p>
            <div className="hero-actions">
              <Link to="/find-donor" className="btn btn-primary">
                <span className="btn-icon" style={{color: 'var(--primary)'}}>🔍</span> 
                Find Donor
              </Link>
              <Link to="/register" className="btn btn-secondary">
                <span className="btn-icon">🩸</span> 
                Register as Donor
              </Link>
            </div>
            
            <div className="stats-container">
              <div className="stat-item">
                <h3>50K+</h3>
                <p>Lives Saved</p>
              </div>
              <div className="stat-item">
                <h3>25K+</h3>
                <p>Active Donors</p>
              </div>
              <div className="stat-item">
                <h3>100+</h3>
                <p>Partner Hospitals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <h3>Real-time Matching</h3>
            <p>Instant donor-patient matching using advanced AI algorithms.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </div>
            <h3>Privacy First</h3>
            <p>End-to-end encryption and anonymous communication.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
            </div>
            <h3>Live Analytics</h3>
            <p>Real-time blood inventory tracking and demand forecasting.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            </div>
            <h3>AI Assistant</h3>
            <p>24/7 AI chatbot for guidance and support.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
