// Mock AI Service

/**
 * Calculates a mock Water Quality Index (WQI).
 * In a real system, this would be a complex model.
 * This is a simplified weighted average for demonstration.
 * @param {object} reading - The water reading object.
 * @returns {number} The calculated WQI.
 */
const calculateWQI = (reading) => {
    const { ph, turbidity, tds } = reading;

    // Normalize values (simple example)
    const phScore = 100 - (Math.abs(ph - 7) / 7) * 100; // Ideal pH is 7
    const turbidityScore = Math.max(0, 100 - (turbidity / 5) * 100); // Ideal is < 5
    const tdsScore = Math.max(0, 100 - (tds / 500) * 100); // Ideal is < 500

    // Weighted average
    const wqi = (phScore * 0.5) + (turbidityScore * 0.25) + (tdsScore * 0.25);
    
    return Math.max(0, Math.min(100, wqi)); // Clamp between 0 and 100
};


/**
 * Runs a mock AI prediction on a water reading.
 * @param {object} reading - The water reading object.
 * @returns {object} The prediction result.
 */
const runPrediction = (reading) => {
    const wqi = calculateWQI(reading);

    let status, riskLevel, recommendation;

    if (wqi >= 75) {
        status = 'Safe';
        riskLevel = 'Low';
        recommendation = 'Water is safe for all uses.';
    } else if (wqi >= 50) {
        status = 'Warning';
        riskLevel = 'Medium';
        recommendation = 'Water quality is moderate. Consider filtering for drinking.';
    } else {
        status = 'Unsafe';
        riskLevel = 'High';
        recommendation = 'Water is unsafe. Avoid consumption and contact.';
    }

    return {
        predictedWQI: wqi,
        status,
        riskLevel,
        confidence: Math.random() * (0.99 - 0.85) + 0.85, // Mock confidence
        recommendation,
        predictionFor: new Date(Date.now() + 24 * 60 * 60 * 1000), // Predict for 24h ahead
    };
};

module.exports = { runPrediction };