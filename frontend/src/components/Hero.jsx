import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroOverlay}></div>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Water Quality Monitoring System</h1>
        <p className={styles.heroSubtitle}>Safeguarding Water with IoT and AI</p>
        <p className={styles.heroDescription}>
          Our platform provides real-time, AI-driven insights into water quality, ensuring safety and enabling proactive resource management for a healthier future.
        </p>
        <div className={styles.ctaContainer}>
          <NavLink to="/area-selection" className={`${styles.ctaButton} ${styles.primaryCta}`}>
            Check Water Quality
          </NavLink>
          <NavLink to="/ai-insights" className={`${styles.ctaButton} ${styles.secondaryCta}`}>
            View AI Insights
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default Hero;
