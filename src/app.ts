import express from 'express';
import cors from 'cors';
import router from './routes';
import errorHandler from './middlewares/error';
import morgan from 'morgan';
import logger from './utils/logger';
import session from 'express-session';
import passport from 'passport';
import { envConfig } from './config/env';
import './utils/googleStrategy';
import i18n from './middlewares/i18n';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// use session to store user data in the browser and passport middleware to authenticate the user
app.use(
  session({ secret: envConfig.SESSION_SECRET!, resave: false, saveUninitialized: false })
);

app.use(passport.initialize());
app.use(passport.session());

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
app.use(i18n);

app.use('/api/v1', router);

app.get('/login-with-google', (req, res) => {
  res.send('<a href="/api/v1/auth/google">Login with Google</a>');
});

app.use(errorHandler);

export default app;
