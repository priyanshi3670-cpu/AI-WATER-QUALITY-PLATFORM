const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });

const User = require('../models/User');
const Sensor = require('../models/Sensor');
const WaterReading = require('../models/WaterReading');
const Alert = require('../models/Alert');
const { analyzeWaterQuality } = require('../services/ai');


const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected for seeding');

        // Clear existing data
        await Promise.all([
            User.deleteMany({}),
            Sensor.deleteMany({}),
            WaterReading.deleteMany({}),
            Alert.deleteMany({}),
        ]);
        console.log('Cleared existing data');

        // Create admin user
        const adminUser = new User({
            name: 'Admin',
            email: 'admin@water.com',
            password: 'adminpassword', // In a real app, hash this
            role: 'admin',
        });
        await adminUser.save();
        console.log('Admin user created');

        // Create sensors
        const sensors = [
            { name: 'River Sensor 1', location: 'Upstream' },
            { name: 'Lake Sensor A', location: 'North Shore' },
            { name: 'Well Sensor Alpha', location: 'Community Well' },
        ];
        const createdSensors = await Sensor.insertMany(sensors);
        console.log('Sensors created');

        // Generate water readings for each sensor
        const readings = [];
        for (const sensor of createdSensors) {
            for (let i = 0; i < 50; i++) {
                const reading = {
                    sensor: sensor._id,
                    ph: (Math.random() * (9 - 5) + 5).toFixed(2), // pH between 5 and 9
                    turbidity: (Math.random() * 15).toFixed(2),   // Turbidity up to 15
                    tds: (Math.random() * 1200).toFixed(2),       // TDS up to 1200
                    temperature: (Math.random() * (38 - 15) + 15).toFixed(2), // Temp between 15 and 38
                    createdAt: new Date(Date.now() - i * 3600000), // one reading per hour
                };
                
                const savedReading = await new WaterReading(reading).save();
                
                const analysis = analyzeWaterQuality(savedReading);
                if (analysis.riskCategory !== 'Safe') {
                    const alert = new Alert({
                        sensor: sensor._id,
                        waterReading: savedReading._id,
                        type: analysis.riskCategory,
                        message: analysis.explanation,
                        createdAt: savedReading.createdAt
                    });
                    await alert.save();
                }
            }
        }
        console.log('Water readings and alerts generated');

        mongoose.connection.close();
        console.log('Seeding complete. MongoDB connection closed.');

    } catch (error) {
        console.error('Error seeding database:', error);
        mongoose.connection.close();
    }
};

seedDatabase();
