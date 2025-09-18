
'use server';

/**
 * @fileOverview Generates a motivational tip for a specific goal.
 *
 * - generateGoalTip - A function that generates a goal-oriented tip.
 * - GenerateGoalTipInput - The input type for the generateGoalTip function.
 * - GenerateGoalTipOutput - The return type for the generateGoalTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateGoalTipInputSchema = z.object({
    goal: z.string().describe("The user's current monthly goal."),
    language: z.string().describe('The language to generate the tip in (e.g., "English", "Arabic", "Urdu").'),
});
export type GenerateGoalTipInput = z.infer<typeof GenerateGoalTipInputSchema>;

const GenerateGoalTipOutputSchema = z.object({
  tip: z.string().describe('A motivational and actionable tip to help the user achieve their goal.'),
});
export type GenerateGoalTipOutput = z.infer<typeof GenerateGoalTipOutputSchema>;

export async function generateGoalTip(
  input: GenerateGoalTipInput
): Promise<GenerateGoalTipOutput> {
  return generateGoalTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateGoalTipPrompt',
  input: {schema: GenerateGoalTipInputSchema},
  output: {schema: GenerateGoalTipOutputSchema},
  prompt: `You are a motivational coach for a mobile app called SALOOK360.

  Generate a concise, actionable, and inspiring tip to help a user stay on track with their monthly goal.
  The tip should be no more than two sentences. It should be directly related to their stated goal.

  User's Goal: {{{goal}}}

  VERY IMPORTANT: Generate the response in the following language: {{{language}}}.

  Motivational Tip:`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const generateGoalTipFlow = ai.defineFlow(
  {
    name: 'generateGoalTipFlow',
    inputSchema: GenerateGoalTipInputSchema,
    outputSchema: GenerateGoalTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
