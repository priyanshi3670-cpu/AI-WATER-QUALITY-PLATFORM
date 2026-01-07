import React from 'react';
import styles from './OurSolution.module.css';

const OurSolution = () => {
  return (
    <section className={styles.solutionSection}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <i className={`bx bx-bulb ${styles.icon}`}></i>
            <h2 className={styles.title}>Our Solution</h2>
          </div>
          <p className={styles.description}>
            We provide an end-to-end system that combines modern technology to deliver instant, reliable, and transparent water quality analysis.
          </p>
          <div className={styles.pillars}>
            <div className={styles.pillar}>
              <i className={`bx bx-wifi-2 ${styles.pillarIcon}`}></i>
              <h3 className={styles.pillarTitle}>IoT Monitoring</h3>
              <p>Deployable sensors continuously collect critical water data—pH, turbidity, temperature, and more—around the clock.</p>
            </div>
            <div className={styles.pillar}>
              <i className={`bx bx-brain ${styles.pillarIcon}`}></i>
              <h3 className={styles.pillarTitle}>AI-Powered Analysis</h3>
              <p>Gemini AI processes the data, identifying trends, anomalies, and classifying water quality with explainable insights.</p>
            </div>
            <div className={styles.pillar}>
              <i className={`bx bx-line-chart ${styles.pillarIcon}`}></i>
              <h3 className={styles.pillarTitle}>Real-Time Dashboards</h3>
              <p>An intuitive dashboard visualizes real-time and historical data, making it accessible to everyone.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurSolution;
