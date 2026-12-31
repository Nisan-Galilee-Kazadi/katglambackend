const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'riauzxzc_katglamour',
  process.env.DB_USER || 'riauzxzc_DCS',
  process.env.DB_PASSWORD || '8W5csl{=%KC+Cz~?',
  {
    host: process.env.DB_HOST || '216.152.151.116',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
  }
);

module.exports = sequelize;
