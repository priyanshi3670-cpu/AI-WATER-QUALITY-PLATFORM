import React from 'react';
import styles from './SocialAndEnvironmentalImpact.module.css';

const SocialAndEnvironmentalImpact = () => {
  return (
    <section className={styles.impactSection}>
      <div className={styles.container}>
        <h2 className={styles.title}><i className='bx bx-world'></i> Social & Environmental Impact</h2>
        <div className={styles.content}>
          <div className={styles.impactItem}>
            <i className={`bx bx-first-aid ${styles.impactIcon}`}></i>
            <h4>Public Health Protection</h4>
            <p>Directly contributes to community well-being by providing early warnings for potential waterborne health risks.</p>
          </div>
          <div className={styles.impactItem}>
            <i className={`bx bx-shield-alt ${styles.impactIcon}`}></i>
            <h4>Early Risk Identification</h4>
            <p>Empowers authorities to mitigate contamination events before they escalate, protecting ecosystems and citizens.</p>
          </div>
          <div className={styles.impactItem}>
            <i className={`bx bxs-city ${styles.impactIcon}`}></i>
            <h4>Smart City Support</h4>
            <p>Provides a foundational data layer for smarter, more responsive urban water management systems.</p>
          </div>
          <div className={styles.impactItem}>
            <i className={`bx bx-leaf ${styles.impactIcon}`}></i>
            <h4>Water Sustainability</h4>
            <p>Promotes long-term water sustainability by enabling data-driven conservation and quality control policies.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialAndEnvironmentalImpact;
