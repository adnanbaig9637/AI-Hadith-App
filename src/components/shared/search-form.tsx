"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function SearchForm({
  initialQuery = "",
  placeholder = "Ask your question about a Hadith...",
  className = "",
  inputClassName = "",
  buttonSize = "lg",
}: {
  initialQuery?: string;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  buttonSize?: "default" | "sm" | "lg" | "icon" | null;
}) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search/results?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className={`w-full flex flex-col sm:flex-row items-center gap-2 ${className}`}
    >
      <div className="relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`w-full pl-10 h-12 text-base ${inputClassName}`}
        />
      </div>
      <Button type="submit" size={buttonSize} className="w-full sm:w-auto h-12">
        <Search className="mr-2 h-5 w-5" /> Search
      </Button>
    </form>
  );
}
