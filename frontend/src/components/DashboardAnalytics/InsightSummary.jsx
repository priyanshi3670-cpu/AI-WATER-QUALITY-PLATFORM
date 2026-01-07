import React from 'react';
import styles from './InsightSummary.module.css';

const InsightSummary = () => {
  return (
    <div className={styles.summaryContainer}>
      <h3 className={styles.title}>Analyst's Summary</h3>
      <div className={styles.insights}>
        <div className={styles.insightItem}>
          <i className={`bx bx-line-chart ${styles.icon}`}></i>
          <p>Most areas show stable pH levels, but there is a consistent upward trend in TDS, particularly in the Ashram and Kashmiri Gate areas.</p>
        </div>
        <div className={styles.insightItem}>
          <i className={`bx bx-water ${styles.icon}`}></i>
          <p>Turbidity spikes correlate strongly with high TDS readings, suggesting a common root cause related to runoff or discharge events.</p>
        </div>
        <div className={styles.insightItem}>
          <i className={`bx bx-shield-quarter ${styles.icon}`}></i>
          <p>Overall quality consistency remains high (avg. 91%), but the 'High Risk' classification for Kashmiri Gate warrants a targeted investigation.</p>
        </div>
      </div>
    </div>
  );
};

export default InsightSummary;
