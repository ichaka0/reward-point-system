import { DataSource } from "typeorm";
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env' });

export default new DataSource({
  type: 'postgres', 
  url: process.env.DATABASE_URL,
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/migrations/*.js'],
  synchronize: false,
  ssl:  {
    rejectUnauthorized: false,
  } ,
   extra: {
    sslmode: 'require',
  },
});