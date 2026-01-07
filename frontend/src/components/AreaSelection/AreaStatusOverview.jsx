import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AreaStatusOverview.module.css';

const DUMMY_AREAS = [
  { name: 'Lajpat Nagar', status: 'Safe', pH: 7.2, tds: 150, turbidity: 0.5, lastUpdated: '5 minutes ago' },
  { name: 'Ashram', status: 'Moderate', pH: 7.8, tds: 320, turbidity: 1.2, lastUpdated: '15 minutes ago' },
  { name: 'Kashmiri Gate', status: 'Unsafe', pH: 8.5, tds: 550, turbidity: 3.1, lastUpdated: '2 minutes ago' },
  { name: 'South Extension', status: 'Safe', pH: 7.1, tds: 180, turbidity: 0.4, lastUpdated: '30 minutes ago' },
  { name: 'Delhi Haat', status: 'Moderate', pH: 7.6, tds: 280, turbidity: 1.5, lastUpdated: '1 hour ago' },
];

const getStatusClass = (status) => {
  if (status === 'Safe') return styles.safe;
  if (status === 'Moderate') return styles.moderate;
  if (status === 'Unsafe') return styles.unsafe;
  return '';
};

const AreaStatusOverview = () => {
  const navigate = useNavigate();

  const handleCardClick = (areaName) => {
    navigate('/dashboard');
  };

  return (
    <section className={styles.overviewSection}>
      <div className={styles.grid}>
        {DUMMY_AREAS.map((area) => (
          <div 
            key={area.name} 
            className={`${styles.areaCard} ${getStatusClass(area.status)}`}
            onClick={() => handleCardClick(area.name)}
          >
            <div className={styles.cardHeader}>
              <i className={`bx bx-map-pin ${styles.locationIcon}`}></i>
              <h2 className={styles.areaName}>{area.name}</h2>
            </div>
            
            <div className={styles.statusSection}>
              <span className={styles.statusLabel}>Current Status:</span>
              <span className={`${styles.statusBadge} ${getStatusClass(area.status)}`}>{area.status}</span>
            </div>

            <div className={styles.parameterGrid}>
              <div className={styles.parameter}>
                <span className={styles.paramLabel}>pH</span>
                <span className={styles.paramValue}>{area.pH}</span>
              </div>
              <div className={styles.parameter}>
                <span className={styles.paramLabel}>TDS</span>
                <span className={styles.paramValue}>{area.tds}</span>
              </div>
              <div className={styles.parameter}>
                <span className={styles.paramLabel}>Turbidity</span>
                <span className={styles.paramValue}>{area.turbidity}</span>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <span className={styles.lastUpdated}>
                <i className='bx bx-time-five'></i> Last updated: {area.lastUpdated}
              </span>
              <button className={styles.detailsButton}>
                View Detailed Analysis <i className='bx bx-right-arrow-alt'></i>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AreaStatusOverview;
