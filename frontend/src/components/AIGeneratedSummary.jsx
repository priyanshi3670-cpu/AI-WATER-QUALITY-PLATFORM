import React from 'react';
import styles from './AIGeneratedSummary.module.css';

const AIGeneratedSummary = ({ summary }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>AI-Generated Summary</h3>
      <p className={styles.summary}>{summary}</p>
    </div>
  );
};

export default AIGeneratedSummary;
