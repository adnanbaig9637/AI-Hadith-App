import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Bot, Database, UserCheck, Handshake, CheckCircle2 } from 'lucide-react';
import { HadithCard } from '@/components/shared/hadith-card';
import { TopicCard } from '@/components/shared/topic-card';
import { topics } from '@/data/topics';
import { testimonials } from '@/data/testimonials';
import { hadiths } from '@/data/hadiths';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SearchForm } from '@/components/shared/search-form';

const hadithOfTheDay = hadiths[0];
const quickTopics = topics.slice(0, 4);

export default function Home() {
  const heroBgImage = PlaceHolderImages.find(img => img.id === "hero-bg");

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full bg-card py-20 md:py-32 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-5 dark:opacity-10"
          style={{ backgroundImage: `url(${heroBgImage?.imageUrl})` }}
          data-ai-hint={heroBgImage?.imageHint}
        ></div>
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight">
            Discover the Wisdom of Hadith
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Your intelligent platform for exploring, understanding, and verifying Islamic traditions.
          </p>
          <div className="mt-8 max-w-2xl mx-auto">
            <SearchForm />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button variant="ghost" asChild><Link href="/topics">Iman &amp; Belief</Link></Button>
            <Button variant="ghost" asChild><Link href="/topics">Prayer</Link></Button>
            <Button variant="ghost" asChild><Link href="/topics">Character &amp; Ethics</Link></Button>
            <Button variant="ghost" asChild><Link href="/topics">Charity</Link></Button>
          </div>
        </div>
      </section>

      {/* Quick Topics Section */}
      <section className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center">Explore by Topic</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            Navigate through major themes of Islamic life guided by the Prophet's teachings.
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {quickTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild>
              <Link href="/topics">View All Topics</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Hadith of the Day Section */}
      <section className="w-full py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center">Hadith of the Day</h2>
          <div className="mt-8 max-w-4xl mx-auto">
             <HadithCard hadith={hadithOfTheDay} />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center">Trusted by a Growing Community</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => {
              const avatar = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
              return (
                <Card key={index} className="flex flex-col">
                  <CardContent className="pt-6 flex-grow">
                    <p className="font-reading text-lg italic">"{testimonial.quote}"</p>
                  </CardContent>
                  <CardFooter className="flex items-center gap-4">
                    <Avatar>
                       <AvatarImage src={avatar?.imageUrl} alt={testimonial.name} data-ai-hint={avatar?.imageHint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full py-16 lg:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center">An Intelligent Approach to Knowledge</h2>
          <div className="mt-12 max-w-5xl mx-auto grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                <Bot className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold font-headline">1. Ask with AI</h3>
              <p className="mt-2 text-muted-foreground">Use natural language to search our vast, verified Hadith database.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                <Database className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold font-headline">2. Get Context</h3>
              <p className="mt-2 text-muted-foreground">Receive clear summaries, authentication chains, and scholarly commentary.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                <UserCheck className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold font-headline">3. Verify Sources</h3>
              <p className="mt-2 text-muted-foreground">Cross-reference with classical collections and contemporary expert analysis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="w-full py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-headline font-bold text-center">Built on a Foundation of Trust</h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-muted-foreground">
             <div className="flex flex-col items-center gap-2">
                <CheckCircle2 className="h-10 w-10 text-accent" />
                <span className="font-semibold">Verified Collections</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <UserCheck className="h-10 w-10 text-accent" />
                <span className="font-semibold">Scholar Reviewed</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Bot className="h-10 w-10 text-accent" />
                <span className="font-semibold">Transparent AI</span>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Handshake className="h-10 w-10 text-accent" />
                <span className="font-semibold">Community-Oriented</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
