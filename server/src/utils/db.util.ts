import mongoose from 'mongoose';

import APP_CONFIG from '@/config/app.config.js';

const connectDB = () => mongoose.connect(APP_CONFIG.DB_URI);

mongoose.connection.on('connected', () => console.log('Database Connected'));
mongoose.connection.on('error', (err) => {
  console.log('Error in database connection', err.message);
  process.exit(1);
});

export default connectDB;
