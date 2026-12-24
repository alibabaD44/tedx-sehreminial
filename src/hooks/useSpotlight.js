import { useEffect, useRef } from 'react';

// Ana sayfadaki sahne ışığı efekti
export default function useSpotlight() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current, stage = stageRef.current;
    let pointerSeen = false, frame;
    const set = (x, y) => {
      stage.style.setProperty("--mx", x + "px");
      stage.style.setProperty("--my", y + "px");
    };
    const move = e => {
      pointerSeen = true;
      const r = stage.getBoundingClientRect();
      set(e.clientX - r.left, e.clientY - r.top);
    };
    const leave = () => { pointerSeen = false; };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const loop = t => {
        if (!pointerSeen) {
          const r = stage.getBoundingClientRect();
          set(r.width * (.5 + .38 * Math.sin(t / 1800)), r.height * (.5 + .3 * Math.cos(t / 1300)));
        }
        frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);
  return { heroRef, stageRef };
}
