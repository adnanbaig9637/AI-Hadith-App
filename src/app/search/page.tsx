import { SearchInterface } from './components/SearchInterface';

export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="text-center mb-8 max-w-4xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Search the Sunnah
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Use our intelligent search to find answers from the Prophetic traditions.
        </p>
      </header>

      <SearchInterface />
    </div>
  );
}
