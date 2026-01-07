import React from 'react';
import styles from './KpiCard.module.css';

const KpiCard = ({ title, value, unit, description }) => (
  <div className={styles.kpiCard}>
    <h3 className={styles.title}>{title}</h3>
    <div className={styles.valueContainer}>
      <span className={styles.value}>{value}</span>
      {unit && <span className={styles.unit}>{unit}</span>}
    </div>
    <p className={styles.description}>{description}</p>
  </div>
);

export default KpiCard;
