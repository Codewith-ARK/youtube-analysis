import { config } from 'dotenv';
config();

import '@/ai/flows/cluster-comment-topics.ts';
import '@/ai/flows/summarize-youtube-comments.ts';
import '@/ai/flows/analyze-comment-sentiment.ts';