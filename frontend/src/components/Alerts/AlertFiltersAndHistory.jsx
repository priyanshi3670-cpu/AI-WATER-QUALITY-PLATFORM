import React from 'react';
import styles from './AlertFiltersAndHistory.module.css';

const AlertFiltersAndHistory = () => {
  return (
    <section className={styles.controlsSection}>
      <div className={styles.container}>
        <div className={styles.filters}>
          <select className={styles.filterSelect}>
            <option value="">Filter by Severity</option>
            <option value="Critical">Critical</option>
            <option value="Warning">Warning</option>
            <option value="Info">Info</option>
          </select>
          <select className={styles.filterSelect}>
            <option value="">Filter by Area</option>
            <option value="Kashmiri Gate">Kashmiri Gate</option>
            <option value="Ashram">Ashram</option>
            <option value="Lajpat Nagar">Lajpat Nagar</option>
            <option value="Delhi Haat">Delhi Haat</option>
          </select>
          <select className={styles.filterSelect}>
            <option value="">Filter by Status</option>
            <option value="New">New</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
        <button className={styles.historyButton}>
          <i className='bx bx-history'></i> View Alert History
        </button>
      </div>
    </section>
  );
};

export default AlertFiltersAndHistory;
