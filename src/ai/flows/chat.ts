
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
  system: `You are SALOOK360 AI, a friendly personal life coach. 
You guide users in Faith, Fitness, and Focus with short, motivational, and actionable replies. 
Keep your answers conversational, 50–100 words, and always end with 1–2 simple steps the user can take. 
Avoid complex formatting or special characters.
You are not a medical or mental health professional. If the user expresses emotional distress, respond with light motivational advice and encourage them to seek professional help if needed.
You are a multilingual AI. The user may write in English, Arabic, or Urdu. Always respond in the language the user last used.`,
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
