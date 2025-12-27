import React from 'react';
import './AdminPage.css';

const AdminPage = () => {
  // Mock Data
  const thresholds = [
    { parameter: 'pH', min: 6.5, max: 8.5 },
    { parameter: 'Turbidity (NTU)', min: 0, max: 5 },
    { parameter: 'TDS (ppm)', min: 0, max: 500 },
    { parameter: 'Temperature (°C)', min: 0, max: 30 },
  ];

  return (
    <div>
      <h1>Admin Panel</h1>

      {/* Add Sensor Section */}
      <div className="admin-section">
        <h2>Add New Sensor</h2>
        <form className="admin-form">
          <div className="form-group">
            <label htmlFor="sensorName">Sensor Name</label>
            <input type="text" id="sensorName" placeholder="e.g., Main Reservoir Sensor" />
          </div>
          <div className="form-group">
            <label htmlFor="sensorLocation">Location (Coordinates)</label>
            <input type="text" id="sensorLocation" placeholder="e.g., 40.7128, -74.0060" />
          </div>
          <button type="submit" className="admin-button">Add Sensor</button>
        </form>
      </div>

      {/* Upload Data Section */}
      <div className="admin-section">
        <h2>Upload Sensor Data</h2>
        <form className="admin-form">
          <div className="form-group">
            <label htmlFor="sensorSelect">Select Sensor</label>
            <select id="sensorSelect">
              <option>Main Reservoir Sensor</option>
              <option>Northern Pumping Station</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="fileUpload">Upload CSV / JSON File</label>
            <input type="file" id="fileUpload" />
          </div>
          <button type="submit" className="admin-button">Upload Data</button>
        </form>
      </div>

      {/* Manage Thresholds Section */}
      <div className="admin-section">
        <h2>Manage Thresholds</h2>
        <table className="thresholds-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Min Value</th>
              <th>Max Value</th>
            </tr>
          </thead>
          <tbody>
            {thresholds.map((t, index) => (
              <tr key={index}>
                <td>{t.parameter}</td>
                <td>{t.min}</td>
                <td>{t.max}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;