import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { StudyPlan } from "@/data/users";

interface StudyPlanCardProps {
  plan: StudyPlan;
}

export function StudyPlanCard({ plan }: StudyPlanCardProps) {
  const progress = (plan.completedModules / plan.totalModules) * 100;

  return (
    <Card className="hover:bg-secondary/50 transition-colors">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{plan.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center text-sm text-muted-foreground mb-1">
          <span>Progress</span>
          <span>{plan.completedModules} / {plan.totalModules}</span>
        </div>
        <Progress value={progress} />
      </CardContent>
    </Card>
  );
}
