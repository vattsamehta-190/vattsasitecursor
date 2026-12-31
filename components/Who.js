"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { whoWords } from "@/content/site";

const EVERY_MS = 1900;

export default function Who() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const section = useRef(null);
  const isVisible = useInView(section);
  const prefersStill = useReducedMotion();
  const isRolling = isVisible && !isPaused && !prefersStill;

  useEffect(() => {
    if (!isRolling) return undefined;
    const timer = setInterval(() => setIndex((n) => (n + 1) % whoWords.length), EVERY_MS);
    return () => clearInterval(timer);
  }, [isRolling]);

  return (
    <section id="who" ref={section} style={{ background: "#FBE7B2" }}>
      <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "104px 24px" }}>
        <h2
          style={{
            margin: "0 0 28px",
            fontFamily: "var(--font-serif), serif",
            fontSize: "28px",
            lineHeight: 1.3,
          }}
        >
          Who is Vattsa?
        </h2>
        <p className="sr-only">I am a {whoWords.join(", ")}.</p>
        <div
          aria-hidden="true"
          style={{
            fontFamily: "var(--font-serif), serif",
            fontWeight: 700,
            fontSize: "clamp(36px, 8.4vw, 104px)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          <div>I am a</div>
          <div style={{ position: "relative", height: "1.3em", overflow: "hidden", color: "#B84A30" }}>
            <AnimatePresence initial={false}>
              <motion.em
                key={whoWords[index]}
                initial={{ y: "110%", rotate: 4 }}
                animate={{ y: "0%", rotate: 0 }}
                exit={{ y: "-110%", rotate: -4 }}
                transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap", transformOrigin: "0% 50%" }}
              >
                {whoWords[index]}
              </motion.em>
            </AnimatePresence>
          </div>
        </div>
        <p style={{ margin: "32px 0 0", maxWidth: "32em", fontSize: "20px" }}>
          I live in Manhattan, host Gals Getting Rich, and lift heavier things than I used to. On the first of
          every month I write down what worked and what didn&apos;t.
        </p>
        {!prefersStill && (
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            style={{
              marginTop: "20px",
              minHeight: "44px",
              padding: 0,
              border: 0,
              background: "transparent",
              color: "#1E3A44",
              font: "500 16px var(--font-sans), sans-serif",
              textDecoration: "underline",
              cursor: "pointer",
            }}
          >
            {isPaused ? "Keep the words rolling" : "Pause the words"}
          </button>
        )}
      </div>
    </section>
  );
}
