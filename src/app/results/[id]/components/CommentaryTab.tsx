import type { Hadith } from "@/data/hadiths";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface CommentaryTabProps {
  hadith: Hadith;
}

export function CommentaryTab({ hadith }: CommentaryTabProps) {
  return (
    <div className="space-y-6">
      {hadith.scholarComments.map((comment, index) => (
        <div key={index}>
            <div className="mb-4">
                <h3 className="font-semibold text-lg">{comment.scholar}</h3>
                <p className="font-reading text-lg text-foreground/80 mt-2">"{comment.comment}"</p>
            </div>
            {index < hadith.scholarComments.length - 1 && <Separator />}
        </div>
      ))}
       {hadith.scholarComments.length === 0 && (
         <Card className="text-center py-12">
           <CardContent>
             <p className="text-muted-foreground">No scholarly commentary is available for this Hadith at the moment.</p>
           </CardContent>
         </Card>
      )}
    </div>
  );
}
