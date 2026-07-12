'use client';
import { useEffect, useRef } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { useToast } from '@/context/ToastContext';

export default function MilestoneWatcher() {
  const { percent } = useProgress();
  const { push } = useToast();
  const fired = useRef<Set<number>>(new Set());

  useEffect(() => {
    [25, 50, 75, 100].forEach((m) => {
      if (percent >= m && !fired.current.has(m)) {
        fired.current.add(m);
        push(m === 100 ? 'Roadmap mastered. Access granted.' : `${m}% complete. Keep going.`, m === 100 ? '🏆' : '🔓');
      }
    });
  }, [percent, push]);

  return null;
}