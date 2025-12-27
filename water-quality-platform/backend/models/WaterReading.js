const mongoose = require('mongoose');

const WaterReadingSchema = new mongoose.Schema({
  sensor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Sensor',
    required: true,
    index: true, // Index for fast queries by sensor
  },
  ph: {
    type: Number,
    required: [true, 'pH value is required'],
  },
  turbidity: {
    type: Number,
    required: [true, 'Turbidity value is required'],
  },
  tds: { // Total Dissolved Solids
    type: Number,
    required: [true, 'TDS value is required'],
  },
  hardness: {
    type: Number,
  },
  dissolvedOxygen: {
    type: Number,
  },
  temperature: {
    type: Number,
    required: [true, 'Temperature value is required'],
  },
  // Fields to be populated by the AI service after initial data ingestion
  wqi: { // Water Quality Index
    type: Number,
  },
  status: {
    type: String,
    enum: ['Safe', 'Warning', 'Unsafe', null],
    default: null,
  },
  // timestamp from the sensor reading itself
  recordedAt: {
    type: Date,
    default: Date.now,
    index: true, // Index for fast time-series queries
  }
}, {
  // Mongoose's timestamps (createdAt, updatedAt)
  timestamps: true,
});

module.exports = mongoose.model('WaterReading', WaterReadingSchema);