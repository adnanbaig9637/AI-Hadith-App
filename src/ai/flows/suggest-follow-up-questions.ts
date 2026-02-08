'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting follow-up questions related to a given Hadith.
 *
 * - suggestFollowUpQuestions - A function that takes Hadith text as input and returns a list of suggested follow-up questions.
 * - SuggestFollowUpQuestionsInput - The input type for the suggestFollowUpQuestions function.
 * - SuggestFollowUpQuestionsOutput - The return type for the suggestFollowUpQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFollowUpQuestionsInputSchema = z.object({
  hadithText: z.string().describe('The text of the Hadith to generate follow-up questions for.'),
});
export type SuggestFollowUpQuestionsInput = z.infer<typeof SuggestFollowUpQuestionsInputSchema>;

const SuggestFollowUpQuestionsOutputSchema = z.object({
  questions: z.array(z.string()).describe('An array of suggested follow-up questions related to the Hadith.'),
});
export type SuggestFollowUpQuestionsOutput = z.infer<typeof SuggestFollowUpQuestionsOutputSchema>;

export async function suggestFollowUpQuestions(input: SuggestFollowUpQuestionsInput): Promise<SuggestFollowUpQuestionsOutput> {
  return suggestFollowUpQuestionsFlow(input);
}

const suggestFollowUpQuestionsPrompt = ai.definePrompt({
  name: 'suggestFollowUpQuestionsPrompt',
  input: {schema: SuggestFollowUpQuestionsInputSchema},
  output: {schema: SuggestFollowUpQuestionsOutputSchema},
  prompt: `You are an AI assistant specializing in generating follow-up questions for Hadiths.

  Given the following Hadith text, provide a list of relevant and insightful follow-up questions that would encourage deeper exploration of the topic.

  Hadith Text: {{{hadithText}}}

  Follow-up Questions:
  `,
});

const suggestFollowUpQuestionsFlow = ai.defineFlow(
  {
    name: 'suggestFollowUpQuestionsFlow',
    inputSchema: SuggestFollowUpQuestionsInputSchema,
    outputSchema: SuggestFollowUpQuestionsOutputSchema,
  },
  async input => {
    const {output} = await suggestFollowUpQuestionsPrompt(input);
    return output!;
  }
);
