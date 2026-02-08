import Link from "next/link";
import { CheckCircle2, UserCheck, Bot, Handshake } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const GeometricDivider = () => (
    <div className="w-full h-8" style={{
        background: `radial-gradient(circle, hsl(var(--border)) 1px, transparent 1px) 0 0 / 10px 10px`
    }}></div>
);

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <GeometricDivider />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-8">
          <div>
            <h3 className="font-headline text-lg font-semibold">AI Hadiths</h3>
            <p className="text-sm text-muted-foreground mt-2">
              An intelligent platform for exploring, understanding, and verifying Islamic traditions.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Explore</h4>
            <ul className="mt-2 space-y-2">
              <li><Link href="/topics" className="text-sm text-muted-foreground hover:text-primary">Topics</Link></li>
              <li><Link href="/scholars" className="text-sm text-muted-foreground hover:text-primary">Scholars</Link></li>
              <li><Link href="/resources" className="text-sm text-muted-foreground hover:text-primary">Resources</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">About</h4>
            <ul className="mt-2 space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">Our Mission</Link></li>
              <li><Link href="/about#ai-methodology" className="text-sm text-muted-foreground hover:text-primary">How AI Works</Link></li>
              <li><Link href="/community" className="text-sm text-muted-foreground hover:text-primary">Community</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Our Commitment</h4>
             <div className="mt-4 flex flex-wrap gap-4 text-muted-foreground">
                <CheckCircle2 className="h-5 w-5" title="Verified Collections" />
                <UserCheck className="h-5 w-5" title="Scholar Reviewed" />
                <Bot className="h-5 w-5" title="Transparent AI" />
                <Handshake className="h-5 w-5" title="Community-Oriented" />
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AI Hadiths. All rights reserved.</p>
          <p className="mt-1">
            All data is provided for informational purposes only. Please consult a qualified scholar for religious rulings.
          </p>
        </div>
      </div>
    </footer>
  );
}
