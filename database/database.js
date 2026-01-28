const { Sequelize } = require('sequelize');
const dbURI=  'postgresql://neondb_owner:npg_NKRMYb19tgmJ@ep-sweet-haze-a9ap01by-pooler.gwc.azure.neon.tech/neondb?sslmode=require&channel_binding=require'

const sequelize = new Sequelize(dbURI, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // para evitar problemas de certificados en Neon
    },
  },
  logging: false, // Desactivar logging de consultas SQL
});

module.exports = sequelize;
