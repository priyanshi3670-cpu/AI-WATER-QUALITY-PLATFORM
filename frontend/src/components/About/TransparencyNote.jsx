import React from 'react';
import styles from './TransparencyNote.module.css';

const TransparencyNote = () => {
  return (
    <section className={styles.noteSection}>
      <div className={styles.container}>
        <i className={`bx bx-info-circle ${styles.icon}`}></i>
        <p className={styles.noteText}>
          This platform uses simulated data for demonstration. The system architecture supports real-world deployment.
        </p>
      </div>
    </section>
  );
};

export default TransparencyNote;
