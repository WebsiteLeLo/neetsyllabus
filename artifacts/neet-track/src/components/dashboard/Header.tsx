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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-5">
        {/* Mobile: compact single row */}
        <div className="flex items-center gap-3 sm:gap-6">
          <ProgressRing 
            progress={stats.percent} 
            size={64}
            strokeWidth={6}
            className="sm:hidden shrink-0"
          >
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-sm font-bold tracking-tight text-foreground leading-none">{stats.percent}%</span>
            </div>
          </ProgressRing>
          {/* Desktop ring — hidden on mobile */}
          <ProgressRing 
            progress={stats.percent} 
            size={88}
            strokeWidth={8}
            className="hidden sm:flex shrink-0"
          >
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-xl font-bold tracking-tight text-foreground leading-none">{stats.percent}%</span>
            </div>
          </ProgressRing>

          {/* Title + stats */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2 flex-wrap">
              <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight text-foreground">NEET Track</h1>
              <span className="text-xs sm:text-sm font-medium text-muted-foreground whitespace-nowrap">
                {stats.completed}/{stats.total}
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground whitespace-nowrap">
                {stats.total - stats.completed} left
              </span>
            </div>
            {/* Subject bars */}
            <div className="mt-2 flex flex-col gap-1.5">
              {Object.values(stats.subjectStats).map(sub => (
                <div key={sub.id} className="flex items-center gap-2">
                  <div className="w-14 sm:w-20 text-[10px] sm:text-xs font-bold text-foreground uppercase tracking-wider shrink-0">
                    {sub.name}
                  </div>
                  <div className="flex-1">
                    <Progress 
                      value={sub.percent} 
                      className="h-1.5 sm:h-2"
                      indicatorClassName="bg-current"
                      style={{ color: sub.color }}
                    />
                  </div>
                  <div className="w-8 sm:w-10 text-right text-[10px] sm:text-xs font-bold text-muted-foreground shrink-0">
                    {sub.percent}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
