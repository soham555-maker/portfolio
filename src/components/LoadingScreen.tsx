'use client';

import { useState, useEffect, useCallback } from 'react';

const CODE_LINES = [
  { text: '#include <bits/stdc++.h>', color: 'text-[#c586c0]' },
  { text: 'using namespace std;', color: 'text-[#9cdcfe]' },
  { text: '', color: '' },
  { text: '#define int long long', color: 'text-[#c586c0]' },
  { text: '#define endl "\\n"', color: 'text-[#c586c0]' },
  { text: '#define MOD 1000000007', color: 'text-[#c586c0]' },
  { text: '', color: '' },
  { text: 'void solve() {', color: 'text-[#dcdcaa]' },
  { text: '    // Initializing portfolio...', color: 'text-[#6a9955]' },
  { text: '    string name = "SOHAM_MARGAJ";', color: 'text-[#ce9178]' },
  { text: '    string role = "CP_ENTHUSIAST";', color: 'text-[#ce9178]' },
  { text: '    int problems_solved = 500;', color: 'text-[#b5cea8]' },
  { text: '    cout << name << " :: READY" << endl;', color: 'text-[#9cdcfe]' },
  { text: '}', color: 'text-[#dcdcaa]' },
  { text: '', color: '' },
  { text: 'int32_t main() {', color: 'text-[#dcdcaa]' },
  { text: '    ios::sync_with_stdio(0);', color: 'text-[#9cdcfe]' },
  { text: '    cin.tie(0);', color: 'text-[#9cdcfe]' },
  { text: '    int t; cin >> t;', color: 'text-[#9cdcfe]' },
  { text: '    while(t--) solve();', color: 'text-[#c586c0]' },
  { text: '    return 0;', color: 'text-[#b5cea8]' },
  { text: '}', color: 'text-[#dcdcaa]' },
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileProgress, setCompileProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  const finishLoading = useCallback(() => {
    setFadeOut(true);
    setTimeout(onComplete, 800);
  }, [onComplete]);

  // Typewriter effect
  useEffect(() => {
    if (isCompiling) return;
    if (visibleLines >= CODE_LINES.length) {
      setIsCompiling(true);
      return;
    }

    const currentLine = CODE_LINES[visibleLines];
    if (currentLine.text === '') {
      const timer = setTimeout(() => {
        setVisibleLines(v => v + 1);
        setCurrentCharIndex(0);
      }, 80);
      return () => clearTimeout(timer);
    }

    if (currentCharIndex < currentLine.text.length) {
      const timer = setTimeout(() => {
        setCurrentCharIndex(c => c + 1);
      }, 15 + Math.random() * 25);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setVisibleLines(v => v + 1);
        setCurrentCharIndex(0);
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [visibleLines, currentCharIndex, isCompiling]);

  // Compile animation
  useEffect(() => {
    if (!isCompiling) return;
    if (compileProgress >= 100) {
      const timer = setTimeout(finishLoading, 400);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => {
      setCompileProgress(p => Math.min(100, p + 3 + Math.random() * 8));
    }, 40);
    return () => clearTimeout(timer);
  }, [isCompiling, compileProgress, finishLoading]);

  return (
    <div
      className={`fixed inset-0 z-[200] bg-[#0a0a0a] flex items-center justify-center transition-opacity duration-700 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="max-w-2xl w-full mx-4">
        {/* Terminal Window */}
        <div className="border border-[#333] rounded-sm overflow-hidden shadow-2xl">
          {/* Window Chrome */}
          <div className="code-window-header px-4 py-3 flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <span className="text-xs font-mono text-[#666] ml-2">
              soham_portfolio.cpp — g++ -O2 -std=c++17
            </span>
          </div>

          {/* Code Area */}
          <div className="bg-[#0d0d0d] p-6 font-mono text-sm leading-relaxed min-h-[400px]">
            {/* Line numbers + code */}
            {CODE_LINES.map((line, i) => {
              if (i > visibleLines) return null;
              const isCurrentLine = i === visibleLines;
              const displayText = isCurrentLine
                ? line.text.substring(0, currentCharIndex)
                : line.text;

              return (
                <div key={i} className="flex gap-4">
                  <span className="text-[#555] select-none w-6 text-right text-xs leading-relaxed">
                    {i + 1}
                  </span>
                  <span className={`${line.color || 'text-[#d4d4d4]'}`}>
                    {displayText}
                    {isCurrentLine && !isCompiling && (
                      <span
                        className="inline-block w-2 h-4 bg-signal-green ml-[1px] align-middle"
                        style={{ animation: 'typewriter-blink 0.8s step-end infinite' }}
                      />
                    )}
                  </span>
                </div>
              );
            })}

            {/* Compile Progress */}
            {isCompiling && (
              <div className="mt-6 space-y-2">
                <div className="flex gap-4">
                  <span className="text-[#555] select-none w-6 text-right text-xs">$</span>
                  <span className="text-signal-green">
                    Compiling soham_portfolio.cpp...
                  </span>
                </div>
                <div className="ml-10">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1 bg-[#222] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-signal-green rounded-full transition-all duration-100"
                        style={{ width: `${compileProgress}%` }}
                      />
                    </div>
                    <span className="text-signal-green text-xs font-mono w-10 text-right">
                      {Math.round(compileProgress)}%
                    </span>
                  </div>
                </div>
                {compileProgress >= 100 && (
                  <div className="flex gap-4">
                    <span className="text-[#555] select-none w-6 text-right text-xs">$</span>
                    <span className="text-signal-green font-bold">
                      ✓ SOHAM_MARGAJ :: PORTFOLIO_READY
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom hint */}
        <div className="text-center mt-6">
          <span className="text-[#444] text-xs font-mono tracking-widest uppercase">
            {isCompiling ? 'Compiling...' : 'Writing code...'}
          </span>
        </div>
      </div>
    </div>
  );
}
