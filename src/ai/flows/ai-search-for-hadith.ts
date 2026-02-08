'use server';
/**
 * @fileOverview An AI-powered Hadith search flow.
 *
 * - aiSearchForHadith - A function that handles the AI-powered Hadith search.
 * - AiSearchForHadithInput - The input type for the aiSearchForHadith function.
 * - AiSearchForHadithOutput - The return type for the aiSearchForHadith function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSearchForHadithInputSchema = z.object({
  query: z.string().describe('The user query about Hadiths.'),
});
export type AiSearchForHadithInput = z.infer<typeof AiSearchForHadithInputSchema>;

const AiSearchForHadithOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the user query.'),
  relevance: z.number().describe('The relevance score of the answer (0-1).'),
});
export type AiSearchForHadithOutput = z.infer<typeof AiSearchForHadithOutputSchema>;

export async function aiSearchForHadith(input: AiSearchForHadithInput): Promise<AiSearchForHadithOutput> {
  return aiSearchForHadithFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSearchForHadithPrompt',
  input: {schema: AiSearchForHadithInputSchema},
  output: {schema: AiSearchForHadithOutputSchema},
  prompt: `You are an expert in Islamic Hadiths. Answer the following question based on your knowledge of Hadiths.\n\nQuestion: {{{query}}}\n\nAnswer: `,
});

const aiSearchForHadithFlow = ai.defineFlow(
  {
    name: 'aiSearchForHadithFlow',
    inputSchema: AiSearchForHadithInputSchema,
    outputSchema: AiSearchForHadithOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
