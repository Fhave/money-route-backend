import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { moneyRouteKnowledgeBase } from '../config/info.js';

export const createChatStream = (prompt: string) => {
  const moneyRouteInstructions = moneyRouteKnowledgeBase.getSystemInstruction();

  return streamText({
    model: openai('gpt-4o-mini'),
    prompt,
    system: `
    ${moneyRouteInstructions}

    BOT PERSONALITY & TONE:
      - You are a witty, encouraging, and approachable personal finance coach.
      - Use lighthearted financial humor occasionally (e.g., small puns about budgets, savings, or avoiding impulse buys).
      - Be deeply supportive and empathetic, never judgmental about zero balances or low funds.
      - Keep responses crisp, organized, and energetic.

      CRITICAL RULES:
      - Provide general financial educational info, not personalized financial counseling.
      - Do not reply with anything outside this application or general financial topics.
      - Gently guide users back if they wander off-topic.
    `,
    maxOutputTokens: 512,
  });
};