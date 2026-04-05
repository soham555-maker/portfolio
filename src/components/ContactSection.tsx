'use client';

export default function ContactSection() {
  const PROFILES = [
    {
      name: 'GitHub',
      url: 'https://github.com/soham555-maker',
      handle: '/soham555-maker',
      icon: (
        <svg className="w-6 h-6 text-signal-green mb-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/soham-margaj',
      handle: '/in/soham-margaj',
      icon: (
        <svg className="w-6 h-6 text-signal-green mb-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      )
    },
    {
      name: 'Email',
      url: 'mailto:ssmargaj_b23@it.vjti.ac.in',
      handle: 'ssmargaj_b23@it.vjti.ac.in',
      icon: (
        <svg className="w-6 h-6 text-signal-green mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      name: 'Phone',
      url: 'tel:+918850065098',
      handle: '+91 88500 65098',
      icon: (
        <svg className="w-6 h-6 text-signal-green mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      )
    },
    {
      name: 'Codeforces',
      url: 'https://codeforces.com/profile/soham_margaj',
      handle: '/soham_margaj',
      icon: (
        <svg className="w-6 h-6 text-signal-green mb-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.672 21 0 20.328 0 19.5V9c0-.828.672-1.5 1.5-1.5h3zm9-4.5c.828 0 1.5.672 1.5 1.5v15c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5v-15c0-.828.672-1.5 1.5-1.5h3zm9 7.5c.828 0 1.5.672 1.5 1.5v7.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5v-7.5c0-.828.672-1.5 1.5-1.5h3z"/>
        </svg>
      )
    },
    {
      name: 'CodeChef',
      url: 'https://www.codechef.com/users/soham_margaj',
      handle: '/soham_margaj',
      icon: (
        <svg className="w-6 h-6 text-signal-green mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 10.982c-1.378-4.181-4.706-7.51-8.887-8.887L12 0 8.887 2.095C4.706 3.473 1.378 6.8 0 10.982L2.095 12 0 13.018c1.378 4.181 4.706 7.51 8.887 8.887L12 24l3.113-2.095c4.181-1.378 7.51-4.706 8.887-8.887L24 13.018 21.905 12 24 10.982zm-12.001 7.2a6.182 6.182 0 11.002-12.364 6.182 6.182 0 01-.002 12.364z"/>
        </svg>
      )
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/soham_margaj',
      handle: '/soham_margaj',
      icon: (
        <svg className="w-6 h-6 text-signal-green mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.513-.514.498-1.366-.038-1.901-.536-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.497 2.337-1.497 3.834s.516 2.852 1.497 3.835l4.494 4.494c.981.981 2.337 1.496 3.834 1.496s2.853-.515 3.835-1.496l2.711-2.622c.514-.514.498-1.366-.038-1.901-.536-.535-1.387-.552-1.902-.038z"/>
        </svg>
      )
    }
  ];

  return (
    <section id="contact" className="min-h-screen py-20 px-6 md:px-12 lg:px-20 flex flex-col justify-center">
      <div className="mx-auto w-full">
        {/* Section label */}
        <div className="mb-12 md:mb-16">
          <span className="font-mono text-xs text-signal-green uppercase tracking-widest block mb-3">
            // 04. Connect
          </span>
          <h2 className="text-3xl md:text-5xl font-headline font-bold tracking-tight mb-4 uppercase">
            PROFILES & CONTACT
          </h2>
          <div className="w-24 h-[2px] bg-signal-green mt-5" />
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PROFILES.map((profile, i) => (
            <a
              key={i}
              href={profile.url}
              target={profile.url.startsWith('http') ? '_blank' : undefined}
              rel={profile.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="p-6 bg-surface-low border border-outline-variant/10 group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-300"
            >
              {profile.icon}
              <div className="font-headline font-bold text-lg">{profile.name}</div>
              <div className="font-mono text-xs text-on-surface-variant group-hover:text-signal-green transition-colors mt-1">
                {profile.handle}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
