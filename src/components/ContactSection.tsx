'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    window.open(`mailto:ssmargaj_b23@it.vjti.ac.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-32 md:py-40 px-6 md:px-12 lg:px-20">
      <div className="mx-auto w-full" style={{ maxWidth: 1200 }}>
        {/* Section label */}
        <div className="mb-16 md:mb-20">
          <span className="font-mono text-xs text-signal-green uppercase tracking-widest block mb-3">
            // 04. Connect
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: CTA + Social */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tighter mb-8 leading-[0.95]">
              LET&apos;S BUILD THE
              <br />
              <span className="text-signal-green">NEXT_PROJECT</span>
            </h2>
            <p className="text-lg text-on-surface-variant mb-12 max-w-md leading-relaxed">
              Open for internships, collaborative projects, and competitive programming partnerships.
            </p>

            {/* Social Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://github.com/soham555-maker"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-surface-low border border-outline-variant/10 group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-300"
              >
                <svg className="w-6 h-6 text-signal-green mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <div className="font-headline font-bold text-lg">GitHub</div>
                <div className="font-mono text-xs text-on-surface-variant group-hover:text-signal-green transition-colors mt-1">
                  /soham555-maker
                </div>
              </a>

              <a
                href="https://linkedin.com/in/soham-margaj"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-surface-low border border-outline-variant/10 group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-300"
              >
                <svg className="w-6 h-6 text-signal-green mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <div className="font-headline font-bold text-lg">LinkedIn</div>
                <div className="font-mono text-xs text-on-surface-variant group-hover:text-signal-green transition-colors mt-1">
                  /in/soham-margaj
                </div>
              </a>

              <a
                href="mailto:ssmargaj_b23@it.vjti.ac.in"
                className="p-6 bg-surface-low border border-outline-variant/10 group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-300"
              >
                <svg className="w-6 h-6 text-signal-green mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div className="font-headline font-bold text-lg">Email</div>
                <div className="font-mono text-xs text-on-surface-variant group-hover:text-signal-green transition-colors mt-1">
                  ssmargaj_b23@it.vjti.ac.in
                </div>
              </a>

              <a
                href="tel:+918850065098"
                className="p-6 bg-surface-low border border-outline-variant/10 group hover:bg-surface-high hover:border-signal-green/20 transition-all duration-300"
              >
                <svg className="w-6 h-6 text-signal-green mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div className="font-headline font-bold text-lg">Phone</div>
                <div className="font-mono text-xs text-on-surface-variant group-hover:text-signal-green transition-colors mt-1">
                  +91 88500 65098
                </div>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-surface-low border border-outline-variant/10 border-t-2 border-t-signal-green p-8 md:p-10">
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="space-y-3">
                <label className="font-mono text-[10px] text-signal-green uppercase tracking-widest">
                  Identify Subject
                </label>
                <input
                  type="text"
                  placeholder="FULL_NAME"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full bg-surface-highest border border-outline-variant/10 p-4 font-mono text-sm focus:outline-none text-on-surface
                             focus:border-signal-green transition-all placeholder:text-outline-variant/50"
                />
              </div>
              <div className="space-y-3">
                <label className="font-mono text-[10px] text-signal-green uppercase tracking-widest">
                  Return Address
                </label>
                <input
                  type="email"
                  placeholder="EMAIL_ID"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full bg-surface-highest border border-outline-variant/10 p-4 font-mono text-sm focus:outline-none text-on-surface
                             focus:border-signal-green transition-all placeholder:text-outline-variant/50"
                />
              </div>
              <div className="space-y-3">
                <label className="font-mono text-[10px] text-signal-green uppercase tracking-widest">
                  System Query
                </label>
                <textarea
                  placeholder="MESSAGE_BODY"
                  rows={5}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full bg-surface-highest border border-outline-variant/10 p-4 font-mono text-sm focus:outline-none text-on-surface
                             focus:border-signal-green transition-all resize-none placeholder:text-outline-variant/50"
                />
              </div>
              <button
                type="submit"
                className="w-full py-5 bg-white text-[#002203] font-headline font-bold uppercase tracking-widest 
                           hover:bg-signal-green transition-all duration-300 text-sm"
              >
                {submitted ? '✓ TRANSMISSION_SENT' : 'INITIATE_TRANSMISSION'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
