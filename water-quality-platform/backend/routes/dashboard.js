const express = require('express');
const router = express.Router();

const {
  getOverview,
  getTrends,
  getLocationWise
} = require('../controllers/dashboardController');

const { protect, authorize } = require('../middleware/authMiddleware');

// All dashboard routes are protected and restricted to Admin/Authority
router.use(protect);
router.use(authorize('Admin', 'Authority'));

router.route('/overview').get(getOverview);
router.route('/trends').get(getTrends);
router.route('/location-wise').get(getLocationWise);

module.exports = router;