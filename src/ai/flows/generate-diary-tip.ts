
'use server';

/**
 * @fileOverview Generates a motivational tip for writing in a diary.
 *
 * - generateDiaryTip - A function that generates a diary-related tip.
 * - GenerateDiaryTipInput - The input type for the generateDiaryTip function.
 * - GenerateDiaryTipOutput - The return type for the generateDiaryTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDiaryTipInputSchema = z.object({
    language: z.string().describe('The language for the generated tip (e.g., "English", "Arabic", "Urdu").'),
});
export type GenerateDiaryTipInput = z.infer<typeof GenerateDiaryTipInputSchema>;

const GenerateDiaryTipOutputSchema = z.object({
  tip: z.string().describe('A motivational and actionable tip to encourage the user to write in their diary.'),
});
export type GenerateDiaryTipOutput = z.infer<typeof GenerateDiaryTipOutputSchema>;

export async function generateDiaryTip(
  input: GenerateDiaryTipInput
): Promise<GenerateDiaryTipOutput> {
  return generateDiaryTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDiaryTipPrompt',
  input: {schema: GenerateDiaryTipInputSchema},
  output: {schema: GenerateDiaryTipOutputSchema},
  prompt: `You are a motivational coach for a mobile app called SALOOK360.

  Generate a concise, actionable, and inspiring tip to help a user get started with writing in their daily diary.
  The tip should be no more than two sentences and focus on the benefits or provide a simple prompt.
  
  VERY IMPORTANT: Generate the response in the following language: {{{language}}}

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

const generateDiaryTipFlow = ai.defineFlow(
  {
    name: 'generateDiaryTipFlow',
    inputSchema: GenerateDiaryTipInputSchema,
    outputSchema: GenerateDiaryTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
