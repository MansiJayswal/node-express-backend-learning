import { envConfig } from '@/config/env';
import winston, { createLogger, transports } from 'winston';

const { combine, timestamp, json, errors, prettyPrint, metadata } = winston.format;

const logger = createLogger({
  level: envConfig.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }),
    metadata({ fillWith: ['ip'] }),
    json(),
    errors({ stack: true })
  ),
  transports: [
    new transports.Console({
      format: process.env.NODE_ENV === 'production' ? undefined : prettyPrint(),
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
      format: combine(
        timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }),
        errors({ stack: true }),
        json()
      ),
    }),
    new winston.transports.File({
      filename: 'logs/app-error.log',
      level: 'error',
      format: combine(
        timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A' }),
        errors({ stack: true }),
        json()
      ),
    }),
  ],
});

export default logger;
