const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const app = express();

// --- Core Middleware ---
// Security headers
app.use(helmet());

// Enable CORS
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000', // Allow client to access
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
}));

// Logger
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
});
app.use('/api', limiter);


// --- Basic & Health Routes ---
app.get('/', (req, res) => {
  res.send('Water-AI Backend is running...');
});

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date() });
});


// --- API Routes (to be added later) ---
app.use('/api/auth', require('./routes/auth'));
app.use('/api/water-data', require('./routes/waterData'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/alerts', require('./routes/alerts'));
app.use('/api/dashboard', require('./routes/dashboard'));


// --- Error Handling Middleware (to be added later) ---
app.use(require('./middleware/errorHandler'));


module.exports = app;
