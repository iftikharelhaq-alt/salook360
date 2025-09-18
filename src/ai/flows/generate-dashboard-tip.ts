
'use server';

/**
 * @fileOverview Generates a personalized performance tip based on user dashboard analytics.
 *
 * - generateDashboardTip - A function that generates a dashboard tip.
 * - GenerateDashboardTipInput - The input type for the generateDashboardTip function.
 * - GenerateDashboardTipOutput - The return type for the generateDashboardTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDashboardTipInputSchema = z.object({
    faith: z.number().describe("The user's performance score for the 'Faith' pillar (0-100)."),
    fitness: z.number().describe("The user's performance score for the 'Fitness' pillar (0-100)."),
    focus: z.number().describe("The user's performance score for the 'Focus' pillar (0-100)."),
    streak: z.number().describe("The user's current daily streak in days."),
    completionRate: z.number().describe("The user's overall routine completion rate (0-100)."),
    language: z.string().describe('The language for the generated tip (e.g., "English", "Arabic", "Urdu").'),
});
export type GenerateDashboardTipInput = z.infer<typeof GenerateDashboardTipInputSchema>;

const GenerateDashboardTipOutputSchema = z.object({
  tip: z.string().describe('A concise, actionable, and personalized tip based on the user\'s performance data.'),
});
export type GenerateDashboardTipOutput = z.infer<typeof GenerateDashboardTipOutputSchema>;

export async function generateDashboardTip(
  input: GenerateDashboardTipInput
): Promise<GenerateDashboardTipOutput> {
  return generateDashboardTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDashboardTipPrompt',
  input: {schema: GenerateDashboardTipInputSchema},
  output: {schema: GenerateDashboardTipOutputSchema},
  prompt: `You are SALOOK360 AI, a wise and encouraging life coach.

  Analyze the user's performance data below to identify their weakest area or a key opportunity for improvement.
  Generate a single, concise, and highly actionable tip to help them.
  The tip should be motivational and directly address the data.
  Keep it under 30 words.
  
  VERY IMPORTANT: Generate the response in the following language: {{{language}}}

  User Performance Data:
  - Faith Score: {{{faith}}}%
  - Fitness Score: {{{fitness}}}%
  - Focus Score: {{{focus}}}%
  - Current Streak: {{{streak}}} days
  - Routine Completion Rate: {{{completionRate}}}%

  Example: If Focus is the lowest score, suggest a specific 'Focus' routine. If the streak is high, give encouragement to maintain it.

  Your insightful tip:`,
});

const generateDashboardTipFlow = ai.defineFlow(
  {
    name: 'generateDashboardTipFlow',
    inputSchema: GenerateDashboardTipInputSchema,
    outputSchema: GenerateDashboardTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
