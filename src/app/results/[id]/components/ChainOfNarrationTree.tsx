import { User } from "lucide-react";

interface ChainOfNarrationTreeProps {
  chain: string[];
}

export function ChainOfNarrationTree({ chain }: ChainOfNarrationTreeProps) {
  return (
    <div className="space-y-0">
      {chain.map((narrator, index) => (
        <div key={index} className="flex items-start">
          <div className="flex flex-col items-center mr-4">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-secondary text-secondary-foreground">
              <User className="h-5 w-5" />
            </div>
            {index < chain.length - 1 && (
              <div className="w-px h-8 bg-border"></div>
            )}
          </div>
          <div className="pt-2">
            <p className="font-semibold">{narrator}</p>
            <p className="text-sm text-muted-foreground">
              {index === 0 ? "Companion (Sahabi)" : index === chain.length - 1 ? "Compiler" : "Narrator"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
