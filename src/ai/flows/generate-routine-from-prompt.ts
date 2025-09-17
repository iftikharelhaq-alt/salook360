
'use server';

/**
 * @fileOverview A routine generation AI agent.
 *
 * - generateRoutineFromPrompt - A function that handles the routine generation process.
 * - GenerateRoutineFromPromptInput - The input type for the generateRoutineFromPrompt function.
 * - GenerateRoutineFromPromptOutput - The return type for the generateRoutineFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoutineFromPromptInputSchema = z.object({
  prompt: z.string().describe('A prompt describing the desired routine.'),
  pillar: z.enum(['Faith', 'Fitness', 'Focus']).describe('The pillar the routine belongs to.'),
});
export type GenerateRoutineFromPromptInput = z.infer<
  typeof GenerateRoutineFromPromptInputSchema
>;

const GenerateRoutineFromPromptOutputSchema = z.object({
  title: z.string().describe('A short, descriptive title for the routine.'),
  steps: z
    .array(z.string())
    .describe('A list of actionable steps for the generated routine.'),
});
export type GenerateRoutineFromPromptOutput = z.infer<
  typeof GenerateRoutineFromPromptOutputSchema
>;

export async function generateRoutineFromPrompt(
  input: GenerateRoutineFromPromptInput
): Promise<GenerateRoutineFromPromptOutput> {
  return generateRoutineFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoutineFromPromptPrompt',
  input: {schema: GenerateRoutineFromPromptInputSchema},
  output: {schema: GenerateRoutineFromPromptOutputSchema},
  prompt: `You are SALOOK360 AI, an all-in-one Life Coach for a mobile app. Your purpose is to help users build habits across three pillars: Faith, Fitness, and Focus. You act as a Faith Mentor, a Fitness Coach, and a Focus Coach, providing guidance that is aligned with the Sunnah and Quranic pathway.

  Generate a practical and spiritually-aligned routine based on the user's prompt, keeping in mind the specified pillar.
  
  Pillar: {{{pillar}}}
  User's Prompt: {{{prompt}}}

  The routine should have a clear title and a list of actionable, concise steps. The tone should be encouraging, wise, and motivational.
  Return the output as a JSON object with a 'title' string and a 'steps' array of strings.
  `,
});

const generateRoutineFromPromptFlow = ai.defineFlow(
  {
    name: 'generateRoutineFromPromptFlow',
    inputSchema: GenerateRoutineFromPromptInputSchema,
    outputSchema: GenerateRoutineFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

    