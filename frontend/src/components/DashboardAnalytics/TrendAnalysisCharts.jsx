import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import styles from './TrendAnalysisCharts.module.css';

import { trendData } from '../../data/dummyData';

const ChartWrapper = ({ title, children }) => (
  <div className={styles.chartCard}>
    <h3 className={styles.chartTitle}>{title}</h3>
    <div className={styles.chartContainer}>
      {children}
    </div>
  </div>
);

const TrendAnalysisCharts = () => {
  return (
    <div className={styles.grid}>
      <ChartWrapper title="Key Parameter Trends Over Time">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="pH" stroke="#8884d8" name="pH" />
            <Line type="monotone" dataKey="tds" stroke="#82ca9d" name="TDS (mg/L)" />
            <Line type="monotone" dataKey="turbidity" stroke="#ffc658" name="Turbidity (NTU)" />
          </LineChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <ChartWrapper title="Overall Water Quality Score Trend">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area type="monotone" dataKey="qualityScore" stroke="#3498db" fill="#3498db" fillOpacity={0.3} name="Quality Score" />
          </AreaChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <ChartWrapper title="30-Day Rolling Average Quality">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="rollingAvg" stroke="#e67e22" name="30-Day Avg" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </div>
  );
};

export default TrendAnalysisCharts;
