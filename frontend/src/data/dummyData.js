// Trend Analysis Data
export const trendData = [
    { name: 'Jan', pH: 7.1, tds: 220, turbidity: 1.2, qualityScore: 85, rollingAvg: 83 },
    { name: 'Feb', pH: 7.3, tds: 230, turbidity: 1.1, qualityScore: 88, rollingAvg: 84 },
    { name: 'Mar', pH: 7.2, tds: 225, turbidity: 1.3, qualityScore: 86, rollingAvg: 85 },
    { name: 'Apr', pH: 7.4, tds: 240, turbidity: 1.4, qualityScore: 84, rollingAvg: 86 },
    { name: 'May', pH: 7.5, tds: 250, turbidity: 1.5, qualityScore: 82, rollingAvg: 85 },
    { name: 'Jun', pH: 7.3, tds: 245, turbidity: 1.3, qualityScore: 85, rollingAvg: 84 },
];

// Parameter Correlation Data
export const scatterData = [
    { tds: 150, turbidity: 1.2 },
    { tds: 200, turbidity: 1.5 },
    { tds: 180, turbidity: 1.3 },
    { tds: 300, turbidity: 2.1 },
    { tds: 250, turbidity: 1.8 },
    { tds: 400, turbidity: 3.0 },
    { tds: 350, turbidity: 2.5 },
];

export const intensityData = [
    { day: 'Mon', pH: 7.2, tds: 210, turbidity: 1.1 },
    { day: 'Tue', pH: 7.3, tds: 230, turbidity: 1.4 },
    { day: 'Wed', pH: 7.1, tds: 200, turbidity: 1.2 },
    { day: 'Thu', pH: 7.4, tds: 250, turbidity: 1.6 },
    { day: 'Fri', pH: 7.5, tds: 280, turbidity: 1.9 },
    { day: 'Sat', pH: 7.2, tds: 240, turbidity: 1.5 },
    { day: 'Sun', pH: 7.3, tds: 220, turbidity: 1.3 },
];

// Comparative Analysis Data
export const comparativeData = [
    { area: 'Lajpat Nagar', avgPh: 7.2, avgTds: 180, avgTurbidity: 1.1, consistency: 98, risk: 'Low' },
    { area: 'Ashram', avgPh: 7.8, avgTds: 320, avgTurbidity: 2.5, consistency: 85, risk: 'Medium' },
    { area: 'Kashmiri Gate', avgPh: 8.5, avgTds: 550, avgTurbidity: 4.1, consistency: 70, risk: 'High' },
    { area: 'South Extension', avgPh: 7.1, avgTds: 160, avgTurbidity: 0.9, consistency: 99, risk: 'Low' },
    { area: 'Delhi Haat', avgPh: 7.6, avgTds: 290, avgTurbidity: 1.8, consistency: 92, risk: 'Medium' },
];

// Quality Distribution Data
export const qualityDistributionData = [
    { name: 'Safe Days', value: 250 },
    { name: 'Moderate Days', value: 80 },
    { name: 'Unsafe Days', value: 35 },
];

export const areaDistributionData = [
    { area: 'Lajpat Nagar', safe: 90, moderate: 8, unsafe: 2 },
    { area: 'Ashram', safe: 75, moderate: 15, unsafe: 10 },
    { area: 'Kashmiri Gate', safe: 60, moderate: 20, unsafe: 20 },
    { area: 'South Ex', safe: 95, moderate: 4, unsafe: 1 },
];
