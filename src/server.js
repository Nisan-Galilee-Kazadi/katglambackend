const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();
const app = express();

// Middleware
const corsOptions = {
    origin: process.env.FRONTEND_URL || '*', // Allow configured frontend or all (for dev)
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Debug: Log all incoming requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/katglam';
mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB:', MONGODB_URI))
    .catch(err => console.error('MongoDB connection error:', err));

mongoose.connection.on('connected', () => {
    console.log('MongoDB connecté avec succès');
});

mongoose.connection.on('error', (err) => {
    console.error('Erreur de connexion à MongoDB :', err);
});

// Routes
const reservationRoutes = require('./routes/reservation.routes');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const formationRoutes = require('./routes/formation.routes');
const realisationRoutes = require('./routes/realisation.routes');
const pricingRoutes = require('./routes/pricing.routes');

// Routes
app.use('/api/reservations', reservationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/formations', formationRoutes);
app.use('/api/realisations', realisationRoutes);
app.use('/api/pricing', pricingRoutes);


// 404 handler - Log unmatched routes for debugging
app.use((req, res) => {
    console.error(`⚠️ 404 Not Found: ${req.method} ${req.url}`);
    res.status(404).json({
        message: 'Route not found',
        path: req.url,
        method: req.method
    });
});

const port = process.env.PORT || 10000; // Render default port is often 10000 or set by env
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

module.exports = app;