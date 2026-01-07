import React from 'react';
import styles from './SystemReliability.module.css';

const SystemReliability = () => {
  return (
    <section className={styles.reliabilitySection}>
      <div className={styles.container}>
        <h2 className={styles.title}><i className='bx bx-error-circle'></i> System Reliability & Limitations</h2>
        <div className={styles.content}>
          <p>
            Building a trustworthy system means being transparent about its limitations. The accuracy of our insights is directly dependent on several key factors:
          </p>
          <ul>
            <li><strong>Sensor Quality:</strong> The precision of our analysis hinges on the quality and calibration of the deployed IoT sensors.</li>
            <li><strong>Environmental Factors:</strong> External events, such as heavy rainfall, can temporarily affect readings and may be flagged as anomalies.</li>
            <li><strong>Prototype Scope:</strong> As a prototype, the current model is trained on simulated data, and its performance may vary with real-world complexities.</li>
            <li><strong>Regular Calibration:</strong> For real-world deployment, sensors require regular maintenance and calibration to ensure data integrity.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SystemReliability;
