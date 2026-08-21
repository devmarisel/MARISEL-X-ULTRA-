import pino from 'pino';
import pretty from 'pino-pretty';

const logLevel = process.env.LOG_LEVEL || 'info';

const transport = pretty({
  colorize: true,
  translateTime: 'SYS:standard',
  ignore: 'pid,hostname',
  singleLine: false,
});

export const logger = pino({ level: logLevel }, transport);
