"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type CountUpProps = { to: number; suffix?: string; prefix?: string };

/** Counts from zero once visible. The final value is rendered on the server for SEO and no-JS. */
export function CountUp({ to, suffix = "", prefix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(to);
  const [armed, setArmed] = useState(false);

  // Reset to zero after hydration so the count-up has somewhere to start.
  useEffect(() => {
    if (reduced) return;
    const frame = requestAnimationFrame(() => {
      setArmed(true);
      setValue(0);
    });
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  useEffect(() => {
    if (!inView || !armed) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, armed, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value.toLocaleString("en-GB")}
      {suffix}
    </span>
  );
}
