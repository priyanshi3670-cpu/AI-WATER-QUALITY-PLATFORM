import React from 'react';
import styles from './AlertTimeline.module.css';

const TIMELINE_EVENTS = [
  { status: 'Detected', time: '10:30 AM', description: 'Initial alert triggered by AI for high turbidity.', icon: 'bx-search-alt' },
  { status: 'Peak', time: '10:45 AM', description: 'Turbidity reached a peak of 5.2 NTU.', icon: 'bx-error-alt' },
  { status: 'Status', time: '11:00 AM', description: 'Alert status changed to Ongoing.', icon: 'bx-time-five' },
  { status: 'Current', time: 'Now', description: 'Levels are slowly decreasing but remain critical.', icon: 'bx-loader-circle' },
];

const AlertTimeline = () => {
  return (
    <section className={styles.timelineSection}>
      <h2 className={styles.title}>Alert Progression for "High Turbidity Detected"</h2>
      <div className={styles.timeline}>
        {TIMELINE_EVENTS.map((event, index) => (
          <div className={styles.timelineItem} key={index}>
            <div className={styles.timelineConnector}>
              <div className={styles.timelineIcon}>
                <i className={`bx ${event.icon}`}></i>
              </div>
            </div>
            <div className={styles.timelineContent}>
              <h3 className={styles.eventStatus}>{event.status}</h3>
              <p className={styles.eventDescription}>{event.description}</p>
              <span className={styles.eventTime}>{event.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AlertTimeline;
