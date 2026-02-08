"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Mic, History, ChevronsRight } from "lucide-react";

const suggestedQuestions = [
  "What is the importance of intention in Islam?",
  "Hadith about kindness to parents",
  "What did the Prophet say about charity?",
  "Authenticity of the hadith on the 73 sects",
];

const recentSearches = [
  "Fiqh of fasting",
  "Prohibition of riba",
  "Signs of the Day of Judgment",
];

const filters = {
  collection: ["Sahih al-Bukhari", "Sahih Muslim", "Sunan Abu Dawood", "Jami` at-Tirmidhi"],
  authenticity: ["Sahih", "Hasan", "Da'if"],
};

export function AgentSearchInterface() {
  const [query, setQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const router = useRouter();

  const handleFilterChange = (category: string, value: string, checked: boolean) => {
    setSelectedFilters(prev => {
      const currentCategoryFilters = prev[category] || [];
      const newCategoryFilters = checked
        ? [...currentCategoryFilters, value]
        : currentCategoryFilters.filter(item => item !== value);
      
      return { ...prev, [category]: newCategoryFilters };
    });
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) {
      params.set("q", query.trim());
    }
    Object.entries(selectedFilters).forEach(([category, values]) => {
      if (values.length > 0) {
        values.forEach(value => params.append(category, value));
      }
    });

    if (params.toString()) {
      router.push(`/search/results?${params.toString()}`);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    router.push(`/search/results?q=${encodeURIComponent(suggestion)}`);
  };

  return (
    <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
        <Input
          type="search"
          name="q"
          placeholder="Ask me anything about Hadith... (e.g., 'What did Prophet say about kindness to parents?')"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-14 pr-28 h-16 text-lg rounded-full shadow-lg"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full" type="button">
            <Mic className="h-6 w-6" />
          </Button>
          <Button type="submit" className="h-10 rounded-full px-4">Search</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Suggested Questions</h3>
              <ul className="space-y-3">
                {suggestedQuestions.map((q, i) => (
                  <li key={i} className="flex items-center">
                    <ChevronsRight className="h-4 w-4 mr-2 text-accent" />
                    <button type="button" onClick={() => handleSuggestionClick(q)} className="text-left text-muted-foreground hover:text-foreground transition-colors">{q}</button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Recent Searches</h3>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((s, i) => (
                  <Button key={i} variant="outline" size="sm" className="bg-secondary/50" type="button" onClick={() => handleSuggestionClick(s)}>
                    <History className="h-4 w-4 mr-2" />
                    {s}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Filters</h3>
          <Accordion type="multiple" className="w-full" defaultValue={['collection', 'authenticity']}>
            {Object.entries(filters).map(([category, items]) => (
               <AccordionItem value={category} key={category}>
                <AccordionTrigger>{category.charAt(0).toUpperCase() + category.slice(1)}</AccordionTrigger>
                <AccordionContent className="space-y-2">
                  {items.map((item) => (
                    <div key={item} className="flex items-center space-x-2">
                      <Checkbox
                        id={`filter-${category}-${item}`}
                        onCheckedChange={(checked) => handleFilterChange(category, item, !!checked)}
                      />
                      <label htmlFor={`filter-${category}-${item}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {item === 'Da\'if' ? 'Da\'if (Weak)' : item}
                      </label>
                    </div>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </form>
  );
}
