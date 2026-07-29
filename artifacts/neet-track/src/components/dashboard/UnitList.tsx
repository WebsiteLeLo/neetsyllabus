import { useState, useMemo } from "react";
import { UnitCard } from "./UnitCard";
import type { Subject } from "@/lib/data";
import { cn } from "@/lib/utils";

interface UnitListProps {
  subject: Subject;
  progress: Record<string, boolean>;
  onToggleTopic: (id: string) => void;
}

type Filter = "all" | "not-started" | "in-progress" | "completed";

export function UnitList({ subject, progress, onToggleTopic }: UnitListProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const filteredUnits = useMemo(() => {
    return subject.units.filter(unit => {
      if (filter === "all") return true;
      
      const total = unit.topics.length;
      const completed = unit.topics.filter(t => progress[t.id]).length;
      
      if (filter === "completed") return completed === total && total > 0;
      if (filter === "not-started") return completed === 0;
      if (filter === "in-progress") return completed > 0 && completed < total;
      return true;
    });
  }, [subject, filter, progress]);

  return (
    <div className="flex flex-col gap-6">
      {/* Horizontally scrollable on mobile so buttons never wrap */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
        <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>All</FilterButton>
        <FilterButton active={filter === "not-started"} onClick={() => setFilter("not-started")}>Not Started</FilterButton>
        <FilterButton active={filter === "in-progress"} onClick={() => setFilter("in-progress")}>In Progress</FilterButton>
        <FilterButton active={filter === "completed"} onClick={() => setFilter("completed")}>Completed</FilterButton>
      </div>

      {filteredUnits.length === 0 ? (
        <div className="py-12 text-center bg-card rounded-xl border border-dashed border-border flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-muted-foreground opacity-50">0</span>
          </div>
          <h3 className="text-lg font-bold text-foreground">No units found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm">
            You don't have any units matching the "{filter.replace('-', ' ')}" filter for {subject.name}.
          </p>
          {filter !== "all" && (
            <button 
              onClick={() => setFilter("all")}
              className="mt-4 text-sm font-bold text-primary hover:underline"
            >
              View all units
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredUnits.map((unit, index) => (
            <UnitCard 
              key={unit.id}
              unit={unit}
              subjectColor={subject.color}
              progress={progress}
              onToggleTopic={onToggleTopic}
              defaultExpanded={index === 0 && filter !== "completed"}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-full text-sm font-bold transition-all focus:outline-none whitespace-nowrap shrink-0 min-h-[40px]",
        active 
          ? "bg-foreground text-background shadow-md" 
          : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
