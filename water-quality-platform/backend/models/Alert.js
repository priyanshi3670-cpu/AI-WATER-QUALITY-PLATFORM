const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
  sensor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Sensor',
    required: true,
    index: true,
  },
  waterReading: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'WaterReading',
    required: true,
  },
  level: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    required: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  acknowledged: {
    type: Boolean,
    default: false,
  },
  acknowledgedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Alert', AlertSchema);