import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import styles from './ParameterCorrelation.module.css';

import { scatterData, intensityData } from '../../data/dummyData';

const ChartWrapper = ({ title, children }) => (
    <div className={styles.chartCard}>
      <h3 className={styles.chartTitle}>{title}</h3>
      <div className={styles.chartContainer}>
        {children}
      </div>
    </div>
  );

const ParameterCorrelation = () => {
  return (
    <div className={styles.grid}>
      <ChartWrapper title="TDS vs. Turbidity Correlation">
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="number" dataKey="tds" name="TDS (mg/L)" unit="mg/L" />
            <YAxis type="number" dataKey="turbidity" name="Turbidity (NTU)" unit="NTU" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter name="Observations" data={scatterData} fill="#8884d8" />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartWrapper>

      <ChartWrapper title="Parameter Intensity Over Days (Heatmap-Style)">
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={intensityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="pH" fill="#8884d8" name="pH" />
                <Bar dataKey="tds" fill="#82ca9d" name="TDS" />
                <Bar dataKey="turbidity" fill="#ffc658" name="Turbidity" />
            </BarChart>
        </ResponsiveContainer>
      </ChartWrapper>
    </div>
  );
};

export default ParameterCorrelation;
