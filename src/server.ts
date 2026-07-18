import express, { Request, Response } from 'express';
import cors from 'cors';
import { handleChatStream } from './endpoints/ai.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', async (req: Request, res: Response) => {
  res.json({ message: 'Hello from the backend!' });
});

app.post('/api/chat', handleChatStream);

export default app;