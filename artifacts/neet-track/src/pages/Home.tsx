import { useState } from "react";
import { useProgress } from "@/hooks/use-progress";
import { SYLLABUS } from "@/lib/data";
import { Header } from "@/components/dashboard/Header";
import { UnitList } from "@/components/dashboard/UnitList";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { motion } from "framer-motion";

export default function Home() {
  const { progress, toggleTopic, resetProgress, isMounted } = useProgress();

  if (!isMounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">
      <Header progress={progress} />
      
      
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 md:py-12">
        <Tabs defaultValue="physics" className="w-full flex flex-col gap-5 sm:gap-8">
          <div className="flex items-center justify-between gap-3">
            <TabsList className="h-12 p-1 flex-1 sm:flex-none sm:w-auto grid grid-cols-3 bg-card shadow-sm border border-border">
              {SYLLABUS.map(sub => (
                <TabsTrigger 
                  key={sub.id} 
                  value={sub.id}
                  className="h-full text-sm font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300 rounded-md"
                >
                  {sub.name}
                </TabsTrigger>
              ))}
            </TabsList>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="shrink-0 text-muted-foreground hover:text-destructive hover:border-destructive hover:bg-destructive/10 px-2 sm:px-3">
                  <RotateCcw className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Reset Progress</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your progress data. This action cannot be undone and you will have to start checking off topics from scratch.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={resetProgress} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Yes, delete progress
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          <div className="relative min-h-[500px]">
            {SYLLABUS.map(sub => (
              <TabsContent key={sub.id} value={sub.id} className="m-0 focus-visible:outline-none focus-visible:ring-0">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <UnitList 
                    subject={sub} 
                    progress={progress} 
                    onToggleTopic={toggleTopic} 
                  />
                </motion.div>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </main>

      <footer className="py-4 text-center border-t border-border/40">
        <a
          href="http://pwx.onrender.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Powered by <span className="font-bold">PWX</span>
        </a>
      </footer>
    </div>
  );
}
