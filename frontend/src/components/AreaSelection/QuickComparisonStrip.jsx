import React from 'react';
import styles from './QuickComparisonStrip.module.css';

const DUMMY_AREAS = [
  { name: 'Lajpat Nagar', status: 'Safe' },
  { name: 'Ashram', status: 'Moderate' },
  { name: 'Kashmiri Gate', status: 'Unsafe' },
  { name: 'South Extension', status: 'Safe' },
  { name: 'Delhi Haat', status: 'Moderate' },
];

const getStatusClass = (status) => {
  if (status === 'Safe') return styles.safe;
  if (status === 'Moderate') return styles.moderate;
  if (status === 'Unsafe') return styles.unsafe;
  return '';
};

const QuickComparisonStrip = () => {
  return (
    <section className={styles.comparisonSection}>
      <div className={styles.container}>
        <h3 className={styles.title}>Quick Comparison</h3>
        <div className={styles.strip}>
          {DUMMY_AREAS.map((area) => (
            <div className={styles.chip} key={area.name}>
              <span className={styles.areaName}>{area.name}</span>
              <span className={`${styles.statusDot} ${getStatusClass(area.status)}`}></span>
              <span className={styles.statusText}>{area.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickComparisonStrip;
