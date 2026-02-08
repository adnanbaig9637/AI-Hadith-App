'use server';

/**
 * @fileOverview This file defines a Genkit flow for summarizing a Hadith and providing a relevance percentage.
 *
 * - summarizeHadith - A function that takes a Hadith text as input and returns a summary and relevance score.
 * - SummarizeHadithInput - The input type for the summarizeHadith function.
 * - SummarizeHadithOutput - The return type for the summarizeHadith function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHadithInputSchema = z.object({
  hadithText: z.string().describe('The text of the Hadith to summarize.'),
});
export type SummarizeHadithInput = z.infer<typeof SummarizeHadithInputSchema>;

const SummarizeHadithOutputSchema = z.object({
  summary: z.string().describe('A short summary of the Hadith.'),
  relevance: z.number().describe('A percentage indicating the relevance of the summary to the Hadith text.'),
});
export type SummarizeHadithOutput = z.infer<typeof SummarizeHadithOutputSchema>;

export async function summarizeHadith(input: SummarizeHadithInput): Promise<SummarizeHadithOutput> {
  return summarizeHadithFlow(input);
}

const summarizeHadithPrompt = ai.definePrompt({
  name: 'summarizeHadithPrompt',
  input: {schema: SummarizeHadithInputSchema},
  output: {schema: SummarizeHadithOutputSchema},
  prompt: `You are an AI assistant specializing in summarizing Hadiths.

  Given the following Hadith text, provide a short summary and a relevance percentage indicating how well the summary captures the main points of the Hadith.

  Hadith Text: {{{hadithText}}}

  Summary:
  Relevance:`, // The model should generate the summary and relevance score
});

const summarizeHadithFlow = ai.defineFlow(
  {
    name: 'summarizeHadithFlow',
    inputSchema: SummarizeHadithInputSchema,
    outputSchema: SummarizeHadithOutputSchema,
  },
  async input => {
    const {output} = await summarizeHadithPrompt(input);
    return output!;
  }
);

