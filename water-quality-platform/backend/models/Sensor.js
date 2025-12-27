const mongoose = require('mongoose');

const SensorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a sensor name'],
    trim: true,
  },
  location: {
    type: String,
    required: [true, 'Please provide a location name (e.g., city or area)'],
  },
  geolocation: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
      index: '2dsphere' // Index for geospatial queries
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance'],
    default: 'active',
  },
  installedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Sensor', SensorSchema);