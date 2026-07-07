import { createServer } from 'http';

import APP_CONFIG from '@/config/app.config.js';
import connectDB from '@/utils/db.util.js';
import app from '@/app.js';

const server = createServer(app);

connectDB().then(() => {
  const port = APP_CONFIG.PORT;

  server.listen(port, () => {
    console.log(`server is up and running at ${port}`);
  });
});
