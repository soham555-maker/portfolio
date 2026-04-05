'use client';

import { useState, useEffect, useCallback } from 'react';
import type { CFData, LCData, CCData, HeatmapDay, TopicCount } from '@/types/cp';

interface CPStatsState {
  codeforces: CFData | null;
  leetcode: LCData | null;
  codechef: CCData | null;
  combinedHeatmap: HeatmapDay[];
  combinedTopics: TopicCount[];
  totalProblemsSolved: number;
  loading: boolean;
  error: string | null;
}

function mergeHeatmaps(
  cf: Record<string, number> | undefined,
  lc: Record<string, number> | undefined,
  cc: Record<string, number> | undefined
): HeatmapDay[] {
  const allDates = new Set<string>();
  const cfMap = cf || {};
  const lcMap = lc || {};
  const ccMap = cc || {};

  [cfMap, lcMap, ccMap].forEach(map => {
    Object.keys(map).forEach(d => allDates.add(d));
  });

  // Generate last 365 days
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    allDates.add(d.toISOString().split('T')[0]);
  }

  return Array.from(allDates)
    .sort()
    .slice(-365)
    .map(date => ({
      date,
      count: (cfMap[date] || 0) + (lcMap[date] || 0) + (ccMap[date] || 0),
      platforms: {
        codeforces: cfMap[date] || 0,
        leetcode: lcMap[date] || 0,
        codechef: ccMap[date] || 0,
      },
    }));
}

function mergeTopics(
  cfTopics: TopicCount[] | undefined,
  lcTopics: TopicCount[] | undefined
): TopicCount[] {
  const map: Record<string, number> = {};

  // Normalize tag names
  const normalize = (tag: string) =>
    tag.toLowerCase().replace(/[_-]/g, ' ').replace(/\s+/g, ' ').trim();

  for (const t of cfTopics || []) {
    const key = normalize(t.tag);
    map[key] = (map[key] || 0) + t.count;
  }

  for (const t of lcTopics || []) {
    const key = normalize(t.tag);
    map[key] = (map[key] || 0) + t.count;
  }

  return Object.entries(map)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

export function useCPStats(): CPStatsState {
  const [state, setState] = useState<CPStatsState>({
    codeforces: null,
    leetcode: null,
    codechef: null,
    combinedHeatmap: [],
    combinedTopics: [],
    totalProblemsSolved: 0,
    loading: true,
    error: null,
  });

  const fetchData = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const [cfRes, lcRes, ccRes] = await Promise.allSettled([
        fetch('/api/cp/codeforces').then(r => r.ok ? r.json() : null),
        fetch('/api/cp/leetcode').then(r => r.ok ? r.json() : null),
        fetch('/api/cp/codechef').then(r => r.ok ? r.json() : null),
      ]);

      const cf = cfRes.status === 'fulfilled' ? cfRes.value : null;
      const lc = lcRes.status === 'fulfilled' ? lcRes.value : null;
      const cc = ccRes.status === 'fulfilled' ? ccRes.value : null;

      const combinedHeatmap = mergeHeatmaps(cf?.heatmap, lc?.heatmap, cc?.heatmap);
      const combinedTopics = mergeTopics(cf?.topicDistribution, lc?.topicDistribution);
      const totalProblemsSolved =
        (cf?.profile?.problemsSolved || 0) +
        (lc?.profile?.problemsSolved || 0) +
        (cc?.profile?.problemsSolved || 0);

      setState({
        codeforces: cf,
        leetcode: lc,
        codechef: cc,
        combinedHeatmap,
        combinedTopics,
        totalProblemsSolved,
        loading: false,
        error: null,
      });
    } catch (err) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to fetch data',
      }));
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return state;
}
