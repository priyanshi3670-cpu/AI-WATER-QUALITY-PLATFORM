import React from 'react';
import styles from './Alerts.module.css';

import AlertsOverviewHeader from '../components/Alerts/AlertsOverviewHeader';
import ActiveAlerts from '../components/Alerts/ActiveAlerts';
import AlertTimeline from '../components/Alerts/AlertTimeline';
import AIRiskAssessment from '../components/Alerts/AIRiskAssessment';
import RecommendedActions from '../components/Alerts/RecommendedActions';
import AlertFiltersAndHistory from '../components/Alerts/AlertFiltersAndHistory';
import AlertDataContextNote from '../components/Alerts/AlertDataContextNote';

const Alerts = () => {
  // For this prototype, we can assume we are focusing on one major alert
  // to show the detailed components like Timeline, Risk Assessment, and Actions.
  // A real implementation would involve selecting an alert to view its details.

  return (
    <div className={styles.pageContainer}>
      <AlertsOverviewHeader />
      <AlertFiltersAndHistory />
      
      <main className={styles.mainContent}>
        {/* Container for the primary content */}
        <div className={styles.primaryContent}>
          <ActiveAlerts />
        </div>
        
        {/* A separator or clear distinction for the detailed analysis of a *specific* alert */}
        <div className={styles.detailedAnalysisSection}>
            <div className={styles.analysisGrid}>
                <div className={styles.timelineColumn}>
                    <AlertTimeline />
                </div>
                <div className={styles.assessmentColumn}>
                    <AIRiskAssessment />
                    <RecommendedActions />
                </div>
            </div>
        </div>
      </main>

      <AlertDataContextNote />
    </div>
  );
};

export default Alerts;