'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { useCPStats } from '@/hooks/useCPStats';
import type { RatingPoint, DifficultyBucket, TopicCount, HeatmapDay } from '@/types/cp';

/* ─── Skeleton Shimmer ─── */
function Shimmer({ className = '' }: { className?: string }) {
  return <div className={`shimmer-bg rounded ${className}`} />;
}

/* ─── Count-Up Animation ─── */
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

  return <div ref={ref}>{count.toLocaleString()}{suffix}</div>;
}

/* ─── Platform Icons ─── */
function CFIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M4.5 7.5A1.5 1.5 0 016 9v10.5a1.5 1.5 0 01-3 0V9a1.5 1.5 0 011.5-1.5zm7.5-3A1.5 1.5 0 0113.5 6v13.5a1.5 1.5 0 01-3 0V6A1.5 1.5 0 0112 4.5zm7.5 6A1.5 1.5 0 0121 12v7.5a1.5 1.5 0 01-3 0V12a1.5 1.5 0 011.5-1.5z" />
    </svg>
  );
}

function LCIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.024 5.024 0 0 0-1.503 3.591 5.024 5.024 0 0 0 1.503 3.591l3.854 4.126a5.024 5.024 0 0 0 3.591 1.503 5.024 5.024 0 0 0 3.591-1.503l3.854-4.126 5.406-5.788a1.374 1.374 0 0 0 .165-1.608 1.374 1.374 0 0 0-1.208-.732h-5.6a1.374 1.374 0 0 0-.961.438l-3.854 4.126-1.927 2.063-1.927-2.063-3.854-4.126a1.374 1.374 0 0 1 0-1.876l3.854-4.126 1.927-2.063 1.927 2.063 1.451 1.553 2.321-2.486-2.321-2.486a1.374 1.374 0 0 0-.961-.438z" />
    </svg>
  );
}

function CCIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M11.257.004a12 12 0 00-8.336 3.33l-.004.004a12 12 0 000 16.988 12 12 0 0016.988 0 12 12 0 000-16.988A12 12 0 0011.257.004zM12 2a10 10 0 0110 10 10 10 0 01-10 10A10 10 0 012 12 10 10 0 0112 2zm-1.5 4.5a1.5 1.5 0 00-1.28.72l-3 5a1.5 1.5 0 000 1.56l3 5A1.5 1.5 0 0010.5 19.5h3a1.5 1.5 0 001.28-.72l3-5a1.5 1.5 0 000-1.56l-3-5a1.5 1.5 0 00-1.28-.72z" />
    </svg>
  );
}

/* ─── Platform Card ─── */
function PlatformCard({
  name,
  icon,
  color,
  rating,
  maxRating,
  rank,
  problemsSolved,
  profileUrl,
  loading,
}: {
  name: string;
  icon: React.ReactNode;
  color: string;
  rating: number;
  maxRating: number;
  rank: string;
  problemsSolved: number;
  profileUrl: string;
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="p-6 md:p-8 bg-surface-low border border-outline-variant/10 flex flex-col gap-4">
        <Shimmer className="h-5 w-24" />
        <Shimmer className="h-10 w-20" />
        <Shimmer className="h-3 w-32" />
        <Shimmer className="h-3 w-28" />
      </div>
    );
  }

  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group p-6 md:p-8 bg-surface-low border border-outline-variant/10 flex flex-col justify-between gap-4 hover:bg-surface-high transition-all duration-500 relative overflow-hidden"
      style={{ borderTopColor: color, borderTopWidth: '2px' }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity" style={{ background: `radial-gradient(circle at top right, ${color}, transparent)` }} />
      <div className="flex items-center gap-3">
        <span style={{ color }}>{icon}</span>
        <span className="font-headline font-bold text-lg">{name}</span>
        <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-60 transition-opacity text-on-surface-variant" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
        </svg>
      </div>
      <div>
        <div className="text-3xl md:text-4xl font-headline font-bold">
          <CountUp end={rating} />
        </div>
        <div className="text-on-surface-variant font-mono text-[10px] uppercase mt-1 tracking-wider">
          Current Rating {maxRating > rating ? `// Max: ${maxRating}` : ''}
        </div>
      </div>
      <div className="flex items-center justify-between mt-2">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider" style={{ color }}>{rank}</span>
        </div>
        <div className="text-right">
          <div className="text-lg font-headline font-bold"><CountUp end={problemsSolved} /></div>
          <div className="text-on-surface-variant font-mono text-[10px] uppercase">Solved</div>
        </div>
      </div>
    </a>
  );
}

