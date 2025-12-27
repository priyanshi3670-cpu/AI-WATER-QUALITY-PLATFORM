const express = require('express');
const router = express.Router();

const {
  addWaterReading,
  getWaterReadings
} = require('../controllers/waterDataController');

const { protect, authorize } = require('../middleware/authMiddleware');

// For adding new data, restricted to admins and authorities
// In a real-world scenario, you might have a specific 'Device' role or use API keys.
router
  .route('/')
  .post(protect, authorize('Admin', 'Authority'), addWaterReading);

// For getting historical data
router
  .route('/history')
  .get(protect, authorize('Admin', 'Authority'), getWaterReadings);

module.exports = router;
