'use server';

/**
 * @fileOverview A flow that summarizes YouTube video comments.
 *
 * - summarizeYouTubeComments - A function that takes a list of comments and returns a summary.
 * - SummarizeYouTubeCommentsInput - The input type for the summarizeYouTubeComments function.
 * - SummarizeYouTubeCommentsOutput - The return type for the summarizeYouTubeComments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeYouTubeCommentsInputSchema = z.object({
  comments: z.array(z.string()).describe('A list of YouTube comments to summarize.'),
});
export type SummarizeYouTubeCommentsInput = z.infer<typeof SummarizeYouTubeCommentsInputSchema>;

const SummarizeYouTubeCommentsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the YouTube comments.'),
});
export type SummarizeYouTubeCommentsOutput = z.infer<typeof SummarizeYouTubeCommentsOutputSchema>;

export async function summarizeYouTubeComments(input: SummarizeYouTubeCommentsInput): Promise<SummarizeYouTubeCommentsOutput> {
  return summarizeYouTubeCommentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeYouTubeCommentsPrompt',
  input: {schema: SummarizeYouTubeCommentsInputSchema},
  output: {schema: SummarizeYouTubeCommentsOutputSchema},
  prompt: `You are an AI that summarizes YouTube comments.

  Summarize the following comments into a concise summary:

  {{#each comments}}
  - {{{this}}}
  {{/each}}
  `,
});

const summarizeYouTubeCommentsFlow = ai.defineFlow(
  {
    name: 'summarizeYouTubeCommentsFlow',
    inputSchema: SummarizeYouTubeCommentsInputSchema,
    outputSchema: SummarizeYouTubeCommentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
