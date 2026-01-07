import React, { useState, useEffect } from 'react';
import { getAreas, getWeeklyWaterQualityData, getAIAssessment } from '../services/api';
import AIOverviewCard from '../components/AIOverviewCard';
import AIGeneratedSummary from '../components/AIGeneratedSummary';
import ParameterWiseAIExplanation from '../components/ParameterWiseAIExplanation';
import VisualInsights from '../components/VisualInsights';
import AIRiskAndRecommendations from '../components/AIRiskAndRecommendations';
import TransparencyNote from '../components/TransparencyNote';
import styles from './AIInsights.module.css';

const AIInsights = () => {
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedArea, setSelectedArea] = useState('');
  const [availableAreas, setAvailableAreas] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [latestData, setLatestData] = useState(null);

  useEffect(() => {
    const initializeAreas = async () => {
      try {
        const areas = await getAreas();
        if (areas && areas.length > 0) {
          setAvailableAreas(areas.map((a) => a.name));
          setSelectedArea(areas[0].name);
        }
      } catch (err) {
        setError('Failed to fetch areas.');
      }
    };
    initializeAreas();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      if (!selectedArea) return;
      setLoading(true);
      setError(null);
      try {
        const fetchedWeeklyData = await getWeeklyWaterQualityData(selectedArea);
        setWeeklyData(fetchedWeeklyData);
        if (fetchedWeeklyData && fetchedWeeklyData.length > 0) {
          setLatestData(fetchedWeeklyData[fetchedWeeklyData.length - 1]);
          const aiResult = await getAIAssessment(selectedArea);
          if (aiResult && aiResult.assessment) {
            setAiAnalysis(aiResult.assessment);
          } else {
            setError('Failed to fetch AI assessment. Please try again later.');
            setAiAnalysis(null);
          }
        } else {
          setAiAnalysis(null);
        }
      } catch (err) {
        console.error('Error fetching AI insights:', err);
        const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Failed to fetch AI insights. Please check the server connection.';
        console.error('Error details:', err.response?.data);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedArea]);

  const handleAreaChange = (e) => {
    setSelectedArea(e.target.value);
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading AI insights...</p>
      </div>
    );
  }

  if (error) {
    return <div className={styles.errorMessage}>{error}</div>;
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>AI-Powered Water Quality Insights</h1>
        <div className={styles.areaSelector}>
          <select value={selectedArea} onChange={handleAreaChange}>
            {availableAreas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </header>

      {aiAnalysis ? (
        <div className={styles.grid}>
          <AIOverviewCard
            area={selectedArea}
            status={aiAnalysis.overallStatus}
            confidence={aiAnalysis.confidence}
            verdict={aiAnalysis.summary}
          />
          <AIGeneratedSummary summary={aiAnalysis.summary} />
          <ParameterWiseAIExplanation
            parameters={aiAnalysis.parameterInsights}
            latestData={latestData}
          />
          <VisualInsights weeklyData={weeklyData} latestData={latestData} />
          <AIRiskAndRecommendations
            riskLevel={aiAnalysis.riskLevel}
            recommendations={aiAnalysis.recommendations}
          />
          <TransparencyNote />
        </div>
      ) : (
        <div className={styles.noDataMessage}>
          <h2>No data available for the selected area.</h2>
          <p>Please select another area or check back later.</p>
        </div>
      )}
    </div>
  );
};

export default AIInsights;