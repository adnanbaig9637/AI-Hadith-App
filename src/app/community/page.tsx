import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Users, Mic, Info, Search } from "lucide-react";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { scholars } from "@/data/scholars";

const threads = [
  { id: 1, title: "Understanding the Hadith on 'Actions are by intentions'", replies: 42, author: "AhmadS", authorAvatarId: "testimonial-avatar-1", category: "Fiqh of Worship" },
  { id: 2, title: "Practical tips for implementing Sunnah in daily life?", replies: 128, author: "FatimaZ", authorAvatarId: "testimonial-avatar-2", category: "Character &amp; Ethics" },
  { id: 3, title: "Debate: The meaning of 'hand' in the context of divine attributes", replies: 78, author: "DawudR", authorAvatarId: "testimonial-avatar-3", category: "Aqeedah" },
  { id: 4, title: "Seeking recommendations for Seerah books for beginners", replies: 23, author: "LaylaB", authorAvatarId: "user-avatar", category: "Seerah" },
];

const studyGroups = [
  { id: 1, name: "Sahih al-Bukhari Weekly Reading", members: 15, topic: "Hadith Study" },
  { id: 2, name: "Arabic for Quran &amp; Sunnah", members: 28, topic: "Language" },
  { id: 3, name: "Youth Islamic Circle", members: 45, topic: "Youth" },
];

const qnaSessions = scholars.slice(0, 2).map(s => ({...s, topic: `Live Q&amp;A on ${s.expertise[0]}`}));

export default function CommunityPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Community of Knowledge
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Engage, discuss, and grow with fellow learners and scholars.
        </p>
      </header>

      <Card className="mb-12 bg-secondary/50">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Info className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline text-2xl">Community Guidelines</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Our community is a space for respectful dialogue and sincere learning. Please adhere to principles of Adab (good manners), mutual respect, and focusing on beneficial knowledge. Off-topic, disrespectful, or harmful content will be removed.
          </p>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="discussions" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-1/2 mx-auto">
          <TabsTrigger value="discussions"><MessageSquare className="mr-2 h-4 w-4"/> Discussions</TabsTrigger>
          <TabsTrigger value="groups"><Users className="mr-2 h-4 w-4"/> Study Groups</TabsTrigger>
          <TabsTrigger value="qna"><Mic className="mr-2 h-4 w-4"/> Scholar Q&amp;A</TabsTrigger>
        </TabsList>
        
        <TabsContent value="discussions" className="mt-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
              <div className="relative w-full md:w-1/2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search discussions..." className="pl-10" />
              </div>
              <Button>Start New Discussion</Button>
          </div>

          <div className="space-y-4">
            {threads.map(thread => {
              const avatar = PlaceHolderImages.find(img => img.id === thread.authorAvatarId);
              return (
                <Card key={thread.id} className="hover:bg-card/80 transition-colors">
                  <CardContent className="p-4 flex items-start gap-4">
                    <Avatar className="mt-1">
                      <AvatarImage src={avatar?.imageUrl} alt={thread.author} data-ai-hint={avatar?.imageHint} />
                      <AvatarFallback>{thread.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <Link href="#" className="font-semibold text-lg hover:text-primary transition-colors">{thread.title}</Link>
                      <div className="text-sm text-muted-foreground mt-1 flex items-center gap-2 flex-wrap">
                        <span>by {thread.author}</span>
                        <span>&bull;</span>
                        <span>{thread.replies} replies</span>
                        <span>&bull;</span>
                        <Badge variant="secondary">{thread.category}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="groups" className="mt-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studyGroups.map(group => (
              <Card key={group.id}>
                <CardHeader>
                  <CardTitle>{group.name}</CardTitle>
                  <CardDescription>{group.topic}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-muted-foreground">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{group.members} members</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Request to Join</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="qna" className="mt-8">
           <div className="grid md:grid-cols-2 gap-6">
              {qnaSessions.map(session => {
                const avatar = PlaceHolderImages.find(img => img.id === session.avatarId);
                return (
                  <Card key={session.id}>
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={avatar?.imageUrl} alt={session.name} data-ai-hint={avatar?.imageHint}/>
                          <AvatarFallback>{session.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                           <CardTitle>{session.topic}</CardTitle>
                           <CardDescription>with {session.name}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p>Join a live session to ask your questions directly to a verified scholar. Next session: Tomorrow at 8:00 PM (GMT).</p>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full">Set Reminder</Button>
                    </CardFooter>
                  </Card>
                );
              })}
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
