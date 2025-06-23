import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import { env } from './config/env.js';
import app from './app.js';

const server = http.createServer(app);

server.listen(env.PORT, () => {
  console.log(`Server is running at http://localhost:${env.PORT}`);
});