import { memo, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export const Spotlight = memo(function Spotlight() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const spotlight = ref.current;
    if (!spotlight || typeof window === 'undefined') return;

    let canHover = false;
    let prefersReducedMotion = false;
    try {
      canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return;
    }
    if (!canHover || prefersReducedMotion) return;

    const radius = 340;
    let isVisible = false;

    // Actualiza el aura 1:1 en la posición exacta del cursor, sin esperar al siguiente frame.
    const handleMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const x = e.clientX - radius;
      const y = e.clientY - radius;
      spotlight.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      if (!isVisible) {
        isVisible = true;
        spotlight.classList.add('is-visible');
      }
    };

    const handleLeave = () => {
      if (!isVisible) return;
      isVisible = false;
      spotlight.classList.remove('is-visible');
    };

    document.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      document.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [mounted]);

  if (!mounted || typeof document === 'undefined') return null;

  return createPortal(
    <div id="cursor-spotlight" ref={ref} aria-hidden="true" />,
    document.body
  );
});
