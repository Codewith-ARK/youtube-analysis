"use client";

import { TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { AnalyzeCommentSentimentOutput } from '@/ai/flows/analyze-comment-sentiment';

type SentimentChartProps = {
  sentiment: AnalyzeCommentSentimentOutput['sentimentBreakdown'];
};

const COLORS = {
  positive: 'hsl(var(--chart-2))',
  negative: 'hsl(var(--chart-3))',
  neutral: 'hsl(var(--chart-4))',
};

export function SentimentChart({ sentiment }: SentimentChartProps) {
  const data = [
    {
      name: 'Positive',
      value: sentiment.positive,
      fill: COLORS.positive,
      icon: TrendingUp,
    },
    {
      name: 'Negative',
      value: sentiment.negative,
      fill: COLORS.negative,
      icon: TrendingDown,
    },
    {
      name: 'Neutral',
      value: sentiment.neutral,
      fill: COLORS.neutral,
      icon: Minus,
    },
  ];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Sentiment Analysis</CardTitle>
        <CardDescription>Breakdown of comment sentiment.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col md:flex-row items-center gap-6">
        <div className="w-full h-48 md:h-full md:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--background))',
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
                formatter={(value: number) => `${value.toFixed(1)}%`}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={60}
                paddingAngle={5}
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="w-full md:w-1/2 space-y-4">
          {data.map((entry) => (
            <div key={entry.name} className="flex items-center">
              <entry.icon
                className="h-5 w-5 mr-3"
                style={{ color: entry.fill }}
              />
              <div className="flex-1">
                <p className="text-sm font-medium">{entry.name}</p>
              </div>
              <div className="font-semibold">{entry.value.toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
