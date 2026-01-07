import React from 'react';
import styles from './HowItWorks.module.css';

const HowItWorks = () => {
  const steps = [
    {
      icon: 'bx bx-chip',
      title: 'IoT Sensors Collect Data',
      description: 'Smart sensors deployed in water bodies continuously gather real-time data on key quality parameters.',
    },
    {
      icon: 'bx bx-cloud-upload',
      title: 'Data Sent to Cloud',
      description: 'The collected data is securely transmitted to our cloud platform for processing and storage.',
    },
    {
      icon: 'bx bx-analyse',
      title: 'AI Analyzes Readings',
      description: 'Our AI model, powered by Gemini, analyzes the data to identify patterns, anomalies, and potential risks.',
    },
    {
      icon: 'bx bx-check-shield',
      title: 'Water Quality Classified',
      description: 'The AI classifies the water quality into categories like "Safe," "Moderate," or "Unsafe" based on the analysis.',
    },
    {
      icon: 'bx bx-desktop',
      title: 'Insights on Dashboard',
      description: 'Clear, actionable insights and visualizations are presented on the user-friendly dashboard.',
    },
  ];

  return (
    <section className={styles.howItWorksSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>How It Works</h2>
          <p className={styles.subtitle}>A simple yet powerful process from data collection to actionable insights.</p>
        </div>
        <div className={styles.stepsContainer}>
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className={styles.stepCard}>
                <div className={styles.iconWrapper}>
                  <i className={`${step.icon} ${styles.stepIcon}`}></i>
                  <span className={styles.stepNumber}>{index + 1}</span>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className={styles.arrow}>
                  <i className='bx bx-right-arrow-alt'></i>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
