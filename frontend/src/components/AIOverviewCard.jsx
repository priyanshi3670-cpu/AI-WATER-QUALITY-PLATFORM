import React from 'react';
import styles from './AIOverviewCard.module.css';

const AIOverviewCard = ({ area, status, confidence, verdict }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Good':
        return styles.good;
      case 'Moderate':
        return styles.moderate;
      case 'Poor':
        return styles.poor;
      default:
        return styles.unknown;
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.area}>{area}</h2>
        <div className={`${styles.statusBadge} ${getStatusColor(status)}`}>
          {status}
        </div>
      </div>
      <div className={styles.confidence}>
        <div className={styles.confidenceLabel}>AI Confidence</div>
        <div className={styles.confidenceBar}>
          <div
            className={styles.confidenceFill}
            style={{ width: `${confidence}%` }}
          ></div>
        </div>
        <div className={styles.confidenceValue}>{confidence}%</div>
      </div>
      <div className={styles.verdict}>
        <p>{verdict}</p>
      </div>
    </div>
  );
};

export default AIOverviewCard;
