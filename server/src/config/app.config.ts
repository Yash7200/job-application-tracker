import dotenv from 'dotenv';
import { port, str, cleanEnv } from 'envalid';

dotenv.config();

const APP_CONFIG = cleanEnv(process.env, {
  PORT: port({ default: 3001, desc: 'Listening port of application.' }),
  DB_URI: str({ desc: 'Mongodb Database connection string.' }),
  JWT_SECRET: str({ default: 'JWT_SECRET', desc: 'JWT Secret key' }),
});

export default APP_CONFIG;
