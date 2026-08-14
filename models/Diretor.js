const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Diretor = sequelize.define('Diretor', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  anoNascimento: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  emAtividade: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
});

module.exports = Diretor;
