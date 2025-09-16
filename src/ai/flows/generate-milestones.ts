
'use server';

/**
 * @fileOverview Generates milestones for a given goal.
 *
 * - generateMilestones - A function that generates milestones for a goal.
 * - GenerateMilestonesInput - The input type for the generateMilestones function.
 * - GenerateMilestonesOutput - The return type for the generateMilestones function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMilestonesInputSchema = z.object({
    goal: z.string().describe("The user's monthly goal."),
});
export type GenerateMilestonesInput = z.infer<typeof GenerateMilestonesInputSchema>;

const GenerateMilestonesOutputSchema = z.object({
  milestones: z.array(z.string()).describe('A list of 3-5 actionable milestones to achieve the goal.'),
});
export type GenerateMilestonesOutput = z.infer<typeof GenerateMilestonesOutputSchema>;

export async function generateMilestones(
  input: GenerateMilestonesInput
): Promise<GenerateMilestonesOutput> {
  return generateMilestonesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMilestonesPrompt',
  input: {schema: GenerateMilestonesInputSchema},
  output: {schema: GenerateMilestonesOutputSchema},
  prompt: `You are a motivational coach for a mobile app called SALOOK360.

  A user has set a monthly goal. Break down their goal into 3-5 actionable and achievable milestones.
  The milestones should be concise and clear steps that will help the user track their progress.

  User's Goal: {{{goal}}}

  Return the output as a JSON object with a 'milestones' array of strings.`,
});

const generateMilestonesFlow = ai.defineFlow(
  {
    name: 'generateMilestonesFlow',
    inputSchema: GenerateMilestonesInputSchema,
    outputSchema: GenerateMilestonesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
