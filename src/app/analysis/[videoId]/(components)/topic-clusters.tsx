"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import type { ClusterCommentTopicsOutput } from '@/ai/flows/cluster-comment-topics';
import { MessageSquareQuote, Shapes } from 'lucide-react';

type TopicClustersProps = {
  clusters: ClusterCommentTopicsOutput;
};

type Cluster = ClusterCommentTopicsOutput[0];

export function TopicClusters({ clusters }: TopicClustersProps) {
  const [selectedCluster, setSelectedCluster] = useState<Cluster | null>(null);

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Shapes className="h-6 w-6 text-muted-foreground" />
            <div>
              <CardTitle className="font-headline">Topic Clusters</CardTitle>
              <CardDescription>
                Key themes detected in the comments.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {clusters.map((cluster) => (
            <Card key={cluster.topic} className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start gap-2">
                  <CardTitle className="text-base font-semibold">
                    {cluster.topic}
                  </CardTitle>
                  <Badge variant="secondary" className="shrink-0">
                    {cluster.percentage.toFixed(0)}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-2">
                  {cluster.comments.slice(0, 2).map((comment, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <MessageSquareQuote className="h-4 w-4 text-muted-foreground mt-1 shrink-0" />
                      <p className="text-sm text-muted-foreground italic line-clamp-2">
                        "{comment}"
                      </p>
                    </div>
                  ))}
                  {cluster.comments.length > 2 && (
                    <p className="text-xs text-center text-muted-foreground/80 pt-2">
                      ... and {cluster.comments.length - 2} more
                    </p>
                  )}
                   {cluster.comments.length === 0 && (
                    <p className="text-sm text-center text-muted-foreground/80 pt-2">
                      No comments found for this topic.
                    </p>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedCluster(cluster)}
                  disabled={cluster.comments.length === 0}
                >
                  View All ({cluster.comments.length}) Comments
                </Button>
              </CardFooter>
            </Card>
          ))}
        </CardContent>
      </Card>

      {selectedCluster && (
        <Dialog
          open={!!selectedCluster}
          onOpenChange={(isOpen) => !isOpen && setSelectedCluster(null)}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-headline">
                {selectedCluster.topic}
              </DialogTitle>
              <DialogDescription>
                {selectedCluster.comments.length} comments related to this
                topic.
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-[60vh] pr-4">
              <div className="space-y-4">
                {selectedCluster.comments.map((comment, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg"
                  >
                    <MessageSquareQuote className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-foreground">{comment}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
