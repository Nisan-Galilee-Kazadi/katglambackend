const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Pricing = sequelize.define('Pricing', {
    name: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING },
    category: { type: DataTypes.ENUM('wedding', 'general', 'package'), allowNull: false },
    isPackage: { type: DataTypes.BOOLEAN, defaultValue: false },
    packageIncludes: { type: DataTypes.JSON, defaultValue: [] },
    featured: { type: DataTypes.BOOLEAN, defaultValue: false },
    order: { type: DataTypes.INTEGER, defaultValue: 0 }
}, { timestamps: true });

module.exports = Pricing;
