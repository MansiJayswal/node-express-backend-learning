import mysql from 'mysql2/promise';
import { envConfig } from './env';

const db = await mysql.createConnection({
        host: envConfig.DB_HOST || "localhost",
        user: envConfig.DB_USER || "root",
        password: envConfig.DB_PASSWORD,
        database: envConfig.DB_NAME || 'mydatabase',
        port: 3306
      });
console.log('mysql connected')
export default db;
