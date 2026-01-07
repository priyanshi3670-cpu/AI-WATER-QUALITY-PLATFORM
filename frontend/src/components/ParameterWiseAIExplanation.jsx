import React from 'react';
import styles from './ParameterWiseAIExplanation.module.css';

const ParameterWiseAIExplanation = ({ parameters, latestData }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'Good':
        return <span className={`${styles.statusIcon} ${styles.good}`}>✔</span>;
      case 'Moderate':
        return <span className={`${styles.statusIcon} ${styles.moderate}`}>!</span>;
      case 'Poor':
        return <span className={`${styles.statusIcon} ${styles.poor}`}>✖</span>;
      default:
        return null;
    }
  };

  const getParameterData = (param) => {
    if (!latestData) return { value: 'N/A', status: 'unknown' };
    switch (param) {
      case 'pH':
        return { value: latestData.ph, status: latestData.ph > 6.5 && latestData.ph < 8.5 ? 'Good' : 'Poor' };
      case 'TDS':
        return { value: latestData.tds, status: latestData.tds < 500 ? 'Good' : 'Poor' };
      case 'Turbidity':
        return { value: latestData.turbidity, status: latestData.turbidity < 5 ? 'Good' : 'Poor' };
      default:
        return { value: 'N/A', status: 'unknown' };
    }
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Parameter-wise AI Explanation</h3>
      <div className={styles.grid}>
        {Object.keys(parameters).map((param) => (
          <div key={param} className={styles.paramCard}>
            <div className={styles.paramHeader}>
              <h4 className={styles.paramTitle}>{param}</h4>
              {getStatusIcon(getParameterData(param).status)}
            </div>
            <div className={styles.paramValue}>
              {getParameterData(param).value}
            </div>
            <p className={styles.paramExplanation}>{parameters[param]}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParameterWiseAIExplanation;
