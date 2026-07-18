import type { Request, Response } from 'express';
import { pipeUIMessageStreamToResponse, toUIMessageStream } from 'ai';
import { createChatStream } from '../services/ai.js';

const extractTextFromParts = (message: any): string => {
  if (!message) return '';
  if (Array.isArray(message.parts)) {
    return message.parts
      .filter((part: { type: string }) => part.type === 'text')
      .map((part: { text: string }) => part.text)
      .join('');
  }
  return '';
};

export const handleChatStream = async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Messages array is required' });
      return;
    }

    const currentMessage = messages[messages.length - 1];
    const userText = extractTextFromParts(currentMessage);
    if (!userText.trim()) {
      res.status(400).json({ error: 'No text content found in the last message' });
      return;
    }

    let dynamicPrompt = userText;
    const previousMessage = messages[messages.length - 2];
    if (previousMessage && previousMessage.role === 'assistant') {
      const lastAIOutput = extractTextFromParts(previousMessage);
      dynamicPrompt = `
        Context (Your Last Response):
        "${lastAIOutput}"

        Current User Message:
        "${userText}"
              `.trim();
    }

    const result = createChatStream(dynamicPrompt);
    pipeUIMessageStreamToResponse({
      response: res,
      stream: toUIMessageStream({ stream: result.stream }),
    });
  } catch (error) {
    console.error('Error handling AI request:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};