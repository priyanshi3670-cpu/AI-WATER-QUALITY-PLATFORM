import React from 'react';
import styles from './Dashboard.module.css';

import AnalyticsHeader from '../components/DashboardAnalytics/AnalyticsHeader';
import AggregatedMetrics from '../components/DashboardAnalytics/AggregatedMetrics';
import TrendAnalysisCharts from '../components/DashboardAnalytics/TrendAnalysisCharts';
import ParameterCorrelation from '../components/DashboardAnalytics/ParameterCorrelation';
import ComparativeAnalysisTable from '../components/DashboardAnalytics/ComparativeAnalysisTable';
import QualityDistribution from '../components/DashboardAnalytics/QualityDistribution';
import DataQualityConfidence from '../components/DashboardAnalytics/DataQualityConfidence';
import InsightSummary from '../components/DashboardAnalytics/InsightSummary';

const Dashboard = () => {
  return (
    <div className={styles.dashboardContainer}>
      <AnalyticsHeader />
      <AggregatedMetrics />
      <TrendAnalysisCharts />
      <div className={styles.grid_col_2}>
        <ParameterCorrelation />
        <QualityDistribution />
      </div>
      <ComparativeAnalysisTable />
      <div className={styles.grid_col_2}>
        <DataQualityConfidence />
        <InsightSummary />
      </div>
    </div>
  );
};

export default Dashboard;
