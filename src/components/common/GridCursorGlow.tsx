import { useEffect, useRef } from "react";

/* Must match `background-size` of the grid in `.bg-atmos::before` (index.css). */
const CELL_SIZE = 64;
/* Recycled pool of cell elements — enough for the visible fade-out trail. */
const POOL_SIZE = 24;

/**
 * Fills the background-grid square under the cursor.
 *
 * The grid itself is pure CSS (`.bg-atmos::before`, 64×64px cells anchored at
 * the top-left of the fixed `.bg-atmos` layer). Each highlight is a plain
 * 64×64px element in that same layer, moved with a CSS-pixel `translate()` —
 * so it always lands exactly edge-to-edge on a grid cell at any display
 * scaling. (A canvas version drifted out of alignment under fractional
 * browser zoom / Windows display scaling.)
 *
 * Previous cells fade out over ~650ms; the cell under the cursor stays lit.
 * The layer never intercepts input (`pointer-events: none`), so this works
 * with a mouse (hover) and with touch/pen (tap or drag, identified by
 * `buttons`). It disables itself only for reduced-motion users.
 */
const GridCursorGlow: React.FC = () => {
  const cellsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let current: HTMLSpanElement | null = null;
    let currentKey = "";
    let poolIndex = 0;

    const fadeOut = (el: HTMLSpanElement | null) => {
      if (!el) return;
      el.style.transition = "opacity 650ms ease-out";
      el.style.opacity = "0";
    };

    const paintAt = (clientX: number, clientY: number) => {
      const col = Math.floor(clientX / CELL_SIZE);
      const row = Math.floor(clientY / CELL_SIZE);
      const key = `${col},${row}`;
      if (key === currentKey) return;

      fadeOut(current);
      currentKey = key;

      const el = cellsRef.current[poolIndex % POOL_SIZE] ?? null;
      poolIndex += 1;
      if (!el) return;

      /* Restart cleanly (the pooled cell may still be fading out), snap it
         exactly onto the grid cell, then fade in. */
      el.style.transition = "none";
      el.style.opacity = "0";
      el.style.transform = `translate(${col * CELL_SIZE}px, ${row * CELL_SIZE}px)`;
      void el.offsetWidth; /* commit the snap before starting the transition */
      el.style.transition = "opacity 120ms ease-out";
      el.style.opacity = "1";
      current = el;
    };

    const onPointerMove = (event: PointerEvent) => {
      /* Touch/pen have no hover: only paint while actually touching/dragging. */
      if (event.pointerType === "touch" && event.buttons !== 1) return;
      paintAt(event.clientX, event.clientY);
    };

    const onPointerDown = (event: PointerEvent) => {
      paintAt(event.clientX, event.clientY);
    };

    const onPointerEnd = (event: PointerEvent) => {
      /* Mouse hover continues after mouseup; only touch/pen need the fade. */
      if (event.pointerType === "mouse") return;
      fadeOut(current);
      current = null;
      currentKey = "";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerEnd, { passive: true });
    window.addEventListener("pointercancel", onPointerEnd, { passive: true });
    const onPointerLeave = () => {
      fadeOut(current);
      current = null;
      currentKey = "";
    };
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
    };
  }, []);

  return (
    <div className="grid-cursor" aria-hidden="true">
      {Array.from({ length: POOL_SIZE }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            cellsRef.current[i] = el;
          }}
          className="grid-highlight"
        />
      ))}
    </div>
  );
};

export default GridCursorGlow;
