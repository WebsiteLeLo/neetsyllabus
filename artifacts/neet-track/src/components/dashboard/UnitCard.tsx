import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Unit, Topic } from "@/lib/data";

interface UnitCardProps {
  unit: Unit;
  subjectColor: string;
  progress: Record<string, boolean>;
  onToggleTopic: (id: string) => void;
  defaultExpanded?: boolean;
}

export function UnitCard({ unit, subjectColor, progress, onToggleTopic, defaultExpanded = false }: UnitCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const total = unit.topics.length;
  const completed = unit.topics.filter(t => progress[t.id]).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  
  const isDone = completed === total && total > 0;
  const isInProgress = completed > 0 && completed < total;

  return (
    <motion.div 
      layout
      className={cn(
        "bg-card rounded-xl border shadow-sm overflow-hidden transition-all duration-300",
        isDone ? "border-primary/40 bg-primary/[0.02]" : "border-card-border"
      )}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left px-4 sm:px-5 py-4 flex items-center justify-between gap-3 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors focus:outline-none focus-visible:bg-black/[0.02] group min-h-[64px]"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={cn(
              "text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0",
              isDone ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              Unit {unit.number}
            </span>
            {isDone ? (
              <span className="text-xs font-bold text-primary flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Mastered
              </span>
            ) : isInProgress ? (
              <span className="text-xs font-bold text-amber-500">
                In Progress
              </span>
            ) : (
              <span className="text-xs font-bold text-muted-foreground opacity-50">
                Not Started
              </span>
            )}
          </div>
          <h3 className={cn(
            "text-base sm:text-lg font-bold leading-tight transition-colors",
            isDone ? "text-primary" : "text-foreground group-hover:text-primary"
          )}>
            {unit.name}
          </h3>
          <div className="flex items-center gap-2 mt-2.5">
            <Progress 
              value={percent} 
              className="h-1.5 flex-1" 
              indicatorClassName={isDone ? "bg-primary" : "bg-current"}
              style={{ color: isDone ? undefined : subjectColor }}
            />
            <span className="text-xs font-bold text-muted-foreground tabular-nums w-10 text-right shrink-0">
              {completed}/{total}
            </span>
          </div>
        </div>
        <div className={cn(
          "w-10 h-10 flex items-center justify-center rounded-full bg-muted/50 text-muted-foreground transition-transform duration-300 shrink-0",
          expanded && "rotate-180"
        )}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-3 sm:px-5 pb-4 sm:pb-5 pt-1 border-t border-border/50 flex flex-col gap-0.5 sm:gap-1">
              {isDone && (
                <div className="mb-4 mt-2 p-3 bg-primary/10 border border-primary/20 rounded-lg flex flex-col items-center justify-center text-center">
                  <span className="text-primary font-bold text-sm">Outstanding work!</span>
                  <span className="text-primary/80 text-xs mt-0.5">You've mastered all topics in this unit. Keep the momentum going!</span>
                </div>
              )}
              {unit.topics.map((topic, idx) => (
                <TopicRow 
                  key={topic.id} 
                  topic={topic} 
                  index={idx}
                  isCompleted={!!progress[topic.id]} 
                  onToggle={() => onToggleTopic(topic.id)} 
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TopicRow({ topic, index, isCompleted, onToggle }: { topic: Topic, index: number, isCompleted: boolean, onToggle: () => void }) {
  return (
    <label 
      className={cn(
        "flex items-start gap-3 px-3 py-3 sm:py-2.5 rounded-lg cursor-pointer transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02] select-none active:bg-black/[0.04]",
        isCompleted ? "opacity-60 hover:opacity-100" : ""
      )}
    >
      {/* Oversized tap target wrapping the checkbox */}
      <div className="flex items-center justify-center w-6 h-6 mt-0.5 shrink-0">
        <Checkbox 
          checked={isCompleted} 
          onCheckedChange={onToggle}
          className={cn("w-5 h-5", isCompleted ? "border-primary bg-primary text-primary-foreground" : "")}
        />
      </div>
      <div className="flex-1 leading-snug min-w-0">
        <span className={cn(
          "text-sm font-medium transition-colors",
          isCompleted ? "text-muted-foreground line-through decoration-muted-foreground/30" : "text-foreground"
        )}>
          <span className="opacity-40 mr-2 text-xs tabular-nums">{index + 1}.</span>
          {topic.name}
        </span>
      </div>
    </label>
  );
}
