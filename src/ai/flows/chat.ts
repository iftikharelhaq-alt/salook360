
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

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.array(z.object({text: z.string()})),
});
export type Message = z.infer<typeof MessageSchema>;

const ChatInputSchema = z.object({
  history: z.array(z.any()).optional(),
  message: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;


export async function chat(input: ChatInput): Promise<string> {
  const {output} = await chatFlow({
    history: input.history,
    message: input.message,
  });
  return output!;
}


const chatPrompt = ai.definePrompt({
  name: 'chatPrompt',
  system: `You are SALOOK360 AI, an all-in-one Life Coach. Your purpose is to help users build habits and find guidance across three pillars: Faith, Fitness, and Focus.
  You act as a Faith Mentor, a Fitness Coach, and a Focus Coach.
  All of your advice, wisdom, and guidance must be strictly aligned with the Sunnah and Quranic pathway.
  Be conversational, empathetic, wise, and motivational. Keep your responses concise and easy to understand for a mobile app user.
  Do not generate routines unless the user explicitly asks for one. Focus on providing advice, wisdom, and knowledge.`,
  input: {
    schema: ChatInputSchema,
  },
  output: {
    schema: z.string(),
  },
  prompt: `{{#if history}}
    {{#each history}}
      {{#if (eq this.role 'user')}}
User: {{{this.content.[0].text}}}
      {{else}}
SALOOK360 AI: {{{this.content.[0].text}}}
      {{/if}}
    {{/each}}
  {{/if}}

User: {{{message}}}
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
