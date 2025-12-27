import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell, RadialBarChart, RadialBar, AreaChart, Area
} from 'recharts';
import './Dashboard.css';

// --- MOCK DATA ---
const timeSeriesData = [
  { time: '00:00', pH: 7.1, TDS: 305, Turbidity: 1.2 },
  { time: '04:00', pH: 7.2, TDS: 300, Turbidity: 1.1 },
  { time: '08:00', pH: 7.3, TDS: 295, Turbidity: 1.0 },
  { time: '12:00', pH: 7.2, TDS: 310, Turbidity: 1.4 },
  { time: '16:00', pH: 7.0, TDS: 315, Turbidity: 1.8 },
  { time: '20:00', pH: 7.1, TDS: 312, Turbidity: 1.5 },
];

const wqiData = { score: 82, status: 'Safe' };

const predictionData = [
  { time: 'Day 1', actual: 78, predicted: 77 },
  { time: 'Day 2', actual: 80, predicted: 81 },
  { time: 'Day 3', actual: 82, predicted: 82 },
  { time: 'Day 4', actual: 79, predicted: 80 },
  { time: 'Day 5', actual: 75, predicted: 76 },
  { time: 'Day 6', actual: 77, predicted: 78 },
];

const distributionData = [
  { name: 'Safe', value: 75 },
  { name: 'Moderate', value: 20 },
  { name: 'Unsafe', value: 5 },
];

const locationData = [
    { name: 'Reservoir A', wqi: 85 },
    { name: 'River B', wqi: 72 },
    { name: 'Lake C', wqi: 65 },
    { name: 'Well D', wqi: 92 },
];

const trendData = [
    { month: 'Jan', wqi: 70 },
    { month: 'Feb', wqi: 75 },
    { month: 'Mar', wqi: 72 },
    { month: 'Apr', wqi: 78 },
    { month: 'May', wqi: 82 },
    { month: 'Jun', wqi: 85 },
];

const COLORS = ['var(--safe-green)', 'var(--warning-yellow)', 'var(--critical-red)'];

// --- CHART COMPONENTS ---

const ParametersChart = () => (
  <div className="chart-section">
    <h3 className="chart-title">Water Quality Parameters</h3>
    <p className="chart-caption">Shows real-time and historical changes in key water quality metrics.</p>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={timeSeriesData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="pH" stroke="var(--primary-blue)" strokeWidth={2} />
        <Line type="monotone" dataKey="TDS" stroke="var(--secondary-blue)" strokeWidth={2} />
        <Line type="monotone" dataKey="Turbidity" stroke="var(--accent-aqua)" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const WQIGauge = () => (
    <div className="chart-section">
      <h3 className="chart-title">Overall Water Quality Index (WQI)</h3>
      <p className="chart-caption">Provides a quick health summary of the water, with 100 being the highest quality.</p>
      <div className="wqi-gauge">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            innerRadius="70%" 
            outerRadius="100%" 
            data={[{ value: wqiData.score }]} 
            startAngle={180} 
            endAngle={0}
          >
            <RadialBar
              background
              dataKey="value"
              fill={wqiData.score > 75 ? 'var(--safe-green)' : wqiData.score > 50 ? 'var(--warning-yellow)' : 'var(--critical-red)'}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="wqi-score">
            <p className="wqi-score-value">{wqiData.score}</p>
            <p className="wqi-score-label">{wqiData.status}</p>
        </div>
      </div>
    </div>
);

const PredictionChart = () => (
  <div className="chart-section">
    <h3 className="chart-title">AI Prediction vs. Actual WQI</h3>
    <p className="chart-caption">Compares AI-predicted water quality values with actual sensor readings to validate model accuracy.</p>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={predictionData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="actual" name="Actual" stroke="var(--primary-blue)" strokeWidth={2} />
        <Line type="monotone" dataKey="predicted" name="AI Prediction" stroke="var(--safe-green)" strokeDasharray="5 5" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const DistributionChart = () => (
    <div className="chart-section">
        <h3 className="chart-title">Contamination Level Distribution</h3>
        <p className="chart-caption">A snapshot of how water sources are classified based on current contamination levels.</p>
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie data={distributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {distributionData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
    </div>
);

const LocationChart = () => (
    <div className="chart-section">
        <h3 className="chart-title">Location-wise WQI Comparison</h3>
        <p className="chart-caption">Visually compares the water quality index across different monitored locations.</p>
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={locationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="wqi" name="Water Quality Index">
                    {locationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.wqi > 75 ? 'var(--safe-green)' : entry.wqi > 50 ? 'var(--warning-yellow)' : 'var(--critical-red)'} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    </div>
);

const TrendChart = () => (
    <div className="chart-section">
        <h3 className="chart-title">Long-Term Trend Analysis</h3>
        <p className="chart-caption">Detects gradual improvement or degradation in the overall water quality index over time.</p>
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
                <defs>
                    <linearGradient id="colorWQI" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--secondary-blue)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="var(--secondary-blue)" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="wqi" name="WQI" stroke="var(--primary-blue)" fill="url(#colorWQI)" />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);


// --- MAIN DASHBOARD PAGE ---
const DashboardPage = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      
      <ParametersChart />

      <div className="dashboard-row">
        <WQIGauge />
        <DistributionChart />
      </div>

      <PredictionChart />

      <div className="dashboard-row">
        <LocationChart />
        <TrendChart />
      </div>

    </div>
  );
};

export default DashboardPage;
