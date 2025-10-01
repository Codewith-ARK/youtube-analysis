import { YoutubeForm } from '@/app/(components)/youtube-form';
import { Logo } from '@/components/logo';
import { Github } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex justify-between items-center">
        <Logo />
        <a
          href="https://github.com/firebase/genkit-nextjs-shadcn-starter"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View source on GitHub"
        >
          <Github className="h-6 w-6 text-foreground/80 hover:text-foreground transition-colors" />
        </a>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-4 text-center">
        <div className="max-w-2xl w-full">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-foreground">
            Unlock Insights from YouTube Comments
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground">
            Paste a YouTube video link to get an AI-powered summary, sentiment
            analysis, and topic clusters.
          </p>
          <div className="mt-8 max-w-xl mx-auto">
            <YoutubeForm />
          </div>
        </div>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        Powered by AI. Built with Next.js and Firebase.
      </footer>
    </div>
  );
}
