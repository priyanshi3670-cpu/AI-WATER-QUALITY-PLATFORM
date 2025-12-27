import React from 'react';
import Navbar from '../components/Navbar'; // Assuming a global navbar
import { Droplets, Filter, BrainCircuit, ShieldCheck, BellRing, CheckCircle2 } from 'lucide-react';
import './LearnMorePage.css';

// --- Main Page Component ---
const LearnMorePage = () => {
  return (
    <div className="learn-more-page">
      <Navbar />
      <HeroSection />
      <StepsSection />
      <DiagramSection />
      <InfoGridSection />
    </div>
  );
};


// --- Sub-components for each section ---

const HeroSection = () => (
  <section className="learn-hero-section">
    <h1 className="learn-hero-title">How Our AI Water Quality System Works</h1>
    <p className="learn-hero-subtitle">
      A step-by-step explanation of real-time monitoring, AI prediction, and water safety decisions.
    </p>
  </section>
);

const steps = [
    {
      icon: <Droplets size={28} />,
      title: 'Step 1: Data Collection',
      text: 'Sensors collect real-time water parameters such as pH, turbidity, TDS, hardness, and temperature.',
    },
    {
      icon: <Filter size={28} />,
      title: 'Step 2: Data Preprocessing',
      text: 'Raw sensor data is cleaned, normalized, and prepared for AI analysis.',
    },
    {
      icon: <BrainCircuit size={28} />,
      title: 'Step 3: AI Analysis & Prediction',
      text: 'Machine learning models analyze patterns and predict water quality trends.',
      isHighlighted: true,
    },
    {
      icon: <ShieldCheck size={28} />,
      title: 'Step 4: Water Quality Classification',
      text: 'The system classifies water using the Water Quality Index (WQI).',
      indicators: true,
    },
    {
      icon: <BellRing size={28} />,
      title: 'Step 5: Alerts & Insights',
      text: 'Alerts and AI insights help users take preventive actions before water becomes unsafe.',
    },
];

const StepsSection = () => (
  <section className="steps-section">
    <div className="steps-container">
      {steps.map((step, index) => (
        <div key={index} className={`step-card ${step.isHighlighted ? 'ai-step' : ''}`}>
          <div className="step-icon">{step.icon}</div>
          <div className="step-details">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {step.indicators && (
              <div className="wqi-indicators">
                <span className="indicator" style={{ backgroundColor: 'var(--safe-green)' }}>Safe</span>
                <span className="indicator" style={{ backgroundColor: 'var(--warning-yellow)' }}>Moderate</span>
                <span className="indicator" style={{ backgroundColor: 'var(--critical-red)' }}>Unsafe</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const DiagramSection = () => (
    <section className="diagram-section">
        <h2 className="diagram-title">System Architecture Flow</h2>
        <div className="flow-diagram">
            <div className="flow-item">Sensors</div>
            <div className="flow-arrow">→</div>
            <div className="flow-item">Data Processing</div>
            <div className="flow-arrow">→</div>
            <div className="flow-item">AI Model</div>
            <div className="flow-arrow">→</div>
            <div className="flow-item">WQI</div>
            <div className="flow-arrow">→</div>
            <div className="flow-item">Alerts & Dashboard</div>
        </div>
    </section>
);

const aiInfo = {
    title: 'AI Behind the System',
    points: [
        'Uses historical and real-time data streams.',
        'Predicts future water quality trends up to 72 hours in advance.',
        'Improves its accuracy over time with continuous learning.',
        'Reduces the need for manual, time-consuming monitoring.',
    ]
};

const whyMattersInfo = {
    title: 'Why This System Matters',
    points: [
        'Enables early detection of contamination events.',
        'Provides 24/7 real-time monitoring of water sources.',
        'Empowers authorities to make data-driven decisions.',
        'Ensures safer, cleaner water for communities.',
    ]
};

const InfoGridSection = () => (
    <section className="info-grid-section">
        <div className="info-grid-container">
            <div className="info-card">
                <h3>{aiInfo.title}</h3>
                <ul>
                    {aiInfo.points.map((point, index) => <li key={index}>{point}</li>)}
                </ul>
            </div>
            <div className="info-card">
                <h3>{whyMattersInfo.title}</h3>
                <ul>
                    {whyMattersInfo.points.map((point, index) => (
                        <li key={index}><CheckCircle2 size={20} className="icon" /> {point}</li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);


export default LearnMorePage;
