import { user } from "@/data/users";
import { hadiths } from "@/data/hadiths";
import { topics } from "@/data/topics";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bookmark, History, BookCopy, Star, Edit, ListChecks } from "lucide-react";
import Link from "next/link";
import { StudyPlanCard } from "@/components/shared/study-plan-card";
import { ArabicTextBlock } from "@/components/shared/arabic-text-block";

export default function LibraryPage() {
  const savedHadiths = hadiths.filter(h => user.savedHadiths.includes(h.id));
  const recommendedHadiths = hadiths.filter(h => user.recommendations.includes(h.id));

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          My Library
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your personal space for learning, reflection, and growth.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Tabs defaultValue="saved">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="saved"><Bookmark className="mr-2 h-4 w-4"/> Saved Hadiths</TabsTrigger>
              <TabsTrigger value="activity"><History className="mr-2 h-4 w-4"/> Recent Activity</TabsTrigger>
              <TabsTrigger value="notes"><Edit className="mr-2 h-4 w-4"/> My Notes</TabsTrigger>
            </TabsList>

            <TabsContent value="saved" className="mt-6 space-y-4">
              {savedHadiths.map(hadith => (
                <Card key={hadith.id}>
                  <CardContent className="p-4">
                    <ArabicTextBlock text={hadith.arabicText} className="mb-2 text-right" />
                    <p className="font-reading text-muted-foreground italic mb-2">
                      "{hadith.translation.split('.').slice(0, 1).join('.')}."
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">{hadith.source}</span>
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={`/results/${hadith.id}`}>Read More</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {savedHadiths.length === 0 && <p className="text-muted-foreground text-center py-8">You haven't saved any Hadiths yet.</p>}
            </TabsContent>

            <TabsContent value="activity" className="mt-6">
              <Card>
                <CardContent className="p-6 space-y-4">
                  {user.recentActivity.map((activity, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-secondary rounded-full">
                          <History className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <div>
                          <p>{activity.action}</p>
                          <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                        </div>
                      </div>
                      {index < user.recentActivity.length - 1 && <Separator className="my-4" />}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="notes" className="mt-6">
              <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">You don't have any notes yet.</p>
                <Button variant="link" className="mt-2">Start taking notes on a Hadith</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ListChecks /> Progress Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Topics Explored</span>
                  <span className="text-sm font-medium text-muted-foreground">{user.learningProgress.topicsExplored} / {topics.length}</span>
                </div>
                <Progress value={(user.learningProgress.topicsExplored / topics.length) * 100} />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Hadiths Read</span>
                  <span className="text-sm font-medium text-muted-foreground">{user.learningProgress.hadithsRead} / {hadiths.length}</span>
                </div>
                <Progress value={(user.learningProgress.hadithsRead / hadiths.length) * 100} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BookCopy /> My Study Plans</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {user.studyPlans.map(plan => (
                <StudyPlanCard key={plan.id} plan={plan} />
              ))}
              <Button variant="outline" className="w-full">Create New Study Plan</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Star /> Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recommendedHadiths.map(hadith => (
                 <Link href={`/results/${hadith.id}`} key={hadith.id} className="block p-2 rounded-md hover:bg-secondary">
                    <p className="font-semibold truncate">{hadith.translation.split('.').slice(0, 1).join('.')}."</p>
                    <p className="text-sm text-muted-foreground">{hadith.source}</p>
                 </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
