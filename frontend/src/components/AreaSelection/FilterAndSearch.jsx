import React from 'react';
import styles from './FilterAndSearch.module.css';

const FilterAndSearch = () => {
  return (
    <section className={styles.controlsSection}>
      <div className={styles.container}>
        <div className={styles.searchWrapper}>
          <i className={`bx bx-search ${styles.searchIcon}`}></i>
          <input type="text" placeholder="Search by area name..." className={styles.searchInput} />
        </div>
        <div className={styles.filterWrapper}>
          <select className={styles.quickSelect}>
            <option value="">Quick Select Area</option>
            <option value="Lajpat Nagar">Lajpat Nagar</option>
            <option value="Ashram">Ashram</option>
            <option value="Kashmiri Gate">Kashmiri Gate</option>
            <option value="South Extension">South Extension</option>
            <option value="Delhi Haat">Delhi Haat</option>
          </select>
          <div className={styles.filterButtons}>
            <button className={`${styles.filterButton} ${styles.active}`}>All</button>
            <button className={styles.filterButton}>Safe</button>
            <button className={styles.filterButton}>Moderate</button>
            <button className={styles.filterButton}>Unsafe</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FilterAndSearch;
