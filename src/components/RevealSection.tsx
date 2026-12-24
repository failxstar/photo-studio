"use client";

import React, { useEffect, useRef, useState } from "react";

export function RevealSection({
  children,
  className = "",
  delayMs = 0,
  variant = "rise",
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: "rise" | "scale" | "fade";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const hiddenClass =
    variant === "scale"
      ? "opacity-0 scale-[0.96]"
      : variant === "fade"
        ? "opacity-0"
        : "opacity-0 translate-y-6";

  const visibleClass =
    variant === "scale"
      ? "opacity-100 scale-100"
      : variant === "fade"
        ? "opacity-100"
        : "opacity-100 translate-y-0";

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`will-change-[opacity,transform] transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? visibleClass : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}
