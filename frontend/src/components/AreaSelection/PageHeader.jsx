import React from 'react';
import styles from './PageHeader.module.css';

const PageHeader = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Select Area for Water Quality Analysis</h1>
      <p className={styles.subtitle}>
        View location-specific water quality insights powered by IoT and AI
      </p>
      <p className={styles.helperText}>
        Water quality can vary across different areas due to supply lines and infrastructure.
      </p>
    </header>
  );
};

export default PageHeader;
