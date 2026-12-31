const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const sequelize = require('./config/db');

dotenv.config();
const app = express();

const corsOptions = {
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use((req, res, next) => {
    console.log("[" + new Date().toISOString() + "] " + req.method + " " + req.url);
    next();
});

sequelize.authenticate()
    .then(() => { console.log('Connected to MySQL'); return sequelize.sync({ alter: true }); })
    .then(() => console.log('Models synced'))
    .catch(err => console.error('MySQL connection error:', err));

const reservationRoutes = require('./routes/reservation.routes');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const formationRoutes = require('./routes/formation.routes');
const realisationRoutes = require('./routes/realisation.routes');
const pricingRoutes = require('./routes/pricing.routes');

app.use('/api/reservations', reservationRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/formations', formationRoutes);
app.use('/api/realisations', realisationRoutes);
app.use('/api/pricing', pricingRoutes);

app.use((req, res) => {
    res.status(404).json({ message: 'Route not found', path: req.url, method: req.method });
});

const port = process.env.PORT || 10000;
app.listen(port, () => {
    console.log("Server is running on http://localhost:" + port);
});

module.exports = app;


const seedRoutes = require('./routes/seed.routes');
app.use('/api/seed', seedRoutes);
