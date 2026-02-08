import { Suspense } from "react";
import { SearchResults } from "./components/SearchResults";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Loader } from "lucide-react";

export default function SearchResultsPage({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const query = typeof searchParams.q === 'string' ? searchParams.q : '';

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">
          Search Results
        </h1>
        {query && <p className="mt-2 text-lg text-muted-foreground">Showing results for: "{query}"</p>}
      </header>
      <Suspense fallback={<LoadingState />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function LoadingState() {
    return (
        <div>
            <Card className="mb-8">
                <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </CardContent>
            </Card>

            <div className="space-y-4">
                <h2 className="text-2xl font-headline font-bold">Relevant Hadiths</h2>
                <Card>
                    <CardContent className="p-6 space-y-4">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <div className="flex justify-between">
                            <Skeleton className="h-4 w-1/4" />
                            <Skeleton className="h-4 w-1/4" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 space-y-4">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <div className="flex justify-between">
                            <Skeleton className="h-4 w-1/4" />
                            <Skeleton className="h-4 w-1/4" />
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="text-center my-16">
                <div className="flex justify-center items-center gap-4">
                    <Loader className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-lg text-muted-foreground font-reading italic">"The seeking of knowledge is obligatory for every Muslim."</p>
                </div>
            </div>
        </div>
    );
}
