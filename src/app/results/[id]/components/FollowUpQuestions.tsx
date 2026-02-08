"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MessageSquare, Loader, ChevronsRight } from "lucide-react";
import type { Hadith } from "@/data/hadiths";
import { suggestFollowUpQuestions } from "@/ai/flows/suggest-follow-up-questions";

interface FollowUpQuestionsProps {
  hadith: Hadith;
}

export function FollowUpQuestions({ hadith }: FollowUpQuestionsProps) {
  const [questions, setQuestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchQuestions = async () => {
    if (questions.length > 0) return; // Don't re-fetch
    setIsLoading(true);
    setError(null);
    try {
      const result = await suggestFollowUpQuestions({
        hadithText: `${hadith.translation} (Source: ${hadith.source})`,
      });
      setQuestions(result.questions);
    } catch (e) {
      setError("Failed to generate questions. Please try again later.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog onOpenChange={(open) => open && handleFetchQuestions()}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="w-full justify-start">
          <MessageSquare className="mr-2 h-4 w-4" /> Ask a follow-up
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Suggested Follow-up Questions</DialogTitle>
          <DialogDescription>
            Explore these AI-generated questions to deepen your understanding of the Hadith.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <Loader className="h-5 w-5 animate-spin" />
              <span>Generating questions...</span>
            </div>
          )}
          {error && <p className="text-destructive text-center">{error}</p>}
          {!isLoading && !error && (
            <ul className="space-y-3">
              {questions.map((q, i) => (
                <li key={i} className="flex items-start">
                  <ChevronsRight className="h-4 w-4 mr-2 mt-1 text-accent flex-shrink-0" />
                  <span className="text-muted-foreground">{q}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
