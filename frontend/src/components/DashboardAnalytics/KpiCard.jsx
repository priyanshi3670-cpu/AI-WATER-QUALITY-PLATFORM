import React from 'react';
import styles from './KpiCard.module.css';

const KpiCard = ({ title, value, description, trend, unit }) => {
  const trendIcon = trend === 'up' ? '↑' : '↓';
  const trendClass = trend === 'up' ? styles.up : styles.down;

  return (
    <div className={styles.kpiCard}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.valueContainer}>
        <span className={styles.value}>{value}</span>
        {unit && <span className={styles.unit}>{unit}</span>}
        {trend && <span className={`${styles.trend} ${trendClass}`}>{trendIcon}</span>}
      </div>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

export default KpiCard;
