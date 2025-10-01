import { Youtube } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <Youtube className="h-8 w-8 text-primary" />
      <h1 className="font-headline text-2xl font-bold tracking-tighter text-foreground">
        Tube Insights
      </h1>
    </div>
  );
}
