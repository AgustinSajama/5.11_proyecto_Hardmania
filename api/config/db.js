const Sequelize = require('sequelize')

const sequelize = new Sequelize('HardMania', 'admin', '1234', {
  host: 'localhost',
  dialect: 'postgres'
});

module.exports = sequelize;