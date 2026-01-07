import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import styles from './QualityDistribution.module.css';

import { qualityDistributionData, areaDistributionData } from '../../data/dummyData';

const COLORS = ['#27ae60', '#f39c12', '#c0392b'];

const ChartWrapper = ({ title, children }) => (
    <div className={styles.chartCard}>
      <h3 className={styles.chartTitle}>{title}</h3>
      <div className={styles.chartContainer}>
        {children}
      </div>
    </div>
);

const QualityDistribution = () => {
  return (
    <div className={styles.grid}>
      <ChartWrapper title="Overall Quality Distribution (Last 365 Days)">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={qualityDistributionData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
            >
              {qualityDistributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <ChartWrapper title="Area-wise Quality Distribution (%)">
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={areaDistributionData} layout="vertical" stackOffset="expand">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="area" width={100} />
                <Tooltip />
                <Legend />
                <Bar dataKey="safe" stackId="a" fill="#27ae60" name="Safe" />
                <Bar dataKey="moderate" stackId="a" fill="#f39c12" name="Moderate" />
                <Bar dataKey="unsafe" stackId="a" fill="#c0392b" name="Unsafe" />
            </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </div>
  );
};

export default QualityDistribution;
