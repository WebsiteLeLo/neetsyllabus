import { ProgressRing } from "@/components/ui/progress-ring";
import { Progress } from "@/components/ui/progress";
import { getStats } from "@/lib/stats";
import { motion } from "framer-motion";

interface HeaderProps {
  progress: Record<string, boolean>;
}

export function Header({ progress }: HeaderProps) {
  const stats = getStats(progress);

  return (
    <header className="bg-card shadow-sm border-b border-border/50 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <ProgressRing 
              progress={stats.percent} 
              size={96} 
              strokeWidth={8}
            >
              <div className="flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold tracking-tight text-foreground leading-none">{stats.percent}%</span>
              </div>
            </ProgressRing>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground">NEET Track</h1>
              <p className="text-sm font-medium text-muted-foreground mt-1">
                {stats.completed} / {stats.total} topics completed
              </p>
              <div className="flex gap-4 mt-2">
                <div className="text-xs font-semibold px-2 py-1 rounded-md bg-secondary/10 text-secondary-foreground">
                  {stats.total - stats.completed} left
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 md:max-w-sm flex flex-col gap-3">
            {Object.values(stats.subjectStats).map(sub => (
              <div key={sub.id} className="flex items-center gap-3">
                <div className="w-20 text-xs font-bold text-foreground uppercase tracking-wider">
                  {sub.name}
                </div>
                <div className="flex-1">
                  <Progress 
                    value={sub.percent} 
                    className="h-2"
                    indicatorClassName="bg-current"
                    style={{ color: sub.color }}
                  />
                </div>
                <div className="w-10 text-right text-xs font-bold text-muted-foreground">
                  {sub.percent}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
