import { resources } from "@/data/resources";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Route, BookCopy, Video, FileText, BookOpen } from "lucide-react";

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Learning Resources
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Deepen your understanding with our curated collections, lectures, and study materials.
        </p>
      </header>
      
      <Tabs defaultValue="paths" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="paths"><Route className="mr-2 h-4 w-4"/> Learning Paths</TabsTrigger>
          <TabsTrigger value="collections"><BookCopy className="mr-2 h-4 w-4"/> Collections</TabsTrigger>
          <TabsTrigger value="videos"><Video className="mr-2 h-4 w-4"/> Video Lectures</TabsTrigger>
          <TabsTrigger value="readings"><FileText className="mr-2 h-4 w-4"/> Reading Materials</TabsTrigger>
          <TabsTrigger value="glossary"><BookOpen className="mr-2 h-4 w-4"/> Glossary</TabsTrigger>
        </TabsList>
        
        <TabsContent value="paths" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.learningPaths.map(path => (
                    <Card key={path.id}>
                        <CardHeader>
                            <CardTitle>{path.title}</CardTitle>
                            <CardDescription>{path.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Level: {path.level}</p>
                            <p className="text-sm text-muted-foreground">Modules: {path.moduleCount}</p>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Start Path</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </TabsContent>

        <TabsContent value="collections" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
                {resources.collections.map(collection => (
                    <Card key={collection.id}>
                        <CardHeader>
                            <CardTitle>{collection.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="font-reading">{collection.description}</p>
                        </CardContent>
                        <CardFooter>
                             <p className="text-sm text-muted-foreground">Total Hadiths: {collection.hadithCount}</p>
                        </CardFooter>
                    </Card>
                ))}
        </TabsContent>

        <TabsContent value="videos" className="mt-8">
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.videoLectures.map(video => {
                    const thumbnail = PlaceHolderImages.find(img => img.id === video.thumbnailId);
                    return (
                        <Card key={video.id} className="overflow-hidden">
                             <div className="relative aspect-video">
                                <Image 
                                    src={thumbnail?.imageUrl || ''} 
                                    alt={video.title} 
                                    layout="fill"
                                    objectFit="cover"
                                    data-ai-hint={thumbnail?.imageHint}
                                />
                             </div>
                            <CardHeader>
                                <CardTitle className="truncate">{video.title}</CardTitle>
                                <CardDescription>by {video.speaker}</CardDescription>
                            </CardHeader>
                            <CardFooter>
                                <Button variant="secondary" className="w-full" asChild>
                                    <Link href={video.url} target="_blank">Watch Now</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </TabsContent>

        <TabsContent value="readings" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
                {resources.readingMaterials.map(material => (
                    <Card key={material.id}>
                        <CardHeader>
                            <CardTitle>{material.title}</CardTitle>
                            <CardDescription>by {material.author}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="font-reading line-clamp-3">{material.summary}</p>
                        </CardContent>
                        <CardFooter>
                             <Button variant="outline" asChild>
                                <Link href={material.url} target="_blank">Read Article</Link>
                             </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </TabsContent>

        <TabsContent value="glossary" className="mt-8">
             <Accordion type="single" collapsible className="w-full">
                {resources.glossary.map(term => (
                    <AccordionItem value={term.term} key={term.term}>
                        <AccordionTrigger className="text-lg">{term.term} <span className="text-base text-muted-foreground ml-2 font-arabic">({term.arabic})</span></AccordionTrigger>
                        <AccordionContent className="font-reading text-base px-2">
                           {term.definition}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </TabsContent>
      </Tabs>
    </div>
  );
}
