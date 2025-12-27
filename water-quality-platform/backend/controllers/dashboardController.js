const Sensor = require('../models/Sensor');
const WaterReading = require('../models/WaterReading');
const Alert = require('../models/Alert');

// @desc    Get dashboard overview stats
// @route   GET /api/dashboard/overview
// @access  Private (Admin, Authority)
exports.getOverview = async (req, res, next) => {
    try {
        const totalSensors = await Sensor.countDocuments();
        const activeAlerts = await Alert.countDocuments({ acknowledged: false });
        
        // Get latest reading from each sensor
        const latestReadings = await WaterReading.aggregate([
            { $sort: { recordedAt: -1 } },
            { $group: {
                _id: "$sensor",
                latestReading: { $first: "$$ROOT" }
            }},
            { $lookup: {
                from: 'sensors',
                localField: '_id',
                foreignField: '_id',
                as: 'sensorInfo'
            }},
            { $unwind: '$sensorInfo' }
        ]);

        res.status(200).json({
            success: true,
            data: {
                totalSensors,
                activeAlerts,
                latestReadings,
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get WQI trends for a specific sensor
// @route   GET /api/dashboard/trends?sensorId=...&period=...
// @access  Private (Admin, Authority)
exports.getTrends = async (req, res, next) => {
    try {
        const { sensorId, period = '7d' } = req.query; // default to 7 days
        if (!sensorId) {
            return res.status(400).json({ success: false, error: 'Please provide a sensorId' });
        }

        let dateFrom = new Date();
        // Simplified period logic
        if (period === '24h') dateFrom.setDate(dateFrom.getDate() - 1);
        else if (period === '30d') dateFrom.setMonth(dateFrom.getMonth() - 1);
        else dateFrom.setDate(dateFrom.getDate() - 7); // Default 7d

        const trends = await WaterReading.find({
            sensor: sensorId,
            recordedAt: { $gte: dateFrom }
        }).sort('recordedAt').select('recordedAt wqi ph turbidity tds');

        res.status(200).json({ success: true, data: trends });
    } catch (error) {
        next(error);
    }
};

// @desc    Get location-wise WQI comparison
// @route   GET /api/dashboard/location-wise
// @access  Private (Admin, Authority)
exports.getLocationWise = async (req, res, next) => {
    try {
        // This is a simplified version. A real implementation might average WQI over a time period.
        const locationData = await WaterReading.aggregate([
            { $sort: { recordedAt: -1 } },
            { $group: {
                _id: "$sensor",
                latestWQI: { $first: "$wqi" }
            }},
             { $lookup: {
                from: 'sensors',
                localField: '_id',
                foreignField: '_id',
                as: 'sensorInfo'
            }},
            { $unwind: '$sensorInfo' },
            { $project: {
                _id: 0,
                location: '$sensorInfo.location',
                name: '$sensorInfo.name',
                wqi: '$latestWQI'
            }}
        ]);
        res.status(200).json({ success: true, data: locationData });
    } catch (error) {
        next(error);
    }
};
