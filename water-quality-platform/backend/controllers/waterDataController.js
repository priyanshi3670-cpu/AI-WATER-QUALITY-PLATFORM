const WaterReading = require('../models/WaterReading');

// @desc    Add a new water reading
// @route   POST /api/water-data
// @access  Private (e.g., Admin or specific IoT device role)
exports.addWaterReading = async (req, res, next) => {
  try {
    // In a real app, you might have a separate 'Device' role
    // or authenticate IoT devices with an API key.
    const reading = await WaterReading.create(req.body);

    // After creating, you could trigger the AI service asynchronously
    // e.g., triggerAIPrediction(reading);

    res.status(201).json({ success: true, data: reading });
  } catch (error) {
    next(error);
  }
};

// @desc    Get historical water readings
// @route   GET /api/water-data/history
// @access  Private (e.g., Admin, Authority)
exports.getWaterReadings = async (req, res, next) => {
  try {
    const { sensor, from, to } = req.query;
    let query = {};

    if (sensor) {
      query.sensor = sensor;
    }

    if (from && to) {
      query.recordedAt = { $gte: new Date(from), $lte: new Date(to) };
    } else if (from) {
      query.recordedAt = { $gte: new Date(from) };
    } else if (to) {
      query.recordedAt = { $lte: new Date(to) };
    }
    
    // Basic pagination (can be enhanced)
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 25;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await WaterReading.countDocuments(query);

    const readings = await WaterReading.find(query)
        .sort({ recordedAt: -1 })
        .skip(startIndex)
        .limit(limit)
        .populate('sensor', 'name location');

    const pagination = {};
    if (endIndex < total) {
        pagination.next = { page: page + 1, limit };
    }
    if (startIndex > 0) {
        pagination.prev = { page: page - 1, limit };
    }

    res.status(200).json({ success: true, count: readings.length, pagination, data: readings });
  } catch (error) {
    next(error);
  }
};
