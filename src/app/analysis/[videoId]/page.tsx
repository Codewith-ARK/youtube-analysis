import { analyzeCommentSentiment } from '@/ai/flows/analyze-comment-sentiment';
import { clusterCommentTopics } from '@/ai/flows/cluster-comment-topics';
import { summarizeYouTubeComments } from '@/ai/flows/summarize-youtube-comments';
import { mockComments } from '@/lib/mock-data';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { SummaryCard } from './(components)/summary-card';
import { SentimentChart } from './(components)/sentiment-chart';
import { TopicClusters } from './(components)/topic-clusters';
import {
  Card,
  CardDescription,
  CardTitle,
} from '@/components/ui/card';

type AnalysisPageProps = {
  params: {
    videoId: string;
  };
};

export default async function AnalysisPage({ params }: AnalysisPageProps) {
  const { videoId } = params;

  // In a real app, you'd fetch comments here based on videoId.
  // For this demo, we use mock data.
  const comments = mockComments;

  try {
    const [summaryResult, sentimentResult, clustersResult] = await Promise.all([
      summarizeYouTubeComments({ comments }),
      analyzeCommentSentiment({ comments }),
      clusterCommentTopics({ comments }),
    ]);

    return (
      <div className="flex flex-col min-h-screen">
        <header className="p-4 flex justify-between items-center border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
          <Logo />
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Analyze Another Video
            </Link>
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Card className="mb-8 overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3 bg-black">
                  <Image
                    alt="YouTube Video Thumbnail"
                    className="object-cover h-full w-full"
                    data-ai-hint="youtube thumbnail"
                    height={270}
                    src={`https://picsum.photos/seed/${videoId}/480/270`}
                    width={480}
                  />
                </div>
                <div className="p-6 md:w-2/3 flex flex-col justify-center">
                  <CardTitle className="font-headline text-2xl">
                    Analysis for YouTube Video
                  </CardTitle>
                  <CardDescription className="mt-2 break-all">
                    Video ID: {videoId}
                  </CardDescription>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Below is the AI-generated analysis based on the top comments
                    for this video. Explore the summary, sentiment breakdown, and
                    key discussion topics identified by the AI.
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <SummaryCard summary={summaryResult.summary} />
              </div>
              <div className="lg:col-span-2">
                <SentimentChart sentiment={sentimentResult.sentimentBreakdown} />
              </div>
              <div className="lg:col-span-3">
                <TopicClusters clusters={clustersResult} />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('AI analysis failed:', error);
    return (
       <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <h1 className="font-headline text-3xl mb-4">Analysis Failed</h1>
        <p className="text-muted-foreground mb-8">There was an error generating the analysis. This might be due to API limits or a backend issue.</p>
        <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Try Another Video
            </Link>
          </Button>
       </div>
    )
  }
}
