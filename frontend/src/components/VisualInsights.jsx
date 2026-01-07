import React from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import styles from './VisualInsights.module.css';

const VisualInsights = ({ weeklyData, latestData }) => {
  const formatXAxis = (tickItem) =>
    new Date(tickItem).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

  const waterQualityIndex = latestData
    ? Math.round(
        100 -
          (latestData.turbidity * 5 +
            Math.abs(latestData.ph - 7) * 10 +
            latestData.tds / 10)
      )
    : 0;

  const radarData = latestData
    ? [
        { subject: 'pH', A: latestData.ph, fullMark: 14 },
        { subject: 'TDS', A: latestData.tds, fullMark: 1000 },
        { subject: 'Turbidity', A: latestData.turbidity, fullMark: 10 },
      ]
    : [];

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Visual Insights</h3>
      <div className={styles.grid}>
        <div className={styles.chartWrapper}>
          <h4 className={styles.chartTitle}>Water Quality Index</h4>
          <div style={{ width: '150px', margin: '0 auto' }}>
            <CircularProgressbar
              value={waterQualityIndex}
              text={`${waterQualityIndex}%`}
              styles={buildStyles({
                textColor: '#004080',
                pathColor:
                  waterQualityIndex > 80
                    ? '#28a745'
                    : waterQualityIndex > 60
                    ? '#ffc107'
                    : '#dc3545',
                trailColor: '#e9ecef',
              })}
            />
          </div>
        </div>
        <div className={styles.chartWrapper}>
          <h4 className={styles.chartTitle}>Parameter Health Overview</h4>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis />
              <Radar
                name="Current"
                dataKey="A"
                stroke="#007bff"
                fill="#007bff"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className={styles.chartWrapper}>
          <h4 className={styles.chartTitle}>pH & TDS Trend (Last 7 Days)</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={weeklyData}
              margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tickFormatter={formatXAxis} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ph" stroke="#8884d8" name="pH" />
              <Line
                type="monotone"
                dataKey="tds"
                stroke="#82ca9d"
                name="TDS"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default VisualInsights;
