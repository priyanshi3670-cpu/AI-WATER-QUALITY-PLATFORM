import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './FinalCTA.module.css';

const FinalCTA = () => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <h2 className={styles.ctaTitle}>Take a step towards safer water.</h2>
        <NavLink
          to="/area-selection"
          className={styles.ctaButton}
        >
          Explore Water Quality
        </NavLink>
      </div>
    </section>
  );
};

export default FinalCTA;
