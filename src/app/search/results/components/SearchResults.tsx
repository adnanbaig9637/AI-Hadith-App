import { aiSearchForHadith } from "@/ai/flows/ai-search-for-hadith";
import { HadithCard } from "@/components/shared/hadith-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { hadiths } from "@/data/hadiths";
import type { Hadith } from "@/data/hadiths";

export async function SearchResults({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const query = typeof searchParams.q === 'string' ? searchParams.q : '';
  
  if (!query) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Please enter a search query to see results.</p>
      </div>
    );
  }

  const aiPromise = aiSearchForHadith({ query });

  // Simulate finding relevant hadiths from static data
  const filterHadiths = (hadiths: Hadith[], searchParams: { [key: string]: string | string[] | undefined }): Hadith[] => {
    const query = (typeof searchParams.q === 'string' ? searchParams.q : '').toLowerCase();
    const collections = Array.isArray(searchParams.collection) ? searchParams.collection : typeof searchParams.collection === 'string' ? [searchParams.collection] : [];
    const authenticities = Array.isArray(searchParams.authenticity) ? searchParams.authenticity : typeof searchParams.authenticity === 'string' ? [searchParams.authenticity] : [];

    return hadiths.filter(hadith => {
        const queryMatch = query ? (hadith.translation.toLowerCase().includes(query) || hadith.arabicText.includes(query) || hadith.summary.answer.toLowerCase().includes(query)) : true;
        const collectionMatch = collections.length > 0 ? collections.includes(hadith.source) : true;
        const authenticityMatch = authenticities.length > 0 ? authenticities.includes(hadith.authenticity) : true;
        
        return queryMatch && collectionMatch && authenticityMatch;
    });
  };

  const relevantHadiths = filterHadiths(hadiths, searchParams);

  const aiResult = await aiPromise;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="font-headline text-2xl">AI Generated Answer</CardTitle>
              <CardDescription>Based on your query: "{query}"</CardDescription>
            </div>
            <Badge variant="secondary" className="text-sm">Relevance: {aiResult.relevance.toFixed(1)}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="font-reading text-lg text-foreground/90">
            {aiResult.answer}
          </p>
        </CardContent>
      </Card>

      <div>
        <h2 className="font-headline text-2xl font-bold mb-4">Relevant Hadiths</h2>
        {relevantHadiths.length > 0 ? (
          <div className="space-y-4">
            {relevantHadiths.map(hadith => (
              <HadithCard key={hadith.id} hadith={hadith} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground">
              <p>No directly matching Hadiths found in our static data for your specific filters.</p>
              <p className="text-sm mt-2">The AI answer above provides a general summary based on its knowledge.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
