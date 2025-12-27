const mongoose = require('mongoose');

const AIPredictionSchema = new mongoose.Schema({
  sensor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Sensor',
    required: true,
    index: true,
  },
  // The future date this prediction corresponds to
  predictionFor: {
    type: Date,
    required: true,
  },
  // Predicted Water Quality Index
  predictedWQI: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['Safe', 'Warning', 'Unsafe'],
    required: true,
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    required: true,
  },
  confidence: {
    type: Number,
    min: 0,
    max: 1,
    required: true,
  },
  recommendation: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true, // This will add createdAt and updatedAt
});

module.exports = mongoose.model('AIPrediction', AIPredictionSchema);