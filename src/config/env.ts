import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const requiredVars: string[] = [];

requiredVars.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});

export default {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
};