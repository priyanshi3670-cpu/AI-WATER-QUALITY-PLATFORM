import React from 'react';
import styles from './DataContextNote.module.css';

const DataContextNote = () => {
  return (
    <section className={styles.noteSection}>
      <div className={styles.container}>
        <i className={`bx bx-info-circle ${styles.icon}`}></i>
        <p className={styles.noteText}>
          Status shown is based on recent readings and AI analysis. This prototype uses simulated IoT sensor data.
        </p>
      </div>
    </section>
  );
};

export default DataContextNote;
