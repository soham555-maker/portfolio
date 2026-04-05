'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

const FULL_TEMPLATE = `#include <bits/stdc++.h>
using namespace std;

// ---------- TYPEDEFS ----------
using ll = long long;
using ld = long double;

const ll INF = 1e18;
const ll MOD = 1e9 + 7;

// ---------- MACROS ----------
#define fast_io() ios::sync_with_stdio(0); cin.tie(0); cout.tie(0)
#define pb push_back
#define fi first
#define se second
#define all(v) (v).begin(), (v).end()
#define sfor(i, x, y) for (ll i = (x); i < (y); ++i)

// ---------- DEBUG ----------
template<typename T>
ostream& operator<<(ostream& os, const vector<T>& v) {
    os << "[";
    for (size_t i = 0; i < v.size(); ++i) {
        os << v[i];
        if (i + 1 < v.size()) os << ", ";
    }
    return os << "]";
}



// ---------- SOLVE ----------
void solve() {
    ll n; cin >> n;
    vector<ll> v(n);
    sfor(i, 0, n) cin >> v[i];
    
    // Core logic initialized
    cout << "SOHAM_MARGAJ :: READY -> [OK]\n";
}

int main() {
    fast_io();
    ll t = 1; cin >> t;
    while (t--) solve();
    return 0;
}
`;

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [displayedText, setDisplayedText] = useState("");
  const [fadeOut, setFadeOut] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const finishLoading = useCallback(() => {
    setFadeOut(true);
    setTimeout(onComplete, 800);
  }, [onComplete]);

  useEffect(() => {
    let index = 0;
    const charsPerFrame = 8; // Slower, more readable chunking
    
    const interval = setInterval(() => {
      // Simulate human grouping / terminal packet bursts
      const burst = charsPerFrame + Math.floor(Math.random() * 6);
      index += burst;
      
      if (index >= FULL_TEMPLATE.length) {
        setDisplayedText(FULL_TEMPLATE);
        clearInterval(interval);
        setTimeout(finishLoading, 1500);
      } else {
        setDisplayedText(FULL_TEMPLATE.substring(0, index));
      }
      
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 16); 
    
    return () => clearInterval(interval);
  }, [finishLoading]);

  // Single-pass regex syntax highlighting (One Dark / Hacker Theme)
  const getHighlightedHtml = (code: string) => {
    // Escape HTML first
    const escaped = code.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    
    return escaped.split('\n').map(line => {
      // Handle whole-line comments
      if (line.trim().startsWith('//')) {
        return `<span style="color: #5c6370; font-style: italic;">${line}</span>`;
      }
      
      // Handle inline comments
      let codePart = line;
      let commentPart = '';
      if (line.includes('//')) {
        const parts = line.split('//');
        codePart = parts.shift() || '';
        commentPart = '//' + parts.join('//');
      }

      // Single regex for tokens to prevent rescanning HTML tags
      const regex = /(#include|#define)|\b(using|namespace|template|typename|const|return|for|while|if|else|struct|class|public|private|operator|auto|function|inline)\b|\b(int|ll|ull|ld|void|bool|vector|pair|string|map|set|priority_queue|tree|null_type|less|rb_tree_tag|size_t|ostream|cin|cout|cerr|ios)\b|("[^"]*"|'.*?')|\b(\d+)\b|(&lt;|&gt;|&amp;|\+|-|\*|\/|%|=|!|\||\^|~|\?|:|\(|\)|\[|\]|\{|\}|,|;)/g;

      let highlightedCode = codePart.replace(regex, (match, preprocessor, keyword, type, str, num, operator) => {
        if (preprocessor) return `<span style="color: #c678dd">${match}</span>`; // Purple
        if (keyword) return `<span style="color: #c678dd">${match}</span>`; // Purple
        if (type) return `<span style="color: #e5c07b">${match}</span>`; // Yellow
        if (str) return `<span style="color: #98c379">${match}</span>`; // Green
        if (num) return `<span style="color: #d19a66">${match}</span>`; // Orange
        if (operator) return `<span style="color: #56b6c2">${match}</span>`; // Cyan
        return match;
      });

      if (commentPart) {
        highlightedCode += `<span style="color: #5c6370; font-style: italic;">${commentPart}</span>`;
      }

      return highlightedCode;
    }).join('\n');
  };

  return (
    <div
      className={`fixed inset-0 z-[200] bg-[#0f0f0f] transition-opacity duration-700 ease-in-out ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div 
        ref={scrollRef}
        className="w-full h-full p-8 md:pl-[10%] pt-[3.75rem] overflow-hidden bg-[#0f0f0f] font-mono text-xs md:text-sm leading-relaxed text-[#abb2bf] whitespace-pre-wrap select-none scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="max-w-[1200px]">
          <span dangerouslySetInnerHTML={{ __html: getHighlightedHtml(displayedText) }} />
          <span className="inline-block w-2.5 h-4 md:h-5 bg-[#56b6c2] align-middle ml-1 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
