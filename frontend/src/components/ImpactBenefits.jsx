import React from 'react';
import styles from './ImpactBenefits.module.css';

const ImpactBenefits = () => {
  const benefits = [
    {
      icon: 'bx bx-plus-medical',
      title: 'Improved Public Health',
      description: 'Proactively identify and mitigate contamination risks, directly safeguarding community health.',
    },
    {
      icon: 'bx bx-fast-forward',
      title: 'Faster Contamination Response',
      description: 'Real-time alerts enable authorities to respond instantly to water quality incidents.',
    },
    {
      icon: 'bx bx-data',
      title: 'Data-Driven Decisions',
      description: 'Utilize historical and real-time data for better long-term water resource management.',
    },
    {
      icon: 'bx bx-buildings',
      title: 'Smart City Integration',
      description: 'Our scalable solution seamlessly integrates into broader smart city ecosystems.',
    },
  ];

  return (
    <section className={styles.impactSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Impact & Benefits</h2>
        </div>
        <div className={styles.benefitsGrid}>
          {benefits.map((benefit, index) => (
            <div className={styles.benefitCard} key={index}>
              <div className={styles.iconWrapper}>
                <i className={`${benefit.icon} ${styles.benefitIcon}`}></i>
              </div>
              <h3 className={styles.benefitTitle}>{benefit.title}</h3>
              <p className={styles.benefitDescription}>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactBenefits;
