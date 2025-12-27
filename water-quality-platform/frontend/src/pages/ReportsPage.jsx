import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { SlidersHorizontal, Calendar, Droplets, Download, BarChart2, AlertTriangle, TrendingUp, Cpu } from 'lucide-react';
import './ReportsPage.css';

// --- MOCK DATA ---
const trendData = [
    { date: '2023-01-01', wqi: 75 }, { date: '2023-01-08', wqi: 78 },
    { date: '2023-01-15', wqi: 76 }, { date: '2023-01-22', wqi: 80 },
    { date: '2023-01-29', wqi: 82 },
];
const parameterData = [
    { location: 'Reservoir A', pH: 7.2, TDS: 310, Turbidity: 1.1 },
    { location: 'River B', pH: 6.8, TDS: 450, Turbidity: 3.5 },
    { location: 'Lake C', pH: 7.5, TDS: 250, Turbidity: 0.8 },
];
const predictionData = [
    { time: 'Day 1', actual: 80, predicted: 81 }, { time: 'Day 2', actual: 82, predicted: 82 },
    { time: 'Day 3', actual: 79, predicted: 78 },
];
const tableData = [
    { date: '2023-01-29', location: 'Reservoir A', pH: 7.1, tds: 312, turbidity: 1.5, wqi: 82, status: 'Safe' },
    { date: '2023-01-29', location: 'River B', pH: 6.7, tds: 480, turbidity: 4.1, wqi: 55, status: 'Moderate' },
    { date: '2023-01-29', location: 'Lake C', pH: 7.6, tds: 240, turbidity: 0.7, wqi: 91, status: 'Safe' },
];

// --- SUB-COMPONENTS ---

const Filters = () => (
    <section className="filters-section">
        <div className="filter-group">
            <label htmlFor="location">Location</label>
            <select id="location"><option>All Locations</option><option>Reservoir A</option></select>
        </div>
        <div className="filter-group">
            <label htmlFor="date-start">Date Range</label>
            <input type="date" id="date-start" />
        </div>
        <div className="filter-group">
            <label htmlFor="parameter">Parameter</label>
            <select id="parameter"><option>WQI</option><option>pH</option></select>
        </div>
        <div className="filter-buttons">
            <button className="report-button generate-btn">Generate Report</button>
            <button className="report-button download-btn"><Download size={16} /> PDF / CSV</button>
        </div>
    </section>
);

const SummaryCards = () => (
    <section className="summary-grid">
        <div className="summary-card"><div className="icon"><BarChart2 size={32}/></div><div className="summary-details"><h4>Average WQI</h4><p className="value">78</p></div></div>
        <div className="summary-card"><div className="icon"><AlertTriangle size={32}/></div><div className="summary-details"><h4>Total Unsafe Readings</h4><p className="value">12</p></div></div>
        <div className="summary-card"><div className="icon"><TrendingUp size={32}/></div><div className="summary-details"><h4>Trend Status</h4><p className="value">Improving</p></div></div>
        <div className="summary-card"><div className="icon"><Cpu size={32}/></div><div className="summary-details"><h4>AI Confidence Score</h4><p className="value">96%</p></div></div>
    </section>
);

const TrendReportChart = () => (
    <div className="chart-section">
        <h3 className="chart-title">Water Quality Trend Report</h3>
        <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
                <defs><linearGradient id="colorWQI" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--primary-blue)" stopOpacity={0.8}/><stop offset="95%" stopColor="var(--primary-blue)" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="wqi" name="WQI" stroke="var(--primary-blue)" fill="url(#colorWQI)" />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);

const ParameterAnalysisChart = () => (
    <div className="chart-section">
        <h3 className="chart-title">Parameter-wise Analysis</h3>
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={parameterData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="location" /><YAxis /><Tooltip /><Legend /><Bar dataKey="pH" fill="var(--primary-blue)" /><Bar dataKey="TDS" fill="var(--secondary-blue)" /><Bar dataKey="Turbidity" fill="var(--accent-aqua)" /></BarChart>
        </ResponsiveContainer>
    </div>
);

const ReportTable = () => (
    <section className="table-section">
        <h3 className="chart-title">Tabular Report</h3>
        <table className="report-table">
            <thead><tr><th>Date</th><th>Location</th><th>pH</th><th>TDS</th><th>Turbidity</th><th>WQI</th><th>Status</th></tr></thead>
            <tbody>
                {tableData.map((row, i) => <tr key={i}><td>{row.date}</td><td>{row.location}</td><td>{row.pH}</td><td>{row.tds}</td><td>{row.turbidity}</td><td>{row.wqi}</td><td>{row.status}</td></tr>)}
            </tbody>
        </table>
        {/* Placeholder for pagination */}
        <div style={{textAlign: 'right', marginTop: '1rem'}}><span>Page 1 of 10</span></div>
    </section>
);

const InsightsPanel = () => (
    <aside className="insights-panel">
        <h3>Key Insights</h3>
        <ul>
            <li>Water quality declined in River B during last week.</li>
            <li>High turbidity detected frequently after rainfall in Reservoir A.</li>
            <li>AI predicts possible contamination in Lake C in next 48 hours.</li>
        </ul>
    </aside>
);

// --- MAIN PAGE COMPONENT ---
const ReportsPage = () => {
  return (
    <div className="reports-page">
      <div className="page-header">
        <h1>Reports & Analytics</h1>
        <p>Detailed water quality analysis and AI-generated reports</p>
      </div>
      <Filters />
      <SummaryCards />
      <TrendReportChart />
      <div className="charts-grid">
        <ParameterAnalysisChart />
        <InsightsPanel />
      </div>
      <ReportTable />
    </div>
  );
};

export default ReportsPage;
