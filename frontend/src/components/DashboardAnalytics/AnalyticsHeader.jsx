import React from 'react';
import styles from './AnalyticsHeader.module.css';

const AnalyticsHeader = () => {
  return (
    <div className={styles.headerContainer}>
      <h1 className={styles.title}>Water Quality Analytics Dashboard</h1>
      <p className={styles.subtitle}>
        Comprehensive analysis based on historical trends and aggregated data
      </p>
    </div>
  );
};

export default AnalyticsHeader;
