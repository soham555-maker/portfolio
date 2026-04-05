'use client';

const ACHIEVEMENTS = [
  {
    number: '01',
    title: 'ICPC Regionals',
    subtitle: 'Amritapuri (Rank 124/310) & Kanpur (Rank 84/110) // All-India Rank 426',
    date: 'DEC. 2025',
  },
  {
    number: '02',
    title: 'TechExtreme — Tidal Transfer',
    subtitle: 'Winner — 1st Place // Competitive Coding Relay',
    date: 'JAN. 2026',
  },
  {
    number: '03',
    title: 'Technovate 2.0 Hackathon',
    subtitle: 'Finalist — Top 10 // SPIT College, Mumbai',
    date: 'NOV. 2024',
  },
  {
    number: '04',
    title: 'MHT-CET Percentile',
    subtitle: '99.83 Percentile // State Level Engineering Entrance',
    date: '2023',
  },
  {
    number: '05',
    title: 'CP Club VJTI',
    subtitle: 'Ranked 6th among 150+ students in entrance exam',
    date: '2023',
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="min-h-screen py-20 px-6 md:px-12 lg:px-20 bg-surface-lowest relative flex flex-col justify-center">
      <div className="mx-auto w-full">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <span className="font-mono text-xs text-signal-green uppercase tracking-widest block mb-3">
            // 03. Achievements
          </span>
          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight mb-4">
            ACHIEVEMENTS
          </h2>
          <p className="text-on-surface-variant font-mono text-sm max-w-lg uppercase">
            Competitive success and academic achievements.
          </p>
          <div className="w-24 h-[2px] bg-signal-green mt-5" />
        </div>

        {/* Achievement Rows */}
        <div className="space-y-3">
          {ACHIEVEMENTS.map((achievement) => (
            <div
              key={achievement.number}
              className="group flex flex-col md:flex-row md:items-center justify-between py-8 md:py-10 px-6 md:px-10 
                         bg-surface-low border border-outline-variant/10
                         hover:bg-signal-green hover:border-signal-green transition-all duration-500 cursor-default"
            >
              <div className="flex items-start md:items-center gap-6 md:gap-10">
                <span className="font-mono text-xl text-on-surface-variant/50 group-hover:text-black transition-colors shrink-0">
                  {achievement.number}
                </span>
                <div>
                  <h3 className="text-xl md:text-2xl font-headline font-bold group-hover:text-black transition-colors">
                    {achievement.title}
                  </h3>
                  <p className="text-sm font-mono text-on-surface-variant group-hover:text-black/70 transition-colors uppercase tracking-tight mt-1">
                    {achievement.subtitle}
                  </p>
                </div>
              </div>
              <div className="mt-3 md:mt-0 text-left md:text-right pl-16 md:pl-0">
                <span className="font-mono text-sm text-signal-green group-hover:text-black transition-colors">
                  {achievement.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
