
// src/ai/flows/generate-sunnah-tip.ts
'use server';

/**
 * @fileOverview Generates a daily Sunnah tip using Genkit.
 *
 * - generateSunnahTip - A function that generates a Sunnah tip.
 * - GenerateSunnahTipInput - The input type for the generateSunnahTip function (empty object).
 * - GenerateSunnahTipOutput - The return type for the generateSunnahTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSunnahTipInputSchema = z.object({
    language: z.string().describe('The language to generate the tip in (e.g., "English", "Arabic", "Urdu").'),
});
export type GenerateSunnahTipInput = z.infer<typeof GenerateSunnahTipInputSchema>;

const GenerateSunnahTipOutputSchema = z.object({
  tip: z.string().describe('A daily Sunnah tip.'),
});
export type GenerateSunnahTipOutput = z.infer<typeof GenerateSunnahTipOutputSchema>;

export async function generateSunnahTip(
  input: GenerateSunnahTipInput
): Promise<GenerateSunnahTipOutput> {
  return generateSunnahTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSunnahTipPrompt',
  input: {schema: GenerateSunnahTipInputSchema},
  output: {schema: GenerateSunnahTipOutputSchema},
  prompt: `You are an Islamic scholar providing daily Sunnah tips.

  Generate a concise and inspirational Sunnah tip that users can apply to their daily lives.
  The tip should be no more than two sentences.
  Focus on actions and teachings from the Sunnah (the practices and traditions of the Prophet Muhammad, peace be upon him).
  For example, focus on kindness to neighbors, the importance of prayer, or the value of honesty.
  The user's current focus is: {{focusPreference}}.

  VERY IMPORTANT: Generate the response in the following language: {{{language}}}.

  Tip:`,config: {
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

const generateSunnahTipFlow = ai.defineFlow(
  {
    name: 'generateSunnahTipFlow',
    inputSchema: GenerateSunnahTipInputSchema,
    outputSchema: GenerateSunnahTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
