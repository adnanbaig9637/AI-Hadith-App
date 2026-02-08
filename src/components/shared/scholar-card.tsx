import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Scholar } from "@/data/scholars";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle, Languages, MessageSquare } from "lucide-react";

interface ScholarCardProps {
  scholar: Scholar;
}

export function ScholarCard({ scholar }: ScholarCardProps) {
  const avatar = PlaceHolderImages.find(img => img.id === scholar.avatarId);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarImage src={avatar?.imageUrl} alt={scholar.name} data-ai-hint={avatar?.imageHint} />
          <AvatarFallback>{scholar.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="font-headline text-2xl">{scholar.name}</CardTitle>
          <CardDescription>{scholar.qualification}</CardDescription>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">
                <CheckCircle className="h-3 w-3 mr-1"/> Verified
            </Badge>
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                Fast Response
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div>
            <h4 className="font-semibold text-sm mb-2">Expertise</h4>
            <div className="flex flex-wrap gap-2">
                {scholar.expertise.map(area => (
                    <Badge key={area} variant="outline">{area}</Badge>
                ))}
            </div>
        </div>
         <div className="mt-4">
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-1"><Languages className="h-4 w-4"/> Languages</h4>
            <p className="text-sm text-muted-foreground">{scholar.languages.join(', ')}</p>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">
            <MessageSquare className="mr-2 h-4 w-4" /> Submit Question
        </Button>
      </CardFooter>
    </Card>
  );
}
