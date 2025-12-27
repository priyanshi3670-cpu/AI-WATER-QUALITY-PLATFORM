const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: String,
    required: true,
    trim: true
  },
  pickupLocation: {
    type: String,
    required: true
  },
  expiryTime: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['available', 'claimed'],
    default: 'available'
  },
  // For GeoJSON
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: false
    },
    coordinates: {
      type: [Number],
      required: false
    }
  }
}, {
  timestamps: true,
});

foodSchema.index({ location: '2dsphere' });

const FoodListing = mongoose.model('FoodListing', foodSchema);

module.exports = FoodListing;
