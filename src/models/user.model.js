const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('admin', 'client'), defaultValue: 'client' },
    address: { type: DataTypes.STRING },
    allergies: { type: DataTypes.STRING },
    notes: { type: DataTypes.STRING },
    regularity: { type: DataTypes.INTEGER, defaultValue: 0 },
    lastVisit: { type: DataTypes.DATE },
    status: { type: DataTypes.ENUM('active', 'inactive', 'blocked'), defaultValue: 'active' },
    photo: { type: DataTypes.STRING }
}, { timestamps: true });

module.exports = User;
