import React from 'react';
import styles from './ProjectPhilosophy.module.css';

const ProjectPhilosophy = () => {
  return (
    <section className={styles.philosophySection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <i className={`bx bx-heart ${styles.headerIcon}`}></i>
          <h1 className={styles.title}>Our Philosophy</h1>
        </div>
        <div className={styles.content}>
          <p>
            We believe that access to clean water is a fundamental human right and a cornerstone of public health. This project was born from a social responsibility to safeguard that right.
          </p>
          <p>
            Our core philosophy is centered on proactive prevention rather than reactive cleanup. By harnessing the power of IoT and AI, we aim to build a future where water contamination is identified and addressed before it becomes a crisis, ensuring a safer, healthier environment for everyone.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectPhilosophy;
