"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type BirdStyle = CSSProperties & {
  "--flight-duration": string;
  "--flight-delay": string;
  "--flight-lift": string;
  "--bird-scale": number;
  "--wing-duration": string;
  "--wing-delay": string;
};

type Flight = {
  id: number;
  direction: "left" | "right";
  birds: BirdStyle[];
};

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

// Wing sprite inspired by https://codepen.io/imdoug/pen/vYZNoYr.
export default function HeroBirds() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [flight, setFlight] = useState<Flight | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let active = false;
    let flightId = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function startFlight() {
      if (!active) return;

      const duration = randomBetween(16, 22);
      const count = flightId === 0 ? 2 : Math.random() < 0.5 ? 1 : 2;
      const stagger = duration * randomBetween(0.12, 0.16);
      const height = randomBetween(16, 30);

      setFlight({
        id: ++flightId,
        direction: Math.random() < 0.5 ? "left" : "right",
        birds: Array.from({ length: count }, (_, index) => ({
          top: height + index * randomBetween(6, 12),
          "--flight-duration": `${duration}s`,
          "--flight-delay": `${index * stagger}s`,
          "--flight-lift": `${-randomBetween(4, 16)}px`,
          "--bird-scale": randomBetween(0.34, 0.46),
          "--wing-duration": `${randomBetween(0.9, 1.3)}s`,
          "--wing-delay": `${-randomBetween(0, 1)}s`,
        })),
      });

      timer = setTimeout(
        () => {
          setFlight(null);
          timer = setTimeout(startFlight, randomBetween(4000, 9000));
        },
        (duration + (count - 1) * stagger) * 1000,
      );
    }

    function updateActivity() {
      const nextActive = inView && !document.hidden && !reducedMotion.matches;
      if (nextActive === active) return;
      active = nextActive;
      clearTimeout(timer);
      setFlight(null);
      if (active) timer = setTimeout(startFlight, randomBetween(500, 1500));
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateActivity();
    });
    observer.observe(container);
    document.addEventListener("visibilitychange", updateActivity);
    reducedMotion.addEventListener("change", updateActivity);

    return () => {
      active = false;
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateActivity);
      reducedMotion.removeEventListener("change", updateActivity);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden motion-reduce:hidden"
    >
      {flight && (
        <div
          key={flight.id}
          data-direction={flight.direction}
          className="absolute inset-0 data-[direction=left]:-scale-x-100"
        >
          {flight.birds.map((style, index) => (
            <span
              key={index}
              style={style}
              className="absolute left-0 h-15 w-11 animate-[hero-bird-flight_var(--flight-duration,18s)_linear_var(--flight-delay,0s)_both] opacity-0"
            >
              <span className="block h-31.25 w-22 origin-top-left scale-(--bird-scale) animate-[hero-bird-wings_var(--wing-duration,1.1s)_steps(10)_var(--wing-delay,0s)_infinite] bg-slate-700/85 mask-[url('/bird-sprite.svg')] mask-size-[auto_100%] mask-no-repeat" />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
