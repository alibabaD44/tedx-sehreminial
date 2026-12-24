
import { useEffect, useRef } from 'react';

export default function useSpotlight() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) return;

    let frame;

    const animate = (time) => {
      const rect = stage.getBoundingClientRect();

      const x = rect.width * (0.5 + 0.38 * Math.sin(time / 1300));
      const y = rect.height * (0.5 + 0.3 * Math.cos(time / 700));

      stage.style.setProperty('--mx', `${x}px`);
      stage.style.setProperty('--my', `${y}px`);

      frame = requestAnimationFrame(animate);
    };

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      frame = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  return { heroRef, stageRef };
}
