import React from 'react';
import './AIInsightsPage.css';

const AIInsightsPage = () => {
  // Mock Data
  const aiExplanation = "Our AI analyzes real-time sensor data (pH, turbidity, TDS, temperature) to identify patterns and predict future water quality. It calculates a safety score and detects potential contamination risks before they become a major issue, allowing for proactive measures to ensure public safety.";

  const predictions = [
    { time: 'Next 24 hours', status: 'Safe', color: 'var(--safe-green)' },
    { time: 'Next 48 hours', status: 'Warning', color: 'var(--warning-yellow)' },
    { time: 'Next 72 hours', status: 'Warning', color: 'var(--warning-yellow)' },
  ];

  const recommendations = [
    { text: 'Boil water before consumption', icon: '🔥' },
    { text: 'Consider using a water filter', icon: '💧' },
    { text: 'Report any unusual taste or smell', icon: '📞' },
  ];

  return (
    <div>
      <h1>AI Insights</h1>
      <div className="ai-insights-container">
        {/* AI Explanation Card */}
        <div className="ai-card">
          <h2>
            <span className="icon">🧠</span>
            How Our AI Works
          </h2>
          <p>{aiExplanation}</p>
        </div>

        {/* Prediction Panel */}
        <div className="ai-card">
          <h2>
            <span className="icon">🔮</span>
            Prediction Panel
          </h2>
          <div className="prediction-panel">
            {predictions.map((pred, index) => (
              <div key={index} className="prediction-item">
                <div className="timeframe">{pred.time}</div>
                <div className="status" style={{ color: pred.color }}>
                  {pred.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Actions */}
        <div className="ai-card">
          <h2>
            <span className="icon">📝</span>
            Recommended Actions
          </h2>
          <ul className="recommendations-list">
            {recommendations.map((rec, index) => (
              <li key={index}>
                <span className="icon">{rec.icon}</span>
                {rec.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPage;