'use client';
import { useEffect, useRef } from 'react';

export default function MouseGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const move = (e) => {
      el.style.left = e.clientX - 200 + 'px';
      el.style.top = e.clientY - 200 + 'px';
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed w-[400px] h-[400px] rounded-full pointer-events-none z-0 transition-[left,top] duration-300 ease-out hidden dark:block"
      style={{
        background: 'radial-gradient(circle, rgba(79,140,255,0.06) 0%, rgba(124,58,237,0.04) 40%, transparent 70%)',
        filter: 'blur(20px)',
      }}
    />
  );
}
