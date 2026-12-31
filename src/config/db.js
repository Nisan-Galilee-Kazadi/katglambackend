const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'better_better',
  process.env.DB_USER || 'better_root',
  process.env.DB_PASSWORD || 'Better@Life2025',
  {
    host: process.env.DB_HOST || '198.23.58.46',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
  }
);

module.exports = sequelize;
