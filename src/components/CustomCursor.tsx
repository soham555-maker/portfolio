'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    let mouseX = -100;
    let mouseY = -100;
    let trailX = -100;
    let trailY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      // Cursor follows immediately
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;

      // Trail follows with delay
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      trail.style.left = `${trailX}px`;
      trail.style.top = `${trailY}px`;

      requestAnimationFrame(animate);
    };

    const handleEnterInteractive = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
      cursor.style.backgroundColor = 'rgba(0, 255, 65, 0.1)';
      cursor.style.borderColor = 'rgba(0, 255, 65, 0.8)';
    };

    const handleLeaveInteractive = () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.backgroundColor = 'transparent';
      cursor.style.borderColor = '#00FF41';
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    // Add hover detect for interactive elements
    const observer = new MutationObserver(() => {
      const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, .group, .cursor-pointer');
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnterInteractive);
        el.removeEventListener('mouseleave', handleLeaveInteractive);
        el.addEventListener('mouseenter', handleEnterInteractive);
        el.addEventListener('mouseleave', handleLeaveInteractive);
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Initial bind
    const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, .group, .cursor-pointer');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleEnterInteractive);
      el.addEventListener('mouseleave', handleLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="fixed z-[9999] pointer-events-none"
        style={{
          width: '20px',
          height: '20px',
          border: '1.5px solid #00FF41',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.3s ease, height 0.3s ease, background-color 0.3s ease, border-color 0.3s ease, transform 0.15s ease-out',
          mixBlendMode: 'difference' as const,
        }}
      />
      {/* Trail */}
      <div
        ref={trailRef}
        className="fixed z-[9998] pointer-events-none"
        style={{
          width: '6px',
          height: '6px',
          backgroundColor: '#00FF41',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: 0.5,
        }}
      />
    </>
  );
}
