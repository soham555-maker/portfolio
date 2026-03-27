'use client';

import { useEffect, useRef, useState } from 'react';

function CountUp({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          animate();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <div ref={ref}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}

const HEATMAP_DATA = [
  0.4, 0.1, 0.2, 0.6, 1.0, 0.1, 0.3,
  0.2, 0.1, 0.8, 0.1, 0.1, 0.4, 0.2,
  0.1, 0.1, 0.4, 0.2, 0.2, 0.1, 0.6,
  0.3, 0.8, 0.1, 0.5, 0.9, 0.2, 0.4,
];

export default function StatsSection() {
  return (
    <section id="stats" className="py-32 md:py-40 px-6 md:px-12 lg:px-20 bg-surface-lowest">
      <div className="mx-auto w-full" style={{ maxWidth: 1200 }}>
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-4">
          <div>
            <span className="font-mono text-xs text-signal-green uppercase tracking-widest block mb-3">
              // 01. Metrics
            </span>
            <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight">
              ENGINEERING_METRICS
            </h2>
          </div>
          <span className="font-mono text-sm text-on-surface-variant">
            VERIFIED // 2026
          </span>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
          {/* ICPC Card - Large */}
          <div className="md:col-span-2 p-8 md:p-10 bg-surface-low border border-outline-variant/10 flex flex-col justify-between group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-500">
            <div>
              <div className="flex justify-between items-start mb-10">
                <span className="font-mono text-xs text-signal-green uppercase tracking-widest">
                  ICPC Regionals
                </span>
                <svg className="w-5 h-5 text-signal-green opacity-60 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
              <div className="text-6xl md:text-7xl font-headline font-bold mb-3">
                <CountUp end={124} suffix="" />
              </div>
              <div className="text-on-surface-variant font-mono text-sm">
                Amritapuri Rank // Kanpur Rank 84
              </div>
            </div>
            <div className="mt-12 h-24 flex items-end gap-1.5">
              {[0.3, 0.5, 0.4, 0.7, 0.6, 0.8, 0.5, 1.0].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-signal-green rounded-t-sm transition-all duration-500 group-hover:opacity-100"
                  style={{ height: `${h * 100}%`, opacity: h * 0.7 + 0.1 }}
                />
              ))}
            </div>
          </div>

          {/* Problems Solved */}
          <div className="p-8 md:p-10 bg-surface-low border border-outline-variant/10 flex flex-col justify-between gap-8 hover:bg-surface-high hover:border-signal-green/20 transition-all duration-500">
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">
              Problems Solved
            </span>
            <div>
              <div className="text-4xl md:text-5xl font-headline font-bold">
                <CountUp end={500} suffix="+" />
              </div>
              <div className="text-on-surface-variant font-mono text-xs mt-3 uppercase tracking-tighter">
                Across 5+ platforms
              </div>
            </div>
          </div>

          {/* Activity Heatmap */}
          <div className="p-8 md:p-10 bg-surface-low border border-outline-variant/10 flex flex-col justify-between gap-6 hover:bg-surface-high hover:border-signal-green/20 transition-all duration-500">
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">
              Activity Status
            </span>
            <div className="grid grid-cols-7 gap-1.5 mt-2">
              {HEATMAP_DATA.map((val, i) => (
                <div
                  key={i}
                  className="aspect-square bg-signal-green rounded-[2px] transition-opacity duration-300 hover:opacity-100"
                  style={{ opacity: val }}
                />
              ))}
            </div>
            <div className="text-on-surface-variant font-mono text-[10px] uppercase">
              Consistent Streak
            </div>
          </div>

          {/* Codeforces */}
          <div className="p-8 md:p-10 bg-surface-low border border-outline-variant/10 border-t-2 border-t-signal-green/30 hover:bg-surface-high transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-signal-green font-mono text-lg">{'>'}_</span>
              <span className="font-headline font-bold text-lg">Codeforces</span>
            </div>
            <div className="text-3xl font-headline font-bold">
              <CountUp end={1200} suffix="+" />
            </div>
            <div className="text-on-surface-variant font-mono text-[10px] uppercase mt-2">
              Peak Rating
            </div>
          </div>

          {/* GitHub */}
          <div className="p-8 md:p-10 bg-surface-low border border-outline-variant/10 border-t-2 border-t-signal-green/30 hover:bg-surface-high transition-all duration-500">
            <div className="flex items-center gap-4 mb-6">
              <svg className="w-5 h-5 text-signal-green" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="font-headline font-bold text-lg">GitHub</span>
            </div>
            <div className="text-3xl font-headline font-bold">Active</div>
            <div className="text-on-surface-variant font-mono text-[10px] uppercase mt-2">
              Open Source Contributor
            </div>
          </div>

          {/* Current Focus */}
          <div className="md:col-span-2 p-8 md:p-10 bg-surface-low border border-outline-variant/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:bg-surface-high hover:border-signal-green/20 transition-all duration-500">
            <div className="space-y-2">
              <div className="text-xs font-mono text-on-surface-variant uppercase tracking-widest">
                Current Focus
              </div>
              <div className="text-xl md:text-2xl font-headline font-bold">
                Full-Stack & Machine Learning
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {['REACT', 'NEXT.JS', 'PYTHON', 'ML'].map(tag => (
                <div
                  key={tag}
                  className="px-3 py-1.5 bg-signal-green/10 border border-signal-green/20 text-signal-green text-[10px] font-mono"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
