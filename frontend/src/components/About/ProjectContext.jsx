import React from 'react';
import styles from './ProjectContext.module.css';

const ProjectContext = () => {
  return (
    <section className={styles.contextSection}>
      <div className={styles.container}>
        <h2 className={styles.title}><i className='bx bx-trophy'></i> Project Context</h2>
        <p className={styles.contextText}>
          This system is developed as a hackathon prototype to demonstrate how modern IoT and AI technologies can significantly enhance water quality awareness and improve data-driven decision-making for civic authorities.
        </p>
      </div>
    </section>
  );
};

export default ProjectContext;
