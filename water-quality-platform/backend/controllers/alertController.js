const Alert = require('../models/Alert');

// @desc    Create a new alert (typically called internally by another service)
// @access  Internal
exports.createAlert = async (alertData) => {
    try {
        const alert = await Alert.create(alertData);
        console.log(`New Alert Created: ${alert.message}`);
        // Here you would integrate with a notification service (Twilio for SMS, etc.)
        // e.g., notificationService.sendSMS(alert.message);
        return alert;
    } catch (error) {
        console.error('Error creating alert:', error.message);
    }
};

// @desc    Get all alerts
// @route   GET /api/alerts
// @access  Private (Admin, Authority)
exports.getAlerts = async (req, res, next) => {
    try {
        // Can add filters like ?acknowledged=false
        const alerts = await Alert.find(req.query).sort({ createdAt: -1 }).populate('sensor', 'name location');
        res.status(200).json({ success: true, data: alerts });
    } catch (error) {
        next(error);
    }
};

// @desc    Acknowledge an alert
// @route   POST /api/alerts/:id/acknowledge
// @access  Private (Admin, Authority)
exports.acknowledgeAlert = async (req, res, next) => {
    try {
        const alert = await Alert.findById(req.params.id);

        if (!alert) {
            return res.status(404).json({ success: false, error: 'Alert not found' });
        }

        if (alert.acknowledged) {
            return res.status(400).json({ success: false, error: 'Alert already acknowledged' });
        }

        alert.acknowledged = true;
        alert.acknowledgedBy = req.user.id;
        await alert.save();
        
        res.status(200).json({ success: true, data: alert });
    } catch (error) {
        next(error);
    }
};
