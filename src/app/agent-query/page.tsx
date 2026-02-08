import { AgentSearchInterface } from './components/AgentSearchInterface';

export default function AgentQueryPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="text-center mb-8 max-w-4xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          AI Agent
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Ask your question regarding hadiths, and our AI will search for an answer.
        </p>
      </header>

      <AgentSearchInterface />
    </div>
  );
}
