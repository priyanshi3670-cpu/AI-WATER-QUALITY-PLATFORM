import React from 'react';
import styles from './KeyFeatures.module.css';

const KeyFeatures = () => {
  const features = [
    {
      icon: 'bx bx-tachometer',
      title: 'Real-Time Monitoring',
      description: 'Access live data streams from IoT sensors for immediate awareness of water quality.',
    },
    {
      icon: 'bx bx-brain',
      title: 'AI-Based Analysis',
      description: 'Leverage the power of Gemini AI to get predictive insights and anomaly detection.',
    },
    {
      icon: 'bx bx-map-pin',
      title: 'Area-Wise Insights',
      description: 'Compare and analyze water quality across different zones and locations.',
    },
    {
      icon: 'bx bx-bar-chart-alt-2',
      title: 'Interactive Dashboards',
      description: 'Visualize complex data through intuitive charts and graphs for easy understanding.',
    },
    {
      icon: 'bx bx-conversation',
      title: 'Explainable AI',
      description: 'Our AI provides clear, human-readable explanations for its water quality assessments.',
    },
    {
      icon: 'bx bx-expand-alt',
      title: 'Scalable Architecture',
      description: 'The system is built to scale from a single point to a city-wide sensor network.',
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Key Features</h2>
          <p className={styles.subtitle}>Everything you need for intelligent water quality management.</p>
        </div>
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div className={styles.featureCard} key={index}>
              <i className={`${feature.icon} ${styles.featureIcon}`}></i>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
