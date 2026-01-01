const express = require('express');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const connectDB = require('./config/db');
const logger = require('./utils/logger');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Security Middleware
app.use(helmet()); // Set security headers
app.use(require('./middlewares/mongoSanitize')); // Prevent NoSQL injection (Custom safe version for Express 5)
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Rate Limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 10 * 60 * 1000, // 10 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again after 10 minutes',
});
app.use('/api', limiter);

// CORS Configuration
const corsOptions = {
    origin: process.env.CLIENT_URL || 'http://localhost:5173', // Restrict to client URL
    optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));

// HTTP Request Logging with Morgan (piped to Winston)
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

// Routes
app.use('/api/v1', require('./routes/index'));

// Base Route
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Error Handling Middleware
const errorMiddleware = require('./middlewares/errorMiddleware');
app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
