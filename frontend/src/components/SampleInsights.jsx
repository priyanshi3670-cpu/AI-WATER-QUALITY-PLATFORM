import React from 'react';
import styles from './SampleInsights.module.css';

const SampleInsights = () => {
  return (
    <section className={styles.insightsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Visualizing the Future of Water Safety</h2>
          <p className={styles.subtitle}>Get a glimpse of how our dashboard translates complex data into clear, actionable insights.</p>
        </div>
        <div className={styles.insightsGrid}>
          {/* Card 1: Water Quality Status */}
          <div className={`${styles.insightCard} ${styles.statusCard}`}>
            <h3 className={styles.cardTitle}>Water Quality Status: Downtown</h3>
            <div className={styles.statusDisplay}>
              <i className={`bx bxs-check-shield ${styles.statusIcon} ${styles.safe}`}></i>
              <span className={`${styles.statusText} ${styles.safeText}`}>SAFE</span>
            </div>
            <p className={styles.cardDescription}>Overall water quality is excellent. All parameters are well within safe limits.</p>
          </div>

          {/* Card 2: AI Summary */}
          <div className={`${styles.insightCard} ${styles.aiSummaryCard}`}>
            <h3 className={styles.cardTitle}>AI-Generated Summary</h3>
            <div className={styles.aiContent}>
              <i className={`bx bxs-quote-alt-left ${styles.quoteIcon}`}></i>
              <p className={styles.aiText}>
                "A minor increase in turbidity was detected at 3:00 PM, but it remained within the safe threshold. pH and chlorine levels are stable. No immediate concerns."
              </p>
              <span className={styles.poweredBy}>Powered by Gemini</span>
            </div>
          </div>

          {/* Card 3: Chart Mockup */}
          <div className={`${styles.insightCard} ${styles.chartCard}`}>
            <h3 className={styles.cardTitle}>Turbidity Levels (NTU) - Last 24h</h3>
            <div className={styles.chartMockup}>
              {/* This is a simplified div-based chart */}
              <div className={styles.bar} style={{ height: '30%' }}></div>
              <div className={styles.bar} style={{ height: '40%' }}></div>
              <div className={styles.bar} style={{ height: '35%' }}></div>
              <div className={styles.bar} style={{ height: '55%' }} id={styles.anomaly}></div>
              <div className={styles.bar} style={{ height: '45%' }}></div>
              <div className={styles.bar} style={{ height: '38%' }}></div>
            </div>
            <div className={styles.chartLegend}>
              <span>Normal Fluctuation</span>
              <span className={styles.anomalyLabel}>AI-Detected Anomaly</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SampleInsights;
