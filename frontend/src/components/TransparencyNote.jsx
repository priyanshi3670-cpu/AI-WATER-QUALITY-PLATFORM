import React from 'react';
import styles from './TransparencyNote.module.css';

const TransparencyNote = () => {
  return (
    <div className={styles.note}>
      <p>
        This insight is generated using recent water quality data and AI
        analysis. This prototype uses simulated IoT data.
      </p>
    </div>
  );
};

export default TransparencyNote;
