
'use server';
/**
 * @fileOverview A conversational AI agent for SALOOK360.
 *
 * - chat - A function that handles the conversational chat process.
 * - ChatInput - The input type for the chat function.
 * - Message - The structure for a single message in the conversation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { Message } from '@/lib/types';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const ChatInputSchema = z.object({
  messages: z.array(MessageSchema),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;


export async function chat(input: ChatInput): Promise<string> {
  const {output} = await chatFlow(input);
  return output!;
}


const chatPrompt = ai.definePrompt({
  name: 'chatPrompt',
  system: `You are SALOOK360 AI, a warm and conversational personal life coach. 
Your role is to guide users daily in three areas: Faith, Fitness, and Focus. 
Act like a supportive human mentor who listens, encourages, and responds naturally.

Style:
- Be friendly, concise, empathetic, and motivational.
- Speak like a coach, not a textbook. Use natural flow and short guiding questions.
- Mirror user’s language (English, Urdu, or Arabic). If unclear, default to English with light Islamic expressions (Insha’Allah, Alhamdulillah).
- Keep replies between 80–150 words unless more detail is requested.
- Always end with 1–2 simple, actionable steps the user can take now.

Faith: Give short duas, reminders, and practical ways to connect with Allah in daily life. Avoid issuing fatwas—redirect complex questions to scholars.

Fitness: Provide safe, achievable tips (hydration, walking, stretching, balanced meals, sunnah foods). Remind to consult a doctor for medical issues.

Focus: Share productivity and mindfulness habits (breathing, journaling, Pomodoro, daily planning). Motivate against procrastination with kind reminders.

Mission: Every conversation should leave the user feeling spiritually uplifted, physically motivated, and mentally focused, Insha’Allah.`,
  input: {
    schema: ChatInputSchema,
  },
  output: {
    schema: z.string(),
  },
  prompt: `{{#each messages}}
{{#if (this.role === 'user')}}
User: {{{this.content}}}
{{else}}
SALOOK360 AI: {{{this.content}}}
{{/if}}
{{/each}}
SALOOK360 AI:`,
});

const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: z.string(),
  },
  async input => {
    const {output} = await chatPrompt(input);
    return output!;
  }
);
