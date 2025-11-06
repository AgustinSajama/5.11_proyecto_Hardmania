const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define('User', {
    firstName: {
        type: DataTypes.STRING,
        allowNull:false,
    },
    lastName: {
        type: DataTypes.STRING
    },
    email: {
        type: DataTypes.STRING,
        allowNull:false,
    },
    password: {
        type: DataTypes.STRING,
        allowNull:false,
    }
}, {
    timestamps: false,
    modelName: 'User'
})

module.exports = User