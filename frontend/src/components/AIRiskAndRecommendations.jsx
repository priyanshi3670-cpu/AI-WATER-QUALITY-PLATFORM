import React from 'react';
import styles from './AIRiskAndRecommendations.module.css';

const AIRiskAndRecommendations = ({ riskLevel, recommendations }) => {
  const getRiskLevel = (level) => {
    switch (level) {
      case 'High':
        return { level: 'High', style: styles.high };
      case 'Medium':
        return { level: 'Medium', style: styles.medium };
      case 'Low':
        return { level: 'Low', style: styles.low };
      default:
        return { level: 'Unknown', style: styles.unknown };
    }
  };

  const riskInfo = getRiskLevel(riskLevel);

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>AI Risk & Recommendations</h3>
      <div className={styles.grid}>
        <div className={styles.riskCard}>
          <h4 className={styles.subtitle}>Risk Level</h4>
          <div className={`${styles.riskLevel} ${riskInfo.style}`}>
            {riskInfo.level}
          </div>
        </div>
        <div className={styles.recommendationsCard}>
          <h4 className={styles.subtitle}>Recommendations</h4>
          <ul className={styles.list}>
            {recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AIRiskAndRecommendations;
