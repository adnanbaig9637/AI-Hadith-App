import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, Database, UserCheck, Award } from "lucide-react";
import { scholars } from "@/data/scholars";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const advisoryBoard = scholars.slice(0, 4);

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 md:py-20">
      <header className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Our Commitment to Authentic Knowledge
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Discover the principles, technology, and people that power AI Hadiths, ensuring a trustworthy and enriching experience.
        </p>
      </header>

      <main className="space-y-16">
        {/* How AI Works Section */}
        <section id="ai-methodology">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Bot className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-3xl">How Our AI Works</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-lg font-reading text-foreground/80">
              <p>
                At AI Hadiths, we leverage state-of-the-art artificial intelligence to make the vast library of Prophetic traditions accessible and understandable. Our approach is built on a foundation of respect for the sanctity of the text and a commitment to academic rigor.
              </p>
              <p>
                Our system uses advanced Natural Language Processing (NLP) models specifically trained on classical Islamic texts. When you ask a question, the AI doesn't just match keywords; it analyzes the semantic meaning and contextual relevance of your query. It then searches our curated database to find the most relevant Hadiths, providing a summarized answer, direct translations, and links to the source texts.
              </p>
              <p>
                Crucially, our AI's role is that of a highly advanced research assistant, not a religious authority. It organizes information, highlights connections, and presents data from verified sources. The final interpretation and application always rest with the user, guided by qualified scholars.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Data Sources Section */}
        <section id="data-sources">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Database className="h-8 w-8 text-primary" />
                <CardTitle className="font-headline text-3xl">Our Data Sources</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-lg font-reading text-foreground/80">
              <p>
                The integrity of our platform begins with the quality of our data. We exclusively use digitized versions of renowned and academically accepted Hadith collections. Our database is a result of meticulous compilation and verification from sources including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>The Six Major Books (Al-Kutub al-Sittah):</strong> Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawood, Jami` at-Tirmidhi, Sunan an-Nasa'i, and Sunan Ibn Majah.</li>
                <li><strong>Other foundational collections:</strong> Muwatta Imam Malik, Musnad Ahmad ibn Hanbal, and others.</li>
                <li><strong>Esteemed Commentaries:</strong> We incorporate insights from classical commentaries like Fath al-Bari by Ibn Hajar al-Asqalani and Sharh Sahih Muslim by Imam an-Nawawi.</li>
              </ul>
              <p>
                Every Hadith is stored with its full chain of narration (isnad), source citation, and authenticity grading as determined by classical and contemporary Hadith scholars (muhadditheen).
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Scholar Advisory Board Section */}
        <section id="advisory-board">
          <h2 className="text-3xl font-headline font-bold text-center mb-8">Scholar Advisory Board</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {advisoryBoard.map((scholar) => {
               const avatar = PlaceHolderImages.find(img => img.id === scholar.avatarId);
               return (
                <div key={scholar.id} className="text-center flex flex-col items-center">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={avatar?.imageUrl} alt={scholar.name} data-ai-hint={avatar?.imageHint} />
                    <AvatarFallback>{scholar.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-lg">{scholar.name}</h3>
                  <p className="text-sm text-muted-foreground">{scholar.qualification}</p>
                </div>
               );
            })}
          </div>
          <p className="mt-8 text-center text-muted-foreground">
            Our content and AI models are developed under the guidance of a dedicated board of respected Islamic scholars to ensure accuracy and appropriateness.
          </p>
        </section>

        {/* Trust Certifications Section */}
        <section id="certifications">
          <h2 className="text-3xl font-headline font-bold text-center mb-8">Trust &amp; Certifications</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-3">
              <Award className="h-10 w-10 text-accent"/>
              <span className="text-lg">Ethical AI Framework Compliant</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="h-10 w-10 text-accent"/>
              <span className="text-lg">Verified Scholarly Sources</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="h-10 w-10 text-accent"/>
              <span className="text-lg">Data Privacy Certified</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
