import { SYLLABUS } from "@/lib/data";

export function getStats(progress: Record<string, boolean>) {
  let totalTopics = 0;
  let completedTopics = 0;

  const subjectStats = SYLLABUS.reduce((acc, sub) => {
    let subTotal = 0;
    let subCompleted = 0;
    
    sub.units.forEach(u => {
      u.topics.forEach(t => {
        subTotal++;
        totalTopics++;
        if (progress[t.id]) {
          subCompleted++;
          completedTopics++;
        }
      });
    });

    acc[sub.id] = {
      id: sub.id,
      name: sub.name,
      color: sub.color,
      total: subTotal,
      completed: subCompleted,
      percent: subTotal === 0 ? 0 : Math.round((subCompleted / subTotal) * 100)
    };
    return acc;
  }, {} as Record<string, { id: string, name: string, color: string, total: number, completed: number, percent: number }>);

  return {
    total: totalTopics,
    completed: completedTopics,
    percent: totalTopics === 0 ? 0 : Math.round((completedTopics / totalTopics) * 100),
    subjectStats
  };
}
