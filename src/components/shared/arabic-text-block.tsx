import { cn } from "@/lib/utils";

interface ArabicTextBlockProps {
  text: string;
  className?: string;
}

export function ArabicTextBlock({ text, className }: ArabicTextBlockProps) {
  return (
    <p dir="rtl" className={cn("font-arabic text-2xl leading-loose", className)}>
      {text}
    </p>
  );
}
