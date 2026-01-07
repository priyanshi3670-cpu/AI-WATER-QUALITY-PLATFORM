import React from 'react';
import styles from './ScalabilityAndIntegration.module.css';

const ScalabilityAndIntegration = () => {
  return (
    <section className={styles.scalabilitySection}>
      <div className={styles.container}>
        <h2 className={styles.title}><i className='bx bx-git-branch'></i> Scalability & Future Integration</h2>
        <div className={styles.content}>
          <div className={styles.card}>
            <h3>Modular Architecture</h3>
            <p>The system is built with a microservices-inspired approach, allowing for independent scaling of data ingestion, analysis, and presentation layers.</p>
          </div>
          <div className={styles.card}>
            <h3>Government Dashboard API</h3>
            <p>Ready-to-use APIs allow for seamless integration with existing government portals and smart city dashboards.</p>
          </div>
          <div className={styles.card}>
            <h3>Multi-City Expansion</h3>
            <p>Designed from the ground up to support geo-partitioning, enabling easy expansion to monitor multiple cities or regions.</p>
          </div>
          <div className={styles.card}>
            <h3>Hardware Agnostic</h3>
            <p>The data ingestion module is compatible with a wide range of IoT devices and protocols, ensuring flexibility in hardware choices.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScalabilityAndIntegration;
