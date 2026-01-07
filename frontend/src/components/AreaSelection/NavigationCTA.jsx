import React from 'react';
import styles from './NavigationCTA.module.css';

const NavigationCTA = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <p className={styles.ctaText}>
          Select an area to explore trends, AI insights, and historical data.
        </p>
        {/* The main navigation is handled by clicking the cards themselves */}
      </div>
    </section>
  );
};

export default NavigationCTA;
