import React from 'react';
import styles from './ActiveAlerts.module.css';

const DUMMY_ALERTS = [
  { severity: 'Critical', area: 'Kashmiri Gate', parameter: 'High Turbidity Detected', time: '2026-01-04T10:30:00Z', explanation: 'Turbidity levels have spiked to 5.2 NTU, significantly exceeding safety thresholds.', status: 'New' },
  { severity: 'Warning', area: 'Ashram', parameter: 'Elevated TDS Levels', time: '2026-01-04T09:15:00Z', explanation: 'Total Dissolved Solids are at 350ppm, approaching the upper limit.', status: 'Ongoing' },
  { severity: 'Info', area: 'Lajpat Nagar', parameter: 'Slight pH Fluctuation', time: '2026-01-03T22:00:00Z', explanation: 'pH dropped to 6.8 briefly but has since returned to normal levels.', status: 'Resolved' },
  { severity: 'Warning', area: 'Delhi Haat', parameter: 'Chlorine Levels Low', time: '2026-01-04T11:00:00Z', explanation: 'Chlorine concentration has fallen below the minimum recommended level for disinfection.', status: 'New' },
];

const getSeverityClass = (severity) => {
  if (severity === 'Critical') return styles.critical;
  if (severity === 'Warning') return styles.warning;
  return styles.info;
};

const getStatusClass = (status) => {
    if (status === 'New') return styles.new;
    if (status === 'Ongoing') return styles.ongoing;
    return styles.resolved;
  };

const ActiveAlerts = () => {
  return (
    <section className={styles.alertsSection}>
      <div className={styles.grid}>
        {DUMMY_ALERTS.map((alert, index) => (
          <div key={index} className={`${styles.alertCard} ${getSeverityClass(alert.severity)}`}>
            <div className={styles.cardHeader}>
              <span className={`${styles.severityBadge} ${getSeverityClass(alert.severity)}`}>
                <i className='bx bxs-error-alt'></i> {alert.severity}
              </span>
              <span className={`${styles.statusBadge} ${getStatusClass(alert.status)}`}>
                {alert.status}
              </span>
            </div>
            
            <h2 className={styles.parameter}>{alert.parameter}</h2>
            <p className={styles.area}><i className='bx bx-map-pin'></i> {alert.area}</p>

            <p className={styles.explanation}>
              <i className='bx bxs-quote-alt-left'></i>
              {alert.explanation}
            </p>

            <div className={styles.cardFooter}>
              <span className={styles.timestamp}>
                <i className='bx bx-time-five'></i> {new Date(alert.time).toLocaleString()}
              </span>
              <button className={styles.detailsButton}>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActiveAlerts;
