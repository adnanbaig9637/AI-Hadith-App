import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArabicTextBlock } from "./arabic-text-block";
import type { Hadith } from "@/data/hadiths";

interface HadithCardProps {
  hadith: Hadith;
  className?: string;
}

export function HadithCard({ hadith, className }: HadithCardProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <ArabicTextBlock text={hadith.arabicText} className="text-right" />
      </CardHeader>
      <CardContent>
        <p className="font-reading text-lg italic text-foreground/80">
          "{hadith.translation}"
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div>
          <span className="font-semibold">{hadith.source}</span>,{" "}
          <span className="text-sm text-muted-foreground">{hadith.reference}</span>
        </div>
        <div className="flex items-center gap-2">
            <Badge variant={hadith.authenticity === "Sahih" ? "default" : "secondary"} className="bg-accent/20 text-accent-foreground">
                {hadith.authenticity}
            </Badge>
            <Button asChild variant="ghost">
                <Link href={`/results/${hadith.id}`}>Read more</Link>
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
