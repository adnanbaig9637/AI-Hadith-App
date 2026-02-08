import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";
import type { Hadith } from "@/data/hadiths";

interface SummaryCardProps {
    hadith: Hadith;
}

export function SummaryCard({ hadith }: SummaryCardProps) {
  return (
    <Card className="bg-card">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline text-2xl">Quick Summary</CardTitle>
                <CardDescription>AI-generated answer based on the Hadith</CardDescription>
            </div>
            <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-sm">Relevance: {hadith.summary.relevance}%</Badge>
                <Button variant="ghost" size="sm"><Languages className="mr-2 h-4 w-4" /> EN</Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="font-reading text-lg text-foreground/90">
          {hadith.summary.answer}
        </p>
      </CardContent>
    </Card>
  );
}
