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
});
export type GenerateRoutineFromPromptInput = z.infer<
  typeof GenerateRoutineFromPromptInputSchema
>;

const GenerateRoutineFromPromptOutputSchema = z.object({
  routine: z
    .array(z.string())
    .describe('A list of steps for the generated routine.'),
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
  prompt: `You are a helpful assistant that generates routines based on user prompts.

  Generate a routine with a list of steps based on the following prompt: {{{prompt}}}

  The routine should be easy to follow and implement in daily life.
  Return the routine as a JSON array of strings.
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
