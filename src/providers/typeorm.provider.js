const { DataSource } = require('typeorm');
require('dotenv').config();
const { UserEntity } = require('../module/user/entity/user.entity');
const envs = require('../configuration/envs');

const AppDataSource = new DataSource({
  type: 'mongodb',
  url: process.env.DB_URL || 'mongodb://localhost:27017/realtime_app',
  synchronize: true,
  logging: false,
  entities: [UserEntity],
});

async function connectDatabase() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log('Conectado a la base de datos con TypeORM y MongoDB');
    }
    return AppDataSource;
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error);
    process.exit(1);
  }
}

module.exports = { AppDataSource, connectDatabase };