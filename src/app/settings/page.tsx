"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Paintbrush, Book, Accessibility, Save } from "lucide-react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [textSize, setTextSize] = useState(16);

  const arabicFonts = [
    { name: "Amiri", value: "font-arabic-amiri" },
    { name: "Noto Naskh Arabic", value: "font-arabic-noto" },
  ];

  const contentPreferences = {
    madhab: ["Hanafi", "Maliki", "Shafi'i", "Hanbali", "Any"],
    collections: ["Sahih al-Bukhari", "Sahih Muslim", "Sunan Abu Dawood", "Jami` at-Tirmidhi"],
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
      <header className="mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
          Settings
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Customize your experience to suit your learning style and preferences.
        </p>
      </header>

      <div className="space-y-12">
        {/* Display Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Paintbrush className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline text-2xl">Display Settings</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <Label>Theme</Label>
              <RadioGroup defaultValue={theme} onValueChange={setTheme} className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="light" id="light" />
                  <Label htmlFor="light">Light</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="dark" id="dark" />
                  <Label htmlFor="dark">Dark</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="system" id="system" />
                  <Label htmlFor="system">System</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <Label htmlFor="arabic-font">Arabic Font</Label>
              <Select defaultValue="font-arabic-amiri">
                <SelectTrigger id="arabic-font">
                  <SelectValue placeholder="Select Arabic font" />
                </SelectTrigger>
                <SelectContent>
                  {arabicFonts.map(font => (
                    <SelectItem key={font.value} value={font.value}>{font.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <Label htmlFor="text-size">Text Size</Label>
              <div className="flex items-center gap-4">
                 <Slider
                    id="text-size"
                    defaultValue={[textSize]}
                    min={12}
                    max={24}
                    step={1}
                    onValueChange={(value) => setTextSize(value[0])}
                  />
                  <span className="w-12 text-center font-semibold">{textSize}px</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Preferences */}
        <Card>
          <CardHeader>
             <div className="flex items-center gap-4">
              <Book className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline text-2xl">Content Preferences</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="grid md:grid-cols-2 gap-6 items-center">
                <Label htmlFor="madhab">Preferred Madhab (for Fiqh)</Label>
                <Select defaultValue="Any">
                    <SelectTrigger id="madhab">
                        <SelectValue placeholder="Select Madhab" />
                    </SelectTrigger>
                    <SelectContent>
                        {contentPreferences.madhab.map(m => (
                            <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div>
              <Label>Default Hadith Collections</Label>
              <div className="mt-2 grid sm:grid-cols-2 gap-2">
                {contentPreferences.collections.map(c => (
                  <div key={c} className="flex items-center space-x-2">
                    <Switch id={`collection-${c}`} defaultChecked />
                    <Label htmlFor={`collection-${c}`}>{c}</Label>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Accessibility */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Accessibility className="h-6 w-6 text-primary" />
              <CardTitle className="font-headline text-2xl">Accessibility</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
                <Label htmlFor="high-contrast" className="text-base">High Contrast Mode</Label>
                <Switch id="high-contrast" />
            </div>
            <div className="flex items-center justify-between">
                <Label htmlFor="keyboard-nav" className="text-base">Enable Enhanced Keyboard Navigation</Label>
                <Switch id="keyboard-nav" />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button size="lg"><Save className="mr-2 h-4 w-4"/> Save Changes</Button>
        </div>
      </div>
    </div>
  );
}
