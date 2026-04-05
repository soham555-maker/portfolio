'use client';

import { useState, useEffect } from 'react';

export default function HeroSection({ isReady = true }: { isReady?: boolean }) {
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [phase, setPhase] = useState<'typing1' | 'typing2' | 'done'>('typing1');
  const [showCursor, setShowCursor] = useState(true);

  // Typewriter effect
  useEffect(() => {
    if (!isReady) return;

    const target1 = "SOHAM";
    const target2 = "MARGAJ";
    const delay = 120; // ms per char

    if (phase === 'typing1') {
      if (text1.length < target1.length) {
        const timeout = setTimeout(() => {
          setText1(target1.slice(0, text1.length + 1));
        }, delay);
        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => setPhase('typing2'), delay * 2);
      }
    } else if (phase === 'typing2') {
      if (text2.length < target2.length) {
        const timeout = setTimeout(() => {
          setText2(target2.slice(0, text2.length + 1));
        }, delay);
        return () => clearTimeout(timeout);
      } else {
        setPhase('done');
      }
    }
  }, [text1, text2, phase, isReady]);

  // Blinking cursor effect
  useEffect(() => {
    if (phase === 'done') {
      const interval = setInterval(() => {
        setShowCursor((prev) => !prev);
      }, 530);
      return () => clearInterval(interval);
    } else {
      setShowCursor(true); // Solid cursor while typing
    }
  }, [phase]);
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 relative overflow-hidden grid-bg"
    >
      {/* Decorative wireframe background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-[500px] h-[500px] border border-signal-green/20 rotate-45 animate-pulse" />
          <div className="absolute w-[350px] h-[350px] border border-signal-green/10 -rotate-12" />
          <div className="absolute w-[180px] h-[180px] border border-signal-green/5 rotate-[30deg]" />
        </div>
      </div>

      <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10" style={{ maxWidth: 1200 }}>
        {/* Left: Text */}
        <div className="space-y-8 animate-slide-in-left">
          {/* Status badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-surface-low/80 border-l-2 border-signal-green rounded-r-sm">
            <span className="w-2 h-2 bg-signal-green rounded-full animate-ping" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-signal-green">
              System Active // Open to Work
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-headline font-bold tracking-tighter leading-[0.9] min-h-[120px] md:min-h-[200px]">
            {text1}
            {(phase === 'typing1' || (!text1 && isReady)) && (
              <span className={`inline-block w-[0.15em] h-[0.7em] bg-white translate-y-[10%] ml-2 ${!showCursor ? 'opacity-0' : 'opacity-100'}`}></span>
            )}
            <br />
            <span className="text-signal-green">{text2}</span>
            {(phase !== 'typing1' || text1.length > 0) && (
              <span className={`inline-block w-[0.15em] h-[0.7em] bg-signal-green translate-y-[10%] ml-2 transition-opacity duration-100 ${!showCursor ? 'opacity-0' : 'opacity-100'}`}></span>
            )}
          </h1>

          <p className="text-lg md:text-xl font-mono text-on-surface-variant max-w-md leading-relaxed">
            {'>'} Competitive Programmer &<br />
            Full-Stack Developer
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#work"
              className="px-8 py-4 bg-white text-[#002203] font-headline font-bold hover:bg-signal-green transition-colors duration-300 text-sm tracking-wider"
            >
              VIEW_PROJECTS
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-outline-variant/40 hover:border-signal-green hover:text-signal-green transition-all duration-300 font-headline font-bold text-sm tracking-wider"
            >
              CONTACT_ME
            </a>
          </div>

          {/* Tech stack quick tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {['C++', 'Python', 'React', 'Next.js', 'Node.js', 'ML'].map(tech => (
              <span
                key={tech}
                className="px-3 py-1.5 text-[10px] font-mono border border-outline-variant/20 text-on-surface-variant 
                           hover:border-signal-green/50 hover:text-signal-green transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Animated wireframe geometry */}
        <div className="hidden lg:flex justify-center relative animate-scale-in">
          <div className="w-80 h-80 xl:w-96 xl:h-96 relative group cursor-crosshair">
            <div className="absolute inset-0 border-2 border-signal-green/40 group-hover:scale-110 transition-transform duration-700 ease-out" />
            <div className="absolute inset-4 border border-signal-green/20 rotate-12 group-hover:rotate-45 transition-transform duration-1000" />
            <div className="absolute inset-10 border border-signal-green/10 -rotate-6 group-hover:-rotate-90 transition-transform duration-1000" />
            <div className="absolute inset-16 border border-signal-green/5 rotate-[25deg] group-hover:rotate-[180deg] transition-transform duration-[2000ms]" />

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-signal-green text-6xl xl:text-7xl opacity-80 animate-float font-mono font-light">
                {'</>'}
              </div>
            </div>

            {/* Data overlays */}
            <div className="absolute -top-6 -right-6 font-mono text-[10px] text-signal-green bg-surface/90 px-3 py-1.5 border border-signal-green/20 backdrop-blur-sm">
              VJTI // B.Tech IT
            </div>
            <div className="absolute -bottom-6 -left-6 font-mono text-[10px] text-on-surface-variant bg-surface/90 px-3 py-1.5 border border-outline-variant/20 backdrop-blur-sm">
              ICPC Regionalist
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-12 font-mono text-[10px] text-signal-green/60 bg-surface/90 px-3 py-1.5 backdrop-blur-sm">
              CGPA: 7.86
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="w-[1px] h-14 bg-gradient-to-b from-transparent via-signal-green/30 to-signal-green/60 animate-pulse" />
        <span className="font-mono text-[9px] tracking-[0.25em] text-on-surface-variant/60 uppercase">
          scroll
        </span>
      </div>
    </section>
  );
}
