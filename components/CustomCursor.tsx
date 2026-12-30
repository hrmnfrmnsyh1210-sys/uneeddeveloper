import React, { useEffect, useRef, useState } from "react";

/**
 * Custom outline cursor for fine-pointer desktop devices.
 * Native cursor is only hidden after the custom cursor is successfully mounted,
 * so the pointer never disappears (including on reduced-motion devices).
 */
export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.documentElement.classList.add("custom-cursor-enabled");
    setVisible(true);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let rafId = 0;

    const placeDot = () => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const placeRing = () => {
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      placeDot();

      const interactive = (e.target as HTMLElement | null)?.closest(
        "a, button, input, select, textarea, label, [role='button']"
      );
      if (interactive) {
        ring.style.width = "44px";
        ring.style.height = "44px";
        ring.style.borderColor = "#7AE03A";
      } else {
        ring.style.width = "28px";
        ring.style.height = "28px";
        ring.style.borderColor = "rgba(244, 247, 255, 0.75)";
      }
    };

    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      placeRing();
      rafId = requestAnimationFrame(tick);
    };

    placeDot();
    placeRing();
    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-enabled");
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          display: visible ? "block" : "none",
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 9999,
          pointerEvents: "none",
          width: 28,
          height: 28,
          borderRadius: 9999,
          border: "1.5px solid rgba(244, 247, 255, 0.75)",
          opacity: 0.9,
          transition:
            "width 200ms ease, height 200ms ease, border-color 200ms ease",
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          display: visible ? "block" : "none",
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 9999,
          pointerEvents: "none",
          width: 6,
          height: 6,
          borderRadius: 9999,
          backgroundColor: "#7AE03A",
          boxShadow: "0 0 10px rgba(122, 224, 58, 0.9)",
          willChange: "transform",
        }}
      />
    </>
  );
};
