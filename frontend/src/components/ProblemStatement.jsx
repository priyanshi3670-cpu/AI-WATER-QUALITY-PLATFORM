import React from 'react';
import styles from './ProblemStatement.module.css';

const ProblemStatement = () => {
  return (
    <section className={styles.problemSection}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <i className={`bx bx-error-alt ${styles.icon}`}></i>
            <h2 className={styles.title}>The Problem</h2>
          </div>
          <ul className={styles.problemList}>
            <li>
              <i className={`bx bx-water ${styles.bulletIcon}`}></i>
              <span>Urban water sources are increasingly exposed to contamination risks from pollution and infrastructure failures.</span>
            </li>
            <li>
              <i className={`bx bx-time-five ${styles.bulletIcon}`}></i>
              <span>Traditional water testing methods are often manual, infrequent, and lead to significant delays in detection.</span>
            </li>
            <li>
              <i className={`bx bx-show-alt ${styles.bulletIcon}`}></i>
              <span>Citizens and authorities lack real-time visibility into the quality of water at specific locations.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;
