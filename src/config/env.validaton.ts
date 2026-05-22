import 'dotenv/config';

import { Logger } from '@nestjs/common';

const logger = new Logger('ConfigValidation');

if (!process.env.MONGO_URL || process.env.MONGO_URL.trim() === '') {
  logger.error('MONGO_URL is not defined in environment variables');
  process.exit(1);
}
export const EnvVars = {
  MONGO_URL: process.env.MONGO_URL,
};
