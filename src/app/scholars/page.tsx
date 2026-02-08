import { scholars } from "@/data/scholars";
import { ScholarCard } from "@/components/shared/scholar-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ScholarsPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Verified Scholars
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Meet the experts who guide our content and answer your questions.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scholars.map(scholar => (
              <ScholarCard key={scholar.id} scholar={scholar} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Submit a Question</CardTitle>
              <CardDescription>
                Have a question for our scholars? Fill out the form below.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="scholar">Select Scholar (Optional)</Label>
                <Select>
                  <SelectTrigger id="scholar">
                    <SelectValue placeholder="Any available scholar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any">Any available scholar</SelectItem>
                    {scholars.map(scholar => (
                      <SelectItem key={scholar.id} value={scholar.id.toString()}>{scholar.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Your Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="question">Your Question</Label>
                <Textarea id="question" placeholder="Please type your question here..." />
              </div>
              <Button className="w-full">Submit Question</Button>
              <p className="text-xs text-center text-muted-foreground">
                Average response time: 2-3 business days.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
