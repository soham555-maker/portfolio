export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] w-full py-10 md:py-14 px-6 md:px-12 lg:px-20 border-t border-outline-variant/10">
      <div className="mx-auto flex flex-col md:flex-row justify-between items-center gap-6 w-full" style={{ maxWidth: 1200 }}>
        <div className="font-headline font-bold text-on-surface tracking-tighter text-sm">
          SOHAM_MARGAJ <span className="text-signal-green">//</span> v1.0
        </div>
        <div className="font-headline text-[10px] tracking-widest text-on-surface-variant/60 text-center">
          © 2026 SOHAM MARGAJ. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-8">
          <a
            href="https://linkedin.com/in/soham-margaj"
            target="_blank"
            rel="noopener noreferrer"
            className="font-headline text-[10px] tracking-widest text-on-surface-variant hover:text-signal-green transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/soham555-maker"
            target="_blank"
            rel="noopener noreferrer"
            className="font-headline text-[10px] tracking-widest text-on-surface-variant hover:text-signal-green transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="mailto:ssmargaj_b23@it.vjti.ac.in"
            className="font-headline text-[10px] tracking-widest text-on-surface-variant hover:text-signal-green transition-colors duration-200"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