/* ─── Combined Heatmap ─── */
function ActivityHeatmap({ data, loading }: { data: HeatmapDay[]; loading: boolean }) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; day: HeatmapDay } | null>(null);

  if (loading) {
    return (
      <div className="p-6 md:p-8 bg-surface-low border border-outline-variant/10">
        <Shimmer className="h-4 w-32 mb-6" />
        <div className="grid grid-cols-52 gap-[2px]">
          {Array.from({ length: 364 }).map((_, i) => (
            <Shimmer key={i} className="aspect-square w-full" />
          ))}
        </div>
      </div>
    );
  }

  // Group days into weeks (columns)
  const weeks: HeatmapDay[][] = [];
  let currentWeek: HeatmapDay[] = [];

  // Pad start to align with day of week
  const firstDay = data.length > 0 ? new Date(data[0].date) : new Date();
  const startPadding = firstDay.getDay();
  for (let i = 0; i < startPadding; i++) {
    currentWeek.push({ date: '', count: -1, platforms: { codeforces: 0, leetcode: 0, codechef: 0 } });
  }

  for (const day of data) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  const maxCount = Math.max(1, ...data.map(d => d.count));

  function getColor(count: number): string {
    if (count <= 0) return 'rgba(255,255,255,0.03)';
    const intensity = Math.min(count / maxCount, 1);
    if (intensity < 0.25) return 'rgba(0, 255, 65, 0.15)';
    if (intensity < 0.5) return 'rgba(0, 255, 65, 0.35)';
    if (intensity < 0.75) return 'rgba(0, 255, 65, 0.6)';
    return 'rgba(0, 255, 65, 0.9)';
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="p-6 md:p-8 bg-surface-low border border-outline-variant/10 relative">
      <div className="flex justify-between items-center mb-5">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">
          Activity Heatmap
        </span>
        <span className="font-mono text-[10px] text-on-surface-variant">
          {data.filter(d => d.count > 0).length} active days
        </span>
      </div>

      {/* Month labels */}
      <div className="flex mb-1 ml-6" style={{ gap: '0px' }}>
        {(() => {
          const monthLabels: { label: string; offset: number }[] = [];
          let lastMonth = -1;
          weeks.forEach((week, wi) => {
            for (const day of week) {
              if (day.date) {
                const m = new Date(day.date).getMonth();
                if (m !== lastMonth) {
                  lastMonth = m;
                  monthLabels.push({ label: months[m], offset: wi });
                }
                break;
              }
            }
          });
          return monthLabels.map((ml, i) => (
            <span
              key={i}
              className="text-[9px] font-mono text-on-surface-variant/50 absolute"
              style={{ left: `${ml.offset * (100 / weeks.length)}%`, marginLeft: '24px' }}
            >
              {ml.label}
            </span>
          ));
        })()}
      </div>

      <div className="flex gap-0 mt-5">
        {/* Day labels */}
        <div className="flex flex-col justify-between text-[9px] font-mono text-on-surface-variant/50 mr-1 py-[1px]" style={{ height: `${7 * 13}px` }}>
          <span>M</span>
          <span>W</span>
          <span>F</span>
        </div>

        {/* Grid */}
        <div className="flex gap-[2px] flex-1 overflow-hidden">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[2px] flex-1" style={{ minWidth: 0 }}>
              {week.map((day, di) => (
                <div
                  key={di}
                  className="aspect-square rounded-[2px] transition-all duration-200 hover:ring-1 hover:ring-signal-green/50 relative"
                  style={{
                    backgroundColor: day.count < 0 ? 'transparent' : getColor(day.count),
                  }}
                  onMouseEnter={(e) => {
                    if (day.date) {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setTooltip({ x: rect.left, y: rect.top - 60, day });
                    }
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-4 justify-end">
        <span className="text-[9px] font-mono text-on-surface-variant/50">Less</span>
        {[0, 0.15, 0.35, 0.6, 0.9].map((opacity, i) => (
          <div
            key={i}
            className="w-[10px] h-[10px] rounded-[2px]"
            style={{ backgroundColor: i === 0 ? 'rgba(255,255,255,0.03)' : `rgba(0, 255, 65, ${opacity})` }}
          />
        ))}
        <span className="text-[9px] font-mono text-on-surface-variant/50">More</span>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 bg-surface-high border border-outline-variant/20 px-3 py-2 rounded shadow-lg pointer-events-none"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className="text-xs font-mono text-on-surface">{tooltip.day.count} submissions</div>
          <div className="text-[10px] font-mono text-on-surface-variant mt-1">
            {new Date(tooltip.day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
          {tooltip.day.count > 0 && (
            <div className="flex gap-3 mt-1 text-[9px] font-mono">
              {tooltip.day.platforms.codeforces > 0 && <span className="text-blue-400">CF: {tooltip.day.platforms.codeforces}</span>}
              {tooltip.day.platforms.leetcode > 0 && <span className="text-yellow-400">LC: {tooltip.day.platforms.leetcode}</span>}
              {tooltip.day.platforms.codechef > 0 && <span className="text-orange-400">CC: {tooltip.day.platforms.codechef}</span>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Rating Graph (SVG) ─── */
function RatingGraph({
  data,
  color,
  platformName,
  loading,
}: {
  data: RatingPoint[];
  color: string;
  platformName: string;
  loading: boolean;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  if (loading) {
    return (
      <div className="p-6 bg-surface-low border border-outline-variant/10">
        <Shimmer className="h-4 w-24 mb-4" />
        <Shimmer className="h-32 w-full" />
      </div>
    );
  }

  if (!data || data.length < 2) {
    return (
      <div className="p-6 bg-surface-low border border-outline-variant/10">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">{platformName}</span>
        <div className="text-on-surface-variant font-mono text-xs mt-4 text-center py-8 opacity-50">Insufficient data</div>
      </div>
    );
  }

  const W = 400;
  const H = 150;
  const PAD = { top: 20, right: 15, bottom: 25, left: 40 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;

  const minRating = Math.min(...data.map(d => d.rating)) - 50;
  const maxRating = Math.max(...data.map(d => d.rating)) + 50;
  const minDate = data[0].date;
  const maxDate = data[data.length - 1].date;
  const dateRange = maxDate - minDate || 1;
  const ratingRange = maxRating - minRating || 1;

  const points = data.map((d, i) => ({
    x: PAD.left + (d.date - minDate) / dateRange * chartW,
    y: PAD.top + (1 - (d.rating - minRating) / ratingRange) * chartH,
    data: d,
    idx: i,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = linePath + ` L ${points[points.length - 1].x} ${H - PAD.bottom} L ${points[0].x} ${H - PAD.bottom} Z`;

  // Y-axis ticks
  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = Math.round(minRating + (ratingRange * i) / 4);
    const y = PAD.top + (1 - i / 4) * chartH;
    return { val, y };
  });

  return (
    <div className="p-6 bg-surface-low border border-outline-variant/10">
      <div className="flex justify-between items-center mb-3">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">{platformName}</span>
        <span className="font-mono text-[10px]" style={{ color }}>
          {data[data.length - 1].rating}
        </span>
      </div>
      <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {yTicks.map((tick, i) => (
          <g key={i}>
            <line x1={PAD.left} y1={tick.y} x2={W - PAD.right} y2={tick.y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
            <text x={PAD.left - 5} y={tick.y + 3} textAnchor="end" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">
              {tick.val}
            </text>
          </g>
        ))}

        {/* Area fill */}
        <path d={areaPath} fill={color} opacity="0.08" />

        {/* Line */}
        <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />

        {/* Data points (on hover) */}
        {points.map((p) => (
          <circle
            key={p.idx}
            cx={p.x}
            cy={p.y}
            r={hovered === p.idx ? 4 : 2}
            fill={hovered === p.idx ? color : 'transparent'}
            stroke={hovered === p.idx ? color : 'transparent'}
            strokeWidth="1"
            className="transition-all duration-200"
            onMouseEnter={() => setHovered(p.idx)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}

        {/* Hover line & tooltip */}
        {hovered !== null && points[hovered] && (
          <>
            <line
              x1={points[hovered].x} y1={PAD.top} x2={points[hovered].x} y2={H - PAD.bottom}
              stroke={color} strokeWidth="0.5" strokeDasharray="3,3" opacity="0.5"
            />
            <rect
              x={Math.min(points[hovered].x - 40, W - 85)} y={2}
              width="80" height="16" rx="3" fill="rgba(0,0,0,0.8)" stroke={color} strokeWidth="0.5"
            />
            <text
              x={Math.min(points[hovered].x, W - 45)} y={13}
              textAnchor="middle" fill="white" fontSize="8" fontFamily="monospace"
            >
              {points[hovered].data.rating} — {new Date(points[hovered].data.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

/* ─── Difficulty Distribution (Donut + Bars) ─── */
function DifficultyChart({
  cfData,
  lcData,
  ccData,
  loading,
}: {
  cfData: DifficultyBucket[] | undefined;
  lcData: DifficultyBucket[] | undefined;
  ccData: DifficultyBucket[] | undefined;
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="p-6 md:p-8 bg-surface-low border border-outline-variant/10">
        <Shimmer className="h-4 w-40 mb-6" />
        <Shimmer className="h-48 w-full" />
      </div>
    );
  }

  // LC donut
  const lcTotal = (lcData || []).reduce((s, d) => s + d.count, 0);

  // CF bar chart
  const cfMax = Math.max(1, ...(cfData || []).map(d => d.count));

  return (
    <div className="p-6 md:p-8 bg-surface-low border border-outline-variant/10">
      <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest block mb-6">
        Problem Distribution
      </span>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LeetCode — Donut */}
        {lcData && lcData.length > 0 && (
          <div>
            <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-4">LeetCode</div>
            <div className="flex items-center gap-6">
              <svg viewBox="0 0 120 120" className="w-28 h-28 flex-shrink-0">
                {(() => {
                  let cumAngle = -90;
                  return lcData.map((d, i) => {
                    const angle = (d.count / lcTotal) * 360;
                    const startAngle = cumAngle;
                    cumAngle += angle;
                    const endAngle = cumAngle;
                    const startRad = (startAngle * Math.PI) / 180;
                    const endRad = (endAngle * Math.PI) / 180;
                    const largeArc = angle > 180 ? 1 : 0;
                    const x1 = 60 + 45 * Math.cos(startRad);
                    const y1 = 60 + 45 * Math.sin(startRad);
                    const x2 = 60 + 45 * Math.cos(endRad);
                    const y2 = 60 + 45 * Math.sin(endRad);
                    const ix1 = 60 + 28 * Math.cos(endRad);
                    const iy1 = 60 + 28 * Math.sin(endRad);
                    const ix2 = 60 + 28 * Math.cos(startRad);
                    const iy2 = 60 + 28 * Math.sin(startRad);
                    return (
                      <path
                        key={i}
                        d={`M ${x1} ${y1} A 45 45 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A 28 28 0 ${largeArc} 0 ${ix2} ${iy2} Z`}
                        fill={d.color}
                        opacity="0.85"
                        className="hover:opacity-100 transition-opacity"
                      />
                    );
                  });
                })()}
                <text x="60" y="57" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="Space Grotesk, sans-serif">
                  {lcTotal}
                </text>
                <text x="60" y="70" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="monospace">
                  SOLVED
                </text>
              </svg>
              <div className="flex flex-col gap-2">
                {lcData.map((d, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: d.color }} />
                    <span className="font-mono text-xs text-on-surface-variant">{d.label}</span>
                    <span className="font-mono text-xs font-bold ml-auto">{d.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Codeforces — Horizontal bars */}
        {cfData && cfData.length > 0 && (
          <div>
            <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-4">Codeforces</div>
            <div className="space-y-2">
              {cfData.map((d, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="font-mono text-[9px] text-on-surface-variant w-16 text-right shrink-0">{d.label}</span>
                  <div className="flex-1 h-4 bg-surface-highest/30 rounded-sm overflow-hidden relative">
                    <div
                      className="h-full rounded-sm transition-all duration-700 ease-out"
                      style={{
                        width: `${(d.count / cfMax) * 100}%`,
                        backgroundColor: d.color,
                        opacity: 0.75,
                      }}
                    />
                  </div>
                  <span className="font-mono text-[10px] w-8 text-right">{d.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CodeChef — Horizontal bars */}
        {ccData && ccData.length > 0 && (
          <div className="lg:col-span-2">
            <div className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider mb-4">CodeChef</div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {ccData.map((d, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="font-mono text-[9px] text-on-surface-variant w-16 text-right shrink-0">{d.label}</span>
                  <div className="flex-1 h-3 bg-surface-highest/30 rounded-sm overflow-hidden">
                    <div
                      className="h-full rounded-sm"
                      style={{
                        width: `${(d.count / Math.max(1, ...ccData.map(cd => cd.count))) * 100}%`,
                        backgroundColor: d.color,
                        opacity: 0.75,
                      }}
                    />
                  </div>
                  <span className="font-mono text-[9px] w-6 text-right">{d.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Topic Heatmap ─── */
function TopicHeatmap({ topics, loading }: { topics: TopicCount[]; loading: boolean }) {
  if (loading) {
    return (
      <div className="p-6 md:p-8 bg-surface-low border border-outline-variant/10">
        <Shimmer className="h-4 w-32 mb-6" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <Shimmer key={i} className="h-8 w-16" />
          ))}
        </div>
      </div>
    );
  }

  if (!topics || topics.length === 0) return null;

  const maxCount = topics[0]?.count || 1;
  const top30 = topics.slice(0, 30);

  return (
    <div className="p-6 md:p-8 bg-surface-low border border-outline-variant/10">
      <div className="flex justify-between items-center mb-6">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-widest">
          Topic Distribution
        </span>
        <span className="font-mono text-[10px] text-on-surface-variant">
          {topics.length} topics
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {top30.map((topic, i) => {
          const intensity = Math.max(0.15, topic.count / maxCount);
          return (
            <div
              key={i}
              className="px-3 py-1.5 border rounded-sm font-mono text-[10px] md:text-xs hover:border-signal-green/40 transition-all duration-300 group relative"
              style={{
                backgroundColor: `rgba(0, 255, 65, ${intensity * 0.15})`,
                borderColor: `rgba(0, 255, 65, ${intensity * 0.3})`,
              }}
            >
              <span className="text-on-surface-variant group-hover:text-on-surface transition-colors">
                {topic.tag}
              </span>
              <span className="ml-2 text-signal-green font-bold">{topic.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Total Stats Banner ─── */
function TotalBanner({ total, loading }: { total: number; loading: boolean }) {
  if (loading) {
    return (
      <div className="p-8 md:p-10 bg-surface-low border border-outline-variant/10 flex flex-col items-center justify-center">
        <Shimmer className="h-12 w-24 mb-3" />
        <Shimmer className="h-3 w-40" />
      </div>
    );
  }

  return (
    <div className="p-8 md:p-10 bg-surface-low border border-outline-variant/10 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-signal-green/20 transition-all duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-signal-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="text-5xl md:text-6xl font-headline font-bold relative z-10">
        <CountUp end={total} suffix="+" />
      </div>
      <div className="text-on-surface-variant font-mono text-xs uppercase mt-3 tracking-widest relative z-10">
        Total Problems Solved
      </div>
      <div className="text-on-surface-variant font-mono text-[10px] uppercase mt-1 tracking-tighter relative z-10">
        Across All Platforms
      </div>
    </div>
  );
}

/* ─── Main Section ─── */
export default function StatsSection() {
  const stats = useCPStats();

  const cfProfile = stats.codeforces?.profile;
  const lcProfile = stats.leetcode?.profile;
  const ccProfile = stats.codechef?.profile;

  return (
    <section id="stats" className="min-h-screen py-20 px-6 md:px-12 lg:px-20 bg-surface-lowest flex flex-col justify-center">
      <div className="mx-auto w-full max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-4">
          <div>
            <span className="font-mono text-xs text-signal-green uppercase tracking-widest block mb-3">
              // 01. Competitive Programming
            </span>
            <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight">
              COMPETITIVE_PROGRAMMING
            </h2>
          </div>
          <span className="font-mono text-sm text-on-surface-variant flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-signal-green animate-pulse" />
            LIVE DATA
          </span>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {/* Total Banner */}
          <TotalBanner total={stats.totalProblemsSolved} loading={stats.loading} />

          {/* Platform Cards */}
          <PlatformCard
            name="Codeforces"
            icon={<CFIcon />}
            color="#1890FF"
            rating={cfProfile?.rating || 0}
            maxRating={cfProfile?.maxRating || 0}
            rank={cfProfile?.rank || '—'}
            problemsSolved={cfProfile?.problemsSolved || 0}
            profileUrl={cfProfile?.profileUrl || 'https://codeforces.com'}
            loading={stats.loading}
          />
          <PlatformCard
            name="LeetCode"
            icon={<LCIcon />}
            color="#FFA116"
            rating={lcProfile?.rating || 0}
            maxRating={lcProfile?.maxRating || 0}
            rank={lcProfile?.rank || '—'}
            problemsSolved={lcProfile?.problemsSolved || 0}
            profileUrl={lcProfile?.profileUrl || 'https://leetcode.com'}
            loading={stats.loading}
          />

          {/* Combined Heatmap */}
          <div className="md:col-span-2">
            <ActivityHeatmap data={stats.combinedHeatmap} loading={stats.loading} />
          </div>

          {/* CodeChef card */}
          <PlatformCard
            name="CodeChef"
            icon={<CCIcon />}
            color="#5B4638"
            rating={ccProfile?.rating || 0}
            maxRating={ccProfile?.maxRating || 0}
            rank={ccProfile?.rank || '—'}
            problemsSolved={ccProfile?.problemsSolved || 0}
            profileUrl={ccProfile?.profileUrl || 'https://codechef.com'}
            loading={stats.loading}
          />

          {/* Rating Graphs */}
          <RatingGraph
            data={stats.codeforces?.ratingHistory || []}
            color="#1890FF"
            platformName="Codeforces Rating"
            loading={stats.loading}
          />
          <RatingGraph
            data={stats.leetcode?.ratingHistory || []}
            color="#FFA116"
            platformName="LeetCode Rating"
            loading={stats.loading}
          />
          <RatingGraph
            data={stats.codechef?.ratingHistory || []}
            color="#5B4638"
            platformName="CodeChef Rating"
            loading={stats.loading}
          />

          {/* Difficulty Distribution */}
          <div className="md:col-span-3">
            <DifficultyChart
              cfData={stats.codeforces?.difficultyDistribution}
              lcData={stats.leetcode?.difficultyDistribution}
              ccData={stats.codechef?.difficultyDistribution}
              loading={stats.loading}
            />
          </div>

          {/* Topic Heatmap */}
          <div className="md:col-span-3">
            <TopicHeatmap topics={stats.combinedTopics} loading={stats.loading} />
          </div>
        </div>
      </div>
    </section>
  );
}
