"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function Flower() {
  const flowerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = flowerRef.current;

    if (!el) return;

    gsap.fromTo(
      el,
      { x: 0, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 2.5,
        ease: "power3.out",
      }
    );

    gsap.to(el, {
      rotation: 360,
      duration: 6,
      ease: "linear",
      repeat: -1,
    });
  }, []);

  return (
    <div
      ref={flowerRef}
      className="w-[140px] h-[140px] relative"
    >
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-[70px] h-[70px] bg-pink-400 rounded-full left-1/2 top-1/2"
          style={{
            transform: `rotate(${i * 60}deg) translate(40px)`,
            transformOrigin: "0 0",
          }}
        />
      ))}

      <div className="absolute w-[50px] h-[50px] bg-yellow-400 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
