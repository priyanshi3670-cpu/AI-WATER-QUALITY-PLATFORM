const AIPrediction = require('../models/AIPrediction');
const WaterReading = require('../models/WaterReading');
const aiService = require('../services/ai');
const { createAlert } = require('./alertController'); // Import alert controller

// @desc    Trigger AI prediction for a specific water reading
// @route   POST /api/ai/predict
// @access  Private (Admin, or could be an internal service call)
exports.triggerPrediction = async (req, res, next) => {
  try {
    const { waterReadingId } = req.body;
    const reading = await WaterReading.findById(waterReadingId);

    if (!reading) {
      return res.status(404).json({ success: false, error: 'Water reading not found' });
    }

    // Run mock AI service
    const predictionResult = aiService.runPrediction(reading);

    // Save the prediction
    const prediction = await AIPrediction.create({
      sensor: reading.sensor,
      ...predictionResult,
    });
    
    // Also, update the original water reading with the calculated WQI and status
    reading.wqi = predictionResult.predictedWQI;
    reading.status = predictionResult.status;
    await reading.save();

    // If prediction is risky, create an alert
    if (predictionResult.riskLevel === 'High' || predictionResult.riskLevel === 'Medium') {
      await createAlert({
        sensor: reading.sensor,
        waterReading: reading._id,
        level: predictionResult.riskLevel,
        message: `AI detected ${predictionResult.riskLevel} risk with WQI of ${predictionResult.predictedWQI.toFixed(2)}. Recommendation: ${predictionResult.recommendation}`
      });
    }

    res.status(201).json({ success: true, data: prediction });
  } catch (error) {
    next(error);
  }
};

// @desc    Get AI prediction history for a sensor
// @route   GET /api/ai/results?sensorId=...
// @access  Private (Admin, Authority)
exports.getPredictions = async (req, res, next) => {
  try {
    const { sensorId } = req.query;
    if (!sensorId) {
      return res.status(400).json({ success: false, error: 'Please provide a sensorId' });
    }
    const predictions = await AIPrediction.find({ sensor: sensorId }).sort({ predictionFor: -1 });
    res.status(200).json({ success: true, data: predictions });
  } catch (error) {
    next(error);
  }
};

// @desc    Get AI prediction trends (placeholder)
// @route   GET /api/ai/trends
// @access  Private (Admin, Authority)
exports.getPredictionTrends = async (req, res, next) => {
    // This could involve more complex aggregation in a real scenario
    res.status(200).json({ success: true, message: 'Trend analysis endpoint not yet implemented' });
};
