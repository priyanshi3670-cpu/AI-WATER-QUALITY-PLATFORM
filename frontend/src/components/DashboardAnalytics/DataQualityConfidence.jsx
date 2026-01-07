import React from 'react';
import styles from './DataQualityConfidence.module.css';

const DataQualityConfidence = () => {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Data Quality & Confidence Score</h3>
      <div className={styles.content}>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Data Completeness</span>
          <div className={styles.progressBar}>
            <div className={styles.progress} style={{ width: '97%' }}></div>
          </div>
          <span className={styles.metricValue}>97%</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Sensor Reliability</span>
          <div className={styles.progressBar}>
            <div className={styles.progress} style={{ width: '92%' }}></div>
          </div>
          <span className={styles.metricValue}>92%</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.metricLabel}>Analytics Confidence</span>
          <div className={styles.progressBar}>
            <div className={styles.progress} style={{ width: '95%' }}></div>
          </div>
          <span className={styles.metricValue}>95%</span>
        </div>
      </div>
      <p className={styles.footerText}>
        Scores are calculated based on sensor uptime, data integrity checks, and model performance over the last 90 days.
      </p>
    </div>
  );
};

export default DataQualityConfidence;
