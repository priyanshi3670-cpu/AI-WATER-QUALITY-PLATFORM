import React from 'react';
import styles from './AIRiskAssessment.module.css';

const AIRiskAssessment = () => {
  const riskLevel = 'High'; // Can be 'Low', 'Medium', 'High'
  const confidence = 85;

  const getRiskClass = (level) => {
    if (level === 'High') return styles.high;
    if (level === 'Medium') return styles.medium;
    return styles.low;
  };

  return (
    <section className={styles.riskSection}>
      <div className={styles.container}>
        <h2 className={styles.title}><i className='bx bx-brain'></i> AI Risk Assessment</h2>
        <div className={styles.assessmentGrid}>
          <div className={styles.riskIndicator}>
            <h3 className={styles.indicatorTitle}>Risk Level</h3>
            <div className={`${styles.indicatorValue} ${getRiskClass(riskLevel)}`}>
              {riskLevel}
            </div>
          </div>
          <div className={styles.riskExplanation}>
            <h3 className={styles.explanationTitle}>AI Explanation</h3>
            <p>
              This alert was triggered due to a sudden, sharp increase in turbidity that deviates by more than 3 standard deviations from the 7-day historical average for this location. Such patterns are often indicative of external contamination events.
            </p>
          </div>
          <div className={styles.confidenceIndicator}>
            <h3 className={styles.indicatorTitle}>Confidence Score</h3>
            <div className={styles.confidenceBarWrapper}>
              <div 
                className={styles.confidenceBar} 
                style={{ width: `${confidence}%` }}
              >
                {confidence}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIRiskAssessment;
