import React from 'react';
import styles from './RecommendedActions.module.css';

const ACTIONS = [
  { text: 'Increase monitoring frequency for Turbidity at Kashmiri Gate.', icon: 'bx-tachometer' },
  { text: 'Dispatch field team to inspect supply pipeline in the affected area.', icon: 'bx-hard-hat' },
  { text: 'Prepare a public advisory draft in case levels do not decrease in the next hour.', icon: 'bx-news' },
  { text: 'Continue observation of nearby sensor nodes for spread.', icon: 'bx-binoculars' },
];

const RecommendedActions = () => {
  return (
    <section className={styles.actionsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}><i className='bx bx-list-check'></i> Recommended Actions</h2>
        <ul className={styles.actionsList}>
          {ACTIONS.map((action, index) => (
            <li key={index} className={styles.actionItem}>
              <i className={`bx ${action.icon} ${styles.actionIcon}`}></i>
              <span>{action.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RecommendedActions;
