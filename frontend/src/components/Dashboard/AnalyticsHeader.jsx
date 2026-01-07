import React from 'react';
import styles from './AnalyticsHeader.module.css';

const AnalyticsHeader = () => (
  <div className={styles.analyticsHeader}>
    <h1 className={styles.title}>Water Quality Analytics Dashboard</h1>
    <p className={styles.subtitle}>
      Comprehensive analysis based on historical trends and aggregated data
    </p>
  </div>
);

export default AnalyticsHeader;
