const WaterData = require('../models/WaterData');

const getWaterData = async (area) => {
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);

  let data = await WaterData.find({
    areaName: area,
    date: { $gte: sevenDaysAgo, $lte: today },
  }).sort({ date: 1 });

  if (data.length === 0) {
    const backupData = await WaterData.find({ areaName: area })
      .sort({ date: -1 })
      .limit(7);
    data = backupData.reverse();
  }
  return data;
};

module.exports = getWaterData;
