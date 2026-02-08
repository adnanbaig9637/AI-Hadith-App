import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import type { Topic } from "@/data/topics";
import { ArabicTextBlock } from "./arabic-text-block";

interface TopicCardProps {
  topic: Topic;
}

export function TopicCard({ topic }: TopicCardProps) {
  // @ts-ignore
  const Icon = LucideIcons[topic.icon] || LucideIcons.BookOpen;

  return (
    <Link href={`/topics/${topic.id}`}>
      <Card className="h-full flex flex-col hover:border-primary hover:shadow-lg transition-all duration-300">
        <CardHeader className="flex-row items-center gap-4">
          <div className="p-3 bg-accent/20 rounded-lg">
            <Icon className="h-6 w-6 text-accent-foreground" />
          </div>
          <div>
            <CardTitle className="font-headline">{topic.title}</CardTitle>
            <ArabicTextBlock text={topic.arabicTitle} className="text-lg" />
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>
            {topic.subtopics.slice(0, 3).join(', ')}{topic.subtopics.length > 3 ? '...' : ''}
          </CardDescription>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">{topic.hadithCount} Hadiths</p>
        </CardFooter>
      </Card>
    </Link>
  );
}
