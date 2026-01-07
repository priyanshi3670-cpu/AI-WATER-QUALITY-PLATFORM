import React from 'react';
import styles from './DesignPrinciples.module.css';

const PRINCIPLES = [
  { icon: 'bx-target-lock', title: 'Accuracy Over Assumptions', description: 'Our system relies on verifiable data, not guesswork, to ensure every insight is grounded in reality.' },
  { icon: 'bx-show', title: 'Transparency in Data & AI', description: 'We believe in explainable AI, providing clear reasons for every conclusion the system makes.' },
  { icon: 'bx-user', title: 'User-First Design', description: 'Interfaces are designed for clarity and ease of use for both citizens and authorities.' },
  { icon: 'bx-layer', title: 'Scalability for Real-World Use', description: 'Built on a modular architecture that can scale from a local to a national level.' },
  { icon: 'bx-shield-quarter', title: 'Ethical Use of AI', description: 'Our AI is a tool for assistance and decision support, not a replacement for human judgment.' },
];

const DesignPrinciples = () => {
  return (
    <section className={styles.principlesSection}>
      <div className={styles.container}>
        <h2 className={styles.title}><i className='bx bx-pen'></i> Design Principles</h2>
        <div className={styles.grid}>
          {PRINCIPLES.map((principle, index) => (
            <div className={styles.card} key={index}>
              <i className={`bx ${principle.icon} ${styles.cardIcon}`}></i>
              <h3 className={styles.cardTitle}>{principle.title}</h3>
              <p className={styles.cardDescription}>{principle.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignPrinciples;
