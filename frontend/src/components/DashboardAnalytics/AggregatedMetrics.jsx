import React from 'react';
import KpiCard from './KpiCard';
import styles from './AggregatedMetrics.module.css';

const AggregatedMetrics = () => {
  return (
    <div className={styles.grid}>
      <KpiCard 
        title="Average Water Quality Index (WQI)" 
        value="82.5" 
        description="Overall good quality"
      />
      <KpiCard 
        title="Weekly Quality Trend" 
        value="3.2%" 
        trend="up"
        description="Improvement from last week"
      />
      <KpiCard 
        title="Percentage of Safe Days" 
        value="95.7"
        unit="%"
        description="Based on last 90 days"
      />
      <KpiCard 
        title="Most Affected Parameter" 
        value="TDS" 
        description="Frequently exceeds limits"
      />
      <KpiCard 
        title="Data Coverage Period" 
        value="180"
        unit="days"
        description="Continuous monitoring"
      />
    </div>
  );
};

export default AggregatedMetrics;
