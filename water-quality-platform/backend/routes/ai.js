const express = require('express');
const router = express.Router();

const {
  triggerPrediction,
  getPredictions,
  getPredictionTrends,
} = require('../controllers/aiController');

const { protect, authorize } = require('../middleware/authMiddleware');

// All AI routes are protected and restricted
router.use(protect);
router.use(authorize('Admin', 'Authority'));

router.route('/predict').post(triggerPrediction);
router.route('/results').get(getPredictions);
router.route('/trends').get(getPredictionTrends);

module.exports = router;