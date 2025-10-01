'use server';

/**
 * @fileOverview A flow to cluster YouTube comments into themes or topics.
 *
 * - clusterCommentTopics - A function that clusters comments into topics.
 * - ClusterCommentTopicsInput - The input type for the clusterCommentTopics function.
 * - ClusterCommentTopicsOutput - The return type for the clusterCommentTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClusterCommentTopicsInputSchema = z.object({
  comments: z.array(z.string()).describe('An array of YouTube comments to cluster.'),
});
export type ClusterCommentTopicsInput = z.infer<
  typeof ClusterCommentTopicsInputSchema
>;

const ClusterCommentTopicsOutputSchema = z.array(z.object({
  topic: z.string().describe('The topic or theme of the cluster.'),
  comments: z.array(z.string()).describe('The comments belonging to this cluster.'),
  percentage: z.number().describe('The percentage of comments belonging to this cluster.')
})).describe('An array of comment clusters, each with a topic and associated comments.');
export type ClusterCommentTopicsOutput = z.infer<
  typeof ClusterCommentTopicsOutputSchema
>;

export async function clusterCommentTopics(
  input: ClusterCommentTopicsInput
): Promise<ClusterCommentTopicsOutput> {
  return clusterCommentTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'clusterCommentTopicsPrompt',
  input: {schema: ClusterCommentTopicsInputSchema},
  output: {schema: ClusterCommentTopicsOutputSchema},
  prompt: `You are an expert in analyzing YouTube comments and identifying common themes.

  Given a list of comments, group them into clusters based on their topics.
  Provide a short summary for each cluster describing the main theme.
  Also provide the percentage of comments for each cluster.

  Comments:
  {{#each comments}}- {{{this}}}
  {{/each}}`,
});

const clusterCommentTopicsFlow = ai.defineFlow(
  {
    name: 'clusterCommentTopicsFlow',
    inputSchema: ClusterCommentTopicsInputSchema,
    outputSchema: ClusterCommentTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
