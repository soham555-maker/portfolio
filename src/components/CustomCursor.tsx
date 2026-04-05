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
    if (isMobile) {
      document.body.style.cursor = 'auto';
      return;
    }

    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    let mouseX = -100;
    let mouseY = -100;
    let trailX = -100;
    let trailY = -100;
    
    let currentCursorX = -100;
    let currentCursorY = -100;
    
    let isInteractive = false;
    let targetRect: DOMRect | null = null;

    const getWordRectUnderCursor = (x: number, y: number): DOMRect | null => {
      const root = document as any;
      let node: Node | null = null;
      let offset = 0;
      
      try {
        if (root.caretRangeFromPoint) {
          const range = root.caretRangeFromPoint(x, y);
          if (range) {
            node = range.startContainer;
            offset = range.startOffset;
          }
        } else if (root.caretPositionFromPoint) {
          const pos = root.caretPositionFromPoint(x, y);
          if (pos) {
            node = pos.offsetNode;
            offset = pos.offset;
          }
        }

        if (node && node.nodeType === 3 && node.nodeValue) {
           const text = node.nodeValue;
           let start = offset;
           
           if (start >= text.length) start = text.length - 1;
           if (text[start]?.trim() === '') {
             if (start > 0 && text[start - 1].trim() !== '') {
               start--;
             } else {
               return null;
             }
           }
           
           while (start > 0 && /\S/.test(text[start - 1])) start--;
           let end = start;
           while (end < text.length && /\S/.test(text[end])) end++;
           
           if (start !== end) {
             const range = document.createRange();
             range.setStart(node, start);
             range.setEnd(node, end);
             return range.getBoundingClientRect();
           }
        }
      } catch (err) {
        // Ignore cross-origin iframe errors
      }
      return null;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement;
      isInteractive = !!target.closest('a, button, [role="button"], input, textarea, .group, .cursor-pointer');

      const wordRect = getWordRectUnderCursor(mouseX, mouseY);
      if (wordRect) {
         targetRect = wordRect;
      } else if (targetRect) {
         const distX = Math.max(targetRect.left - mouseX, 0, mouseX - targetRect.right);
         const distY = Math.max(targetRect.top - mouseY, 0, mouseY - targetRect.bottom);
         const distance = Math.sqrt(distX * distX + distY * distY);
         
         if (distance > 30) {
           targetRect = null;
         }
      }
    };

    const animate = () => {
      // Trail follows with delay
      trailX += (mouseX - trailX) * 0.15;
      trailY += (mouseY - trailY) * 0.15;
      trail.style.left = `${trailX}px`;
      trail.style.top = `${trailY}px`;
      
      // Apply dynamic styles
      if (targetRect && !isInteractive) {
        const targetX = targetRect.left + targetRect.width / 2;
        const targetY = targetRect.top + targetRect.height / 2;
        
        // Smooth magnetic snap
        currentCursorX += (targetX - currentCursorX) * 0.3;
        currentCursorY += (targetY - currentCursorY) * 0.3;
        
        cursor.style.left = `${currentCursorX}px`;
        cursor.style.top = `${currentCursorY}px`;
        
        cursor.style.width = `${targetRect.width + 12}px`;
        cursor.style.height = `${targetRect.height + 8}px`;
        cursor.style.borderRadius = '8px';
        cursor.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
        cursor.style.backdropFilter = 'none';
        cursor.style.filter = 'none';
        const anyCursor = cursor as any;
        if (anyCursor.style.WebkitBackdropFilter !== undefined) {
             anyCursor.style.WebkitBackdropFilter = 'none';
        }
        cursor.style.borderColor = 'rgba(255, 255, 255, 0.4)';
        cursor.style.transform = 'translate(-50%, -50%)';
        cursor.style.mixBlendMode = 'normal';
        trail.style.opacity = '1';
        trail.style.transform = 'translate(-50%, -50%) scale(0.8)';
        trail.style.backgroundColor = '#00FF41';
      } else if (isInteractive) {
        currentCursorX = mouseX;
        currentCursorY = mouseY;
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
        
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.borderRadius = '50%';
        cursor.style.backgroundColor = 'rgba(0, 255, 65, 0.1)';
        cursor.style.backdropFilter = 'none';
        const anyCursor = cursor as any;
        if (anyCursor.style.WebkitBackdropFilter !== undefined) {
             anyCursor.style.WebkitBackdropFilter = 'none';
        }
        cursor.style.borderColor = 'rgba(0, 255, 65, 0.8)';
        cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        cursor.style.mixBlendMode = 'difference';
        trail.style.opacity = '0.5';
        trail.style.transform = 'translate(-50%, -50%) scale(1)';
        trail.style.backgroundColor = '#00FF41';
      } else {
        currentCursorX = mouseX;
        currentCursorY = mouseY;
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
        
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.borderRadius = '50%';
        cursor.style.backgroundColor = 'transparent';
        cursor.style.backdropFilter = 'none';
        const anyCursor = cursor as any;
        if (anyCursor.style.WebkitBackdropFilter !== undefined) {
             anyCursor.style.WebkitBackdropFilter = 'none';
        }
        cursor.style.borderColor = '#00FF41';
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.mixBlendMode = 'difference';
        trail.style.opacity = '0.5';
        trail.style.transform = 'translate(-50%, -50%) scale(1)';
        trail.style.backgroundColor = '#00FF41';
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed z-[9999] pointer-events-none"
        style={{
          width: '20px',
          height: '20px',
          border: '1.5px solid #00FF41',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, border-radius 0.2s ease, transform 0.15s ease-out, backdrop-filter 0.2s ease, -webkit-backdrop-filter 0.2s ease',
          mixBlendMode: 'difference',
        }}
      />
      <div
        ref={trailRef}
        className="fixed z-[9998] pointer-events-none transition-opacity duration-200"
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
