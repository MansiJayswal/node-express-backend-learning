import express from 'express';
import cors from 'cors';
import router from './routes';
import errorHandler from './middlewares/error';
import morgan from 'morgan';
import logger from './utils/logger';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const morganMiddleware = morgan(
  function (tokens, req, res) {
    return JSON.stringify({
      method: tokens.method(req, res),
      url: tokens.url(req, res),
      status: Number.parseFloat(tokens.status(req, res) || '0'),
      response_time: Number.parseFloat(tokens['response-time'](req, res) || '0'),
    });
  },
  {
    stream: {
      write: (message) => {
        const data = JSON.parse(message);
        logger.http(`incoming-request`, { ...data, ip: `this is custom IP` });
      },
    },
  }
);

app.use(morganMiddleware);

app.use('/api/v1', router);

app.use(errorHandler);

export default app;
