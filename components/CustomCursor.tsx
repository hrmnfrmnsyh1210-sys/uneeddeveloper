import React, { useEffect, useRef, useState } from "react";

/**
 * Custom brand cursor for fine-pointer desktop devices.
 * Native cursor is only hidden after the custom cursor is successfully mounted.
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
        ring.style.width = "50px";
        ring.style.height = "50px";
        dot.style.width = "4px";
        dot.style.height = "4px";
        dot.style.backgroundColor = "#F4F7FF";
      } else {
        ring.style.width = "34px";
        ring.style.height = "34px";
        dot.style.width = "6px";
        dot.style.height = "6px";
        dot.style.backgroundColor = "#7AE03A";
      }
    };

    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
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
      <style>{`
        @keyframes uned-cursor-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Trailing gradient ring */}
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
          width: 34,
          height: 34,
          transition: "width 220ms cubic-bezier(.22,1,.36,1), height 220ms cubic-bezier(.22,1,.36,1)",
          willChange: "transform",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "9999px",
            background:
              "conic-gradient(from 0deg, #1E9BD1 0deg, #1E9E45 140deg, #7AE03A 230deg, #1E9BD1 360deg)",
            WebkitMask:
              "radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px))",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2.5px), #000 calc(100% - 2px))",
            animation: "uned-cursor-spin 2.6s linear infinite",
            filter: "drop-shadow(0 0 5px rgba(122, 224, 58, 0.55))",
          }}
        />
      </div>

      {/* Center dot */}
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
          transition: "width 180ms ease, height 180ms ease, background-color 180ms ease",
          willChange: "transform",
        }}
      />
    </>
  );
};
