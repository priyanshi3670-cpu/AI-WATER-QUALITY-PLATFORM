import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getSensorReadings } from '../services/api';

const HistoricalChart = ({ sensorId }) => {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const { data } = await getSensorReadings(sensorId, 30); // Fetch last 30 readings
                const formattedData = data.map(reading => ({
                    ...reading,
                    createdAt: new Date(reading.createdAt).toLocaleDateString(),
                }));
                setData(formattedData);
            } catch (error) {
                console.error('Error fetching sensor history:', error);
            }
        };
        fetchHistory();
    }, [sensorId]);

    return (
        <div className="mt-8">
            <h3 className="text-xl font-bold font-headings text-primary-text mb-4">Historical Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="createdAt" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="ph" stroke="#8884d8" />
                    <Line type="monotone" dataKey="turbidity" stroke="#82ca9d" />
                    <Line type="monotone" dataKey="tds" stroke="#ffc658" />
                    <Line type="monotone" dataKey="temperature" stroke="#ff7300" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default HistoricalChart;
