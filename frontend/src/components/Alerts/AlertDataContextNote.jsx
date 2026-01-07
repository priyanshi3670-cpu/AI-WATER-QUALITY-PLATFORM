import React from 'react';
import styles from './AlertDataContextNote.module.css';

const AlertDataContextNote = () => {
  return (
    <section className={styles.noteSection}>
      <div className={styles.container}>
        <i className={`bx bx-info-circle ${styles.icon}`}></i>
        <p className={styles.noteText}>
          Alerts are generated using real-time readings and AI-based anomaly detection. This prototype uses simulated IoT sensor data.
        </p>
      </div>
    </section>
  );
};

export default AlertDataContextNote;
