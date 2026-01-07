import React from 'react';
import styles from './DataAiEthics.module.css';

const DataAiEthics = () => {
  return (
    <section className={styles.ethicsSection}>
      <div className={styles.container}>
        <div className={styles.iconWrapper}>
          <i className={`bx bx-shield-alt-2 ${styles.sectionIcon}`}></i>
        </div>
        <h2 className={styles.title}>Responsible Data & AI Usage</h2>
        <div className={styles.content}>
          <div className={styles.point}>
            <h3>AI for Assistance, Not Automation</h3>
            <p>Our AI is a tool to support human experts. It provides analysis and recommendations, but final decisions remain in the hands of qualified authorities.</p>
          </div>
          <div className={styles.point}>
            <h3>Explainability First</h3>
            <p>We prioritize human-readable explanations for all AI-driven insights. If the system flags an issue, it also explains *why* in simple terms.</p>
          </div>
          <div className={styles.point}>
            <h3>Privacy by Design</h3>
            <p>The system monitors environmental data from public water sources only. No personal or private data is ever collected or analyzed.</p>
          </div>
          <div className={styles.point}>
            <h3>Contextual Outputs</h3>
            <p>AI-generated alerts and summaries are always presented with contextual data, such as historical trends, to prevent misinterpretation.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataAiEthics;
