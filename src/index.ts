import http from 'http';
import { envConfig } from './config/env.js';
import app from './app.js';
import { mongoInit } from './config/mongoInit.js';

const server = http.createServer(app);

// server.listen(envConfig.PORT, () => {
//   console.log(`Server is running at http://localhost:${envConfig.PORT}`);
// });

const startServer = async () => {
  await mongoInit();

  server.listen(envConfig.PORT, () => {
    console.log(`Server is running at http://localhost:${envConfig.PORT}`);
  });
};

startServer();
