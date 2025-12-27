const express = require('express');
const router = express.Router();

const {
  getAlerts,
  acknowledgeAlert
} = require('../controllers/alertController');

const { protect, authorize } = require('../middleware/authMiddleware');

// All alert routes are protected and restricted to Admin/Authority
router.use(protect);
router.use(authorize('Admin', 'Authority'));

router.route('/').get(getAlerts);
router.route('/:id/acknowledge').post(acknowledgeAlert);

module.exports = router;