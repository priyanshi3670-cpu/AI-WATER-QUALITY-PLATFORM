import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Droplets, ShieldCheck, BrainCircuit } from 'lucide-react';
import Navbar from '../components/Navbar';
import './HomePage.css';

// Main Component
const HomePage = () => {
  return (
    <div className="homepage-container">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <ImpactSection />
      <AISection />
      <CTASection />
    </div>
  );
};

// Hero Section
const HeroSection = () => (
  <section className="hero-section">
    <div className="hero-content">
      <h1 className="hero-title">AI-Powered Water Quality Intelligence</h1>
      <p className="hero-subtitle">
        Real-Time Monitoring • AI Prediction • Safe Water for All
      </p>
      <div className="hero-cta">
        <Link to="/app/dashboard" className="cta-button cta-primary">
          View Dashboard
        </Link>
        <Link to="/learn-more" className="cta-button cta-secondary">
          Learn How It Works
        </Link>
      </div>
    </div>
  </section>
);

// Features Section
const features = [
  {
    icon: <Droplets size={32} />,
    title: 'Real-Time Water Monitoring',
    description: 'Track key metrics like pH, turbidity, and TDS with live data from IoT sensors.',
  },
  {
    icon: <BrainCircuit size={32} />,
    title: 'AI-Based Prediction & Alerts',
    description: 'Our AI predicts potential contamination and sends instant alerts to prevent crises.',
  },
  {
    icon: <Zap size={32} />,
    title: 'Explainable AI Insights',
    description: 'Understand the "why" behind AI predictions with simple, clear explanations.',
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Community-Focused Safety',
    description: 'Empowering communities with the data they need to ensure their water is safe.',
  },
];

const FeaturesSection = () => (
  <section className="features-section">
    <h2 className="features-title">A Proactive Approach to Water Safety</h2>
    <div className="features-grid">
      {features.map((feature, index) => (
        <div key={index} className="feature-card">
          <div className="icon">{feature.icon}</div>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      ))}
    </div>
  </section>
);

// Impact Section
const ImpactSection = () => (
  <section className="impact-section">
    <h2 className="impact-title">Our Impact in Numbers</h2>
    <p className="impact-subtitle">We are dedicated to making a tangible difference in communities worldwide.</p>
    <div className="impact-grid">
      <div className="impact-card">
        <p className="number">1,200+</p>
        <p className="label">Water Sources Monitored</p>
      </div>
      <div className="impact-card">
        <p className="number">5,400+</p>
        <p className="label">Alerts Generated</p>
      </div>
      <div className="impact-card">
        <p className="number">85,000+</p>
        <p className="label">Communities Protected</p>
      </div>
    </div>
  </section>
);

// AI Section
const AISection = () => (
  <section className="ai-section">
    <div className="container">
      <div className="ai-icon">🤖💧</div>
      <h2 className="ai-title">From Data to Decisions</h2>
      <p className="ai-text">
        Our friendly AI mascot, 'Aqua', represents our core mission: turning raw, complex water data into simple, actionable, and life-saving decisions for everyone.
      </p>
    </div>
  </section>
);

// CTA Section
const CTASection = () => (
  <section className="cta-section">
    <div className="container">
      <h2 className="cta-title">Ready to Ensure Water Safety?</h2>
      <p className="cta-text">
        Join us in the mission to provide safe water for all. Access the dashboard, register for alerts, or get started today.
      </p>
      <div className="hero-cta">
        <Link to="/register" className="cta-button cta-secondary" style={{borderColor: 'white', color: 'white'}}>
          Get Started
        </Link>
        <Link to="/login" className="cta-button cta-primary">
          Login to Dashboard
        </Link>
      </div>
    </div>
  </section>
);

export default HomePage;