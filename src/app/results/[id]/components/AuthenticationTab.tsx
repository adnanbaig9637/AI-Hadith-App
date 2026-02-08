import type { Hadith } from "@/data/hadiths";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import { ChainOfNarrationTree } from "./ChainOfNarrationTree";

interface AuthenticationTabProps {
  hadith: Hadith;
}

export function AuthenticationTab({ hadith }: AuthenticationTabProps) {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
             <CardTitle className="font-headline flex items-center gap-2"><CheckCircle className="text-green-500" /> Authenticity</CardTitle>
             <Badge className="text-lg px-4 py-1 bg-accent text-accent-foreground">{hadith.authenticity}</Badge>
          </div>
        </CardHeader>
        <CardContent>
            <p className="font-reading text-muted-foreground">
                This hadith is classified as <strong>{hadith.authenticity}</strong>, which means it has met the rigorous criteria set by classical hadith scholars for authenticity and reliability.
            </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Chain of Narration (Isnad)</CardTitle>
        </CardHeader>
        <CardContent>
          <ChainOfNarrationTree chain={hadith.chainOfNarration} />
        </CardContent>
      </Card>
    </div>
  );
}
