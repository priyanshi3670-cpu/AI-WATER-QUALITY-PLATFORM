import React from 'react';
import Navbar from '../components/Navbar';
import { Droplets, BrainCircuit, LayoutGrid, Siren, Target, Globe, Cpu } from 'lucide-react';
import './AboutPage.css';

// --- Main Page Component ---
const AboutPage = () => {
  return (
    <div className="about-page">
      <Navbar />
      <HeroSection />
      <WhoWeAreSection />
      <MissionVisionSection />
      <FeaturesSection />
      <WhyAISection />
      <AcademicSection />
    </div>
  );
};


// --- Section Sub-components ---

const HeroSection = () => (
  <section className="about-hero-section">
    <h1 className="about-hero-title">About Us</h1>
    <p className="about-hero-subtitle">
      Using Artificial Intelligence to ensure safe and sustainable water quality for all.
    </p>
  </section>
);

const WhoWeAreSection = () => (
  <section className="about-section">
    <div className="who-we-are-container">
      <div className="who-we-are-text">
        <h2>Who We Are</h2>
        <p>
          We are a technology-driven initiative focused on improving water safety through artificial intelligence and real-time data analysis. Our platform helps monitor, predict, and prevent water contamination using smart analytics, making complex data understandable and actionable for authorities and the public.
        </p>
      </div>
      <div className="who-we-are-illustration">
        <Cpu size={128} strokeWidth={1.5} />
      </div>
    </div>
  </section>
);

const MissionVisionSection = () => (
  <section className="about-section" style={{backgroundColor: '#fff'}}>
    <div className="mission-vision-container">
      <div className="mission-card">
        <Target className="icon" size={48} strokeWidth={1.5} />
        <h3>Our Mission</h3>
        <p>To provide accurate, real-time water quality monitoring and AI-based predictions that help ensure safe water for communities.</p>
      </div>
      <div className="mission-card">
        <Globe className="icon" size={48} strokeWidth={1.5} />
        <h3>Our Vision</h3>
        <p>To build intelligent water management systems that support sustainability and early contamination detection globally.</p>
      </div>
    </div>
  </section>
);

const features = [
    { icon: <Droplets />, text: 'Real-time parameter monitoring' },
    { icon: <BrainCircuit />, text: 'AI-based quality prediction' },
    { icon: <LayoutGrid />, text: 'Visual dashboards & reports' },
    { icon: <Siren />, text: 'Early alerts for unsafe water' },
];

const FeaturesSection = () => (
    <section className="about-section">
        <h2 className="section-title">What Our Platform Does</h2>
        <div className="features-grid">
            {features.map((feature, index) => (
                <div key={index} className="feature-item">
                    <div className="icon">{React.cloneElement(feature.icon, { size: 40, strokeWidth: 1.5 })}</div>
                    <h4>{feature.text}</h4>
                </div>
            ))}
        </div>
    </section>
);

const whyAIPoints = [
    'Detects hidden patterns invisible to human analysis.',
    'Predicts future risks, enabling proactive measures.',
    'Reduces manual effort and operational costs.',
    'Improves the speed and accuracy of decision-making.',
];

const WhyAISection = () => (
    <section className="about-section" style={{backgroundColor: '#fff'}}>
        <h2 className="section-title">Why AI for Water Quality?</h2>
        <ul className="why-ai-list">
            {whyAIPoints.map((point, index) => <li key={index}>{point}</li>)}
        </ul>
    </section>
);

const AcademicSection = () => (
    <section className="about-section academic-section">
        <p className="academic-text">
            This platform is developed as an academic project to demonstrate the application of artificial intelligence in environmental monitoring and public health safety.
        </p>
    </section>
);


export default AboutPage;
