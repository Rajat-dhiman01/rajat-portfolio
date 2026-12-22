import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function useCardGlow(cardRef) {
  const glowRef = useRef(null);
  const frame = useRef(0);
  const pointer = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function onMouseMove(event) {
    if (reduced || !window.matchMedia("(hover: hover)").matches) return;
    pointer.current = { x: event.clientX, y: event.clientY };
    if (frame.current) return;

    // The border and tilt share one measurement of the stationary outer card.
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const card = cardRef.current;
      const glow = glowRef.current;
      if (!card || !glow) return;
      const rect = card.getBoundingClientRect();
      const dx = pointer.current.x - rect.left - rect.width / 2;
      const dy = pointer.current.y - rect.top - rect.height / 2;
      const angle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      glow.style.setProperty("--ga", angle + "deg");
      glow.style.setProperty("--go", "1");
      card.style.setProperty("--tilt", "rotateY(" + dx / 45 + "deg) rotateX(" + -dy / 45 + "deg)");
    });
  }

  function onMouseLeave() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    glowRef.current?.style.setProperty("--go", "0");
    cardRef.current?.style.removeProperty("--tilt");
  }

  return { glowRef, onMouseMove, onMouseLeave };
}
