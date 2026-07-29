import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'neet-track-progress';

type ProgressState = Record<string, boolean>;

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch (e) {
      console.error('Failed to load progress from localStorage', e);
      return {};
    }
  });

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (e) {
        console.error('Failed to save progress to localStorage', e);
      }
    }
  }, [progress, isMounted]);

  const toggleTopic = useCallback((topicId: string) => {
    setProgress((prev) => {
      const next = { ...prev };
      if (next[topicId]) {
        delete next[topicId];
      } else {
        next[topicId] = true;
      }
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({});
  }, []);

  return { progress, toggleTopic, resetProgress, isMounted };
}
