'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the sentiment of YouTube comments.
 *
 * It includes:
 * - analyzeCommentSentiment: A function to orchestrate the sentiment analysis process.
 * - AnalyzeCommentSentimentInput: The input type for the analyzeCommentSentiment function.
 * - AnalyzeCommentSentimentOutput: The output type for the analyzeCommentSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCommentSentimentInputSchema = z.object({
  comments: z
    .array(z.string())
    .describe('An array of YouTube comments to analyze.'),
});
export type AnalyzeCommentSentimentInput = z.infer<
  typeof AnalyzeCommentSentimentInputSchema
>;

const SentimentBreakdownSchema = z.object({
  positive: z.number().describe('Percentage of positive comments.'),
  negative: z.number().describe('Percentage of negative comments.'),
  neutral: z.number().describe('Percentage of neutral comments.'),
});

const AnalyzeCommentSentimentOutputSchema = z.object({
  sentimentBreakdown: SentimentBreakdownSchema.describe(
    'Breakdown of sentiment in the comments.'
  ),
});
export type AnalyzeCommentSentimentOutput = z.infer<
  typeof AnalyzeCommentSentimentOutputSchema
>;

export async function analyzeCommentSentiment(
  input: AnalyzeCommentSentimentInput
): Promise<AnalyzeCommentSentimentOutput> {
  return analyzeCommentSentimentFlow(input);
}

const analyzeCommentSentimentPrompt = ai.definePrompt({
  name: 'analyzeCommentSentimentPrompt',
  input: {schema: AnalyzeCommentSentimentInputSchema},
  output: {schema: AnalyzeCommentSentimentOutputSchema},
  prompt: `Analyze the sentiment of the following YouTube comments and provide a breakdown of positive, negative, and neutral sentiments in percentages.

Comments:
{{#each comments}}- {{{this}}}
{{/each}}

Ensure that the output is a JSON object conforming to the following schema:
${JSON.stringify(AnalyzeCommentSentimentOutputSchema.shape, null, 2)}`,
});

const analyzeCommentSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeCommentSentimentFlow',
    inputSchema: AnalyzeCommentSentimentInputSchema,
    outputSchema: AnalyzeCommentSentimentOutputSchema,
  },
  async input => {
    const {output} = await analyzeCommentSentimentPrompt(input);
    return output!;
  }
);
