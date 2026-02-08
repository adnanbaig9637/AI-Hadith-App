import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bookmark, Share2, Flag, UserCheck } from "lucide-react";
import { FollowUpQuestions } from "./FollowUpQuestions";
import type { Hadith } from "@/data/hadiths";

interface ActionsSidebarProps {
  hadith: Hadith;
}

export function ActionsSidebar({ hadith }: ActionsSidebarProps) {
  return (
    <div className="sticky top-24 space-y-4">
      <Card>
        <CardContent className="p-4 space-y-2">
          <Button variant="outline" className="w-full justify-start">
            <Bookmark className="mr-2 h-4 w-4" /> Bookmark
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Share2 className="mr-2 h-4 w-4" /> Share
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Flag className="mr-2 h-4 w-4" /> Report Issue
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-lg">Further Steps</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
            <FollowUpQuestions hadith={hadith} />
            <Button variant="secondary" className="w-full justify-start">
                <UserCheck className="mr-2 h-4 w-4" /> Contact a scholar
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
