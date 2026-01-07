import React from 'react';
import styles from './PrototypeDisclaimer.module.css';

const PrototypeDisclaimer = () => {
  return (
    <section className={styles.disclaimerSection}>
      <div className={styles.container}>
        <div className={styles.disclaimerBox}>
          <i className={`bx bx-info-circle ${styles.icon}`}></i>
          <p className={styles.disclaimerText}>
            This project is a prototype developed for hackathon demonstration using simulated IoT data. The system architecture is designed to support real hardware deployment and integration.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PrototypeDisclaimer;
