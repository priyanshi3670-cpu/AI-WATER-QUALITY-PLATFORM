import React from 'react';
import styles from './AlertsOverviewHeader.module.css';

const AlertsOverviewHeader = () => {
  return (
    <header className={styles.header}>
      <div className={styles.titleContainer}>
        <i className={`bx bxs-hot ${styles.headerIcon}`}></i>
        <h1 className={styles.title}>Water Quality Alerts & Notifications</h1>
      </div>
      <p className={styles.subtitle}>
        Timely warnings and risk updates based on real-time readings and AI analysis
      </p>
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.normal}`}></span> Normal
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.warning}`}></span> Warning
        </div>
        <div className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.critical}`}></span> Critical
        </div>
      </div>
    </header>
  );
};

export default AlertsOverviewHeader;
