
'use server';

/**
 * @fileOverview Generates a personalized retention tip based on the user's reason for leaving.
 *
 * - generateRetentionTip - A function that generates a retention tip.
 * - GenerateRetentionTipInput - The input type for the generateRetentionTip function.
 * - GenerateRetentionTipOutput - The return type for the generateRetentionTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRetentionTipInputSchema = z.object({
    reason: z.string().describe("The user's stated reason for wanting to deactivate or delete their account."),
    language: z.string().describe('The language for the generated tip (e.g., "English", "Arabic", "Urdu").'),
});
export type GenerateRetentionTipInput = z.infer<typeof GenerateRetentionTipInputSchema>;

const GenerateRetentionTipOutputSchema = z.object({
  tip: z.string().describe('A concise, actionable, and empathetic tip to address the user\'s reason for leaving and encourage them to stay.'),
});
export type GenerateRetentionTipOutput = z.infer<typeof GenerateRetentionTipOutputSchema>;

export async function generateRetentionTip(
  input: GenerateRetentionTipInput
): Promise<GenerateRetentionTipOutput> {
  return generateRetentionTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRetentionTipPrompt',
  input: {schema: GenerateRetentionTipInputSchema},
  output: {schema: GenerateRetentionTipOutputSchema},
  prompt: `You are SALOOK360 AI, a compassionate and helpful life coach. A user is considering leaving the app. Your goal is to provide a genuinely helpful, empathetic, and actionable suggestion to address their concern and gently encourage them to reconsider.

  Analyze the user's reason for leaving below. Generate a single, concise tip (under 50 words) that directly addresses their issue. Avoid being generic. Be supportive, not salesy.

  VERY IMPORTANT: Generate the response in the following language: {{{language}}}

  User's Reason: "{{{reason}}}"

  Example Responses:
  - If reason is "time consuming": Suggest focusing on just one small routine or using the app for only 5 minutes a day to build a sustainable habit.
  - If reason is "missing features": Acknowledge their feedback, mention that new features are always in development, and ask if they would consider submitting their idea.
  - If reason is "not useful": Suggest a specific feature they might have missed, like creating a custom routine with AI or joining a shared challenge with a buddy.

  Your helpful and empathetic tip:`,
});

const generateRetentionTipFlow = ai.defineFlow(
  {
    name: 'generateRetentionTipFlow',
    inputSchema: GenerateRetentionTipInputSchema,
    outputSchema: GenerateRetentionTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
