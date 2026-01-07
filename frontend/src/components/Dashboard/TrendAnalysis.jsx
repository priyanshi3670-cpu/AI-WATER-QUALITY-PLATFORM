import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import styles from './ChartStyles.module.css';

const data = [
  { name: 'Jan', pH: 7.1, Turbidity: 5.5, Chlorine: 0.4 },
  { name: 'Feb', pH: 7.2, Turbidity: 5.2, Chlorine: 0.5 },
  { name: 'Mar', pH: 7.0, Turbidity: 6.0, Chlorine: 0.3 },
  { name: 'Apr', pH: 7.3, Turbidity: 5.1, Chlorine: 0.6 },
  { name: 'May', pH: 7.4, Turbidity: 4.9, Chlorine: 0.7 },
  { name: 'Jun', pH: 7.2, Turbidity: 5.3, Chlorine: 0.5 },
];

const TrendAnalysis = () => (
  <div className={styles.chartCard}>
    <h2 className={styles.chartTitle}>Parameter Trend Analysis</h2>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
        <XAxis dataKey="name" stroke="#A0AEC0" />
        <YAxis stroke="#A0AEC0" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            border: '1px solid rgba(0,0,0,0.05)',
          }}
        />
        <Legend />
        <Line type="monotone" dataKey="pH" stroke="#3182CE" strokeWidth={2} activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="Turbidity" stroke="#38A169" strokeWidth={2} activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="Chlorine" stroke="#DD6B20" strokeWidth={2} activeDot={{ r: 8 }} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default TrendAnalysis;
