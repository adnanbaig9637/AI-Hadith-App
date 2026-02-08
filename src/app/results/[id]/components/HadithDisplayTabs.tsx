"use client";

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { AudioLines, Minus, Plus } from 'lucide-react';
import { ArabicTextBlock } from "@/components/shared/arabic-text-block";
import type { Hadith } from "@/data/hadiths";
import { AuthenticationTab } from "./AuthenticationTab";
import { CommentaryTab } from "./CommentaryTab";
import { hadiths as allHadiths } from "@/data/hadiths";
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

interface HadithDisplayTabsProps {
  hadith: Hadith;
}

export function HadithDisplayTabs({ hadith }: HadithDisplayTabsProps) {
  const [fontSize, setFontSize] = useState(24); // For Arabic text
  const [showTransliteration, setShowTransliteration] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  const relatedHadiths = allHadiths.filter(h => hadith.relatedHadiths.includes(h.id));

  return (
    <div>
        <div className="flex flex-wrap gap-4 justify-between items-center mb-4 p-4 border rounded-lg bg-card">
            <div>
                <Label htmlFor="text-size" className="text-sm">Text Size</Label>
                <div className="flex items-center gap-2 mt-1">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setFontSize(s => Math.max(16, s - 2))}>
                        <Minus className="h-4 w-4" />
                    </Button>
                    <Slider
                        id="text-size"
                        min={16}
                        max={40}
                        step={2}
                        value={[fontSize]}
                        onValueChange={(value) => setFontSize(value[0])}
                        className="w-32"
                    />
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setFontSize(s => Math.min(40, s + 2))}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>
            <div className="flex gap-4 items-center">
                <Button variant="outline" size="icon"><AudioLines className="h-4 w-4" /></Button>
                <div className="flex items-center space-x-2">
                    <Switch id="show-transliteration" checked={showTransliteration} onCheckedChange={setShowTransliteration} />
                    <Label htmlFor="show-transliteration">Transliteration</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <Switch id="show-translation" checked={showTranslation} onCheckedChange={setShowTranslation} />
                    <Label htmlFor="show-translation">Translation</Label>
                </div>
            </div>
        </div>
      <Tabs defaultValue="hadith" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="hadith">Primary Hadith</TabsTrigger>
          <TabsTrigger value="authentication">Authentication</TabsTrigger>
          <TabsTrigger value="commentary">Commentary</TabsTrigger>
          <TabsTrigger value="related">Related Content</TabsTrigger>
        </TabsList>
        <TabsContent value="hadith" className="mt-6">
          <div className="space-y-8">
            <div>
              <ArabicTextBlock 
                text={hadith.arabicText} 
                className="text-right" 
                style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
              />
            </div>
            {showTransliteration && (
                <div>
                    <h3 className="font-semibold mb-2 text-muted-foreground">Transliteration</h3>
                    <p className="font-reading text-lg italic text-foreground/80">{hadith.transliteration}</p>
                </div>
            )}
            {showTranslation && (
                <div>
                    <h3 className="font-semibold mb-2 text-muted-foreground">Translation</h3>
                    <p className="font-reading text-lg text-foreground/90">{hadith.translation}</p>
                </div>
            )}
            <div className="text-sm text-muted-foreground pt-4">
                <strong>Source:</strong> {hadith.source}, {hadith.reference}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="authentication" className="mt-6">
          <AuthenticationTab hadith={hadith} />
        </TabsContent>
        <TabsContent value="commentary" className="mt-6">
          <CommentaryTab hadith={hadith} />
        </TabsContent>
        <TabsContent value="related" className="mt-6">
            <div className="space-y-4">
                {relatedHadiths.map(related => (
                     <Link href={`/results/${related.id}`} key={related.id}>
                        <Card className="hover:bg-secondary/50">
                            <CardContent className="p-4">
                                <p className="font-reading text-muted-foreground italic truncate">"{related.translation}"</p>
                                <p className="text-sm font-semibold mt-2">{related.source}, {related.reference}</p>
                            </CardContent>
                        </Card>
                     </Link>
                ))}
                 {relatedHadiths.length === 0 && (
                    <p className="text-muted-foreground text-center py-8">No related Hadiths found.</p>
                )}
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
