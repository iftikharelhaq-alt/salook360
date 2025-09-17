
'use server';

/**
 * @fileOverview Generates steps for a given routine.
 *
 * - generateRoutineSteps - A function that generates steps for a routine.
 * - GenerateRoutineStepsInput - The input type for the function.
 * - GenerateRoutineStepsOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoutineStepsInputSchema = z.object({
    title: z.string().describe("The user's routine title."),
    description: z.string().describe("The user's routine description."),
});
export type GenerateRoutineStepsInput = z.infer<typeof GenerateRoutineStepsInputSchema>;

const GenerateRoutineStepsOutputSchema = z.object({
  steps: z.array(z.string()).describe('A list of 3-5 actionable steps to achieve the routine.'),
});
export type GenerateRoutineStepsOutput = z.infer<typeof GenerateRoutineStepsOutputSchema>;

export async function generateRoutineSteps(
  input: GenerateRoutineStepsInput
): Promise<GenerateRoutineStepsOutput> {
  return generateRoutineStepsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoutineStepsPrompt',
  input: {schema: GenerateRoutineStepsInputSchema},
  output: {schema: GenerateRoutineStepsOutputSchema},
  prompt: `You are a life coach for a mobile app called SALOOK360.

  A user has provided a title and description for a new routine. Break it down into 3-5 actionable and achievable steps.
  The steps should be concise and clear, helping the user build a habit.

  Routine Title: {{{title}}}
  Routine Description: {{{description}}}

  Return the output as a JSON object with a 'steps' array of strings.`,
});

const generateRoutineStepsFlow = ai.defineFlow(
  {
    name: 'generateRoutineStepsFlow',
    inputSchema: GenerateRoutineStepsInputSchema,
    outputSchema: GenerateRoutineStepsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
