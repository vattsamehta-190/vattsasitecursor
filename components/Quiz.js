"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { quizRounds } from "@/content/site";

const VERDICTS = [
  "Zero. We should hang out more.",
  "One. We've met, maybe, at a party.",
  "Two. You skim the updates.",
  "Three. Solid. You've been paying attention.",
  "Four. You know me well.",
  "Five for five. Okay, who told you?",
];

const pill = {
  minHeight: "48px",
  padding: "0 26px",
  border: 0,
  borderRadius: "999px",
  font: "700 18px var(--font-sans), sans-serif",
  cursor: "pointer",
  background: "#1E3A44",
  color: "#FFFFFF",
};

export default function Quiz() {
  // One entry per answered round: the position that was picked.
  const [picks, setPicks] = useState([]);
  const [round, setRound] = useState(0);
  const heading = useRef(null);
  const hasMoved = useRef(false);

  const isDone = round === quizRounds.length;
  const score = picks.filter((pick, i) => pick === quizRounds[i].lie).length;

  // The button that was pressed is gone after each step, so keep keyboard focus in the quiz.
  useEffect(() => {
    if (hasMoved.current) heading.current?.focus({ preventScroll: true });
  }, [round]);

  const goTo = (next) => {
    hasMoved.current = true;
    setRound(next);
  };
  const restart = () => {
    setPicks([]);
    goTo(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="lie" style={{ background: "#F08A6C" }}>
        <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "88px 24px" }}>
          <h2
            style={{
              margin: "0 0 12px",
              fontFamily: "var(--font-serif), serif",
              fontSize: "clamp(30px, 3.6vw, 44px)",
              lineHeight: 1.2,
            }}
          >
            How well do you know me?
          </h2>
          <p style={{ margin: "0 0 28px", maxWidth: "34em" }}>
            Two truths and a lie, five times. Tap the lie.
          </p>

          <div aria-hidden="true" style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
            {quizRounds.map(({ lie }, i) => {
              const isAnswered = i < picks.length;
              const isRight = isAnswered && picks[i] === lie;
              return (
                <span
                  key={i}
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: "36px",
                    height: "36px",
                    boxSizing: "border-box",
                    borderRadius: "50%",
                    border: "2px solid #1E3A44",
                    background: isRight ? "#1E3A44" : isAnswered ? "#FFFBF4" : "transparent",
                    color: isRight ? "#FFFFFF" : "#1E3A44",
                    fontSize: "16px",
                    fontWeight: 700,
                  }}
                >
                  {isAnswered ? (isRight ? "✓" : "✗") : i + 1}
                </span>
              );
            })}
          </div>
          <h3
            ref={heading}
            tabIndex={-1}
            style={{ margin: "0 0 20px", fontSize: "20px", lineHeight: 1.4, outline: "none" }}
          >
            {isDone ? "That's all five" : `Round ${round + 1} of ${quizRounds.length}, ${score} right`}
          </h3>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={round}
              initial={{ opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -48 }}
              transition={{ duration: 0.22 }}
            >
              {isDone ? (
                <Result score={score} onRestart={restart} />
              ) : (
                <Round
                  {...quizRounds[round]}
                  picked={picks[round]}
                  onPick={(i) => setPicks([...picks, i])}
                  onNext={() => goTo(round + 1)}
                  isLast={round === quizRounds.length - 1}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}

function Round({ claims, lie, truth, picked, onPick, onNext, isLast }) {
  const isAnswered = picked !== undefined;

  return (
    <>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "16px",
        }}
      >
        {claims.map((claim, i) => {
          const isLie = i === lie;
          const showLie = isAnswered && isLie;
          return (
            <motion.button
              key={claim}
              type="button"
              aria-disabled={isAnswered}
              onClick={() => !isAnswered && onPick(i)}
              whileHover={isAnswered ? undefined : { y: -6 }}
              whileTap={isAnswered ? undefined : { scale: 0.97 }}
              animate={{ rotate: showLie ? -2 : 0 }}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "20px",
                minHeight: "150px",
                padding: "24px",
                border: 0,
                borderRadius: "28px",
                textAlign: "left",
                cursor: isAnswered ? "default" : "pointer",
                background: showLie ? "#1E3A44" : "#FFFBF4",
                color: showLie ? "#FFFFFF" : "#1E3A44",
                font: "500 21px/1.4 var(--font-sans), sans-serif",
              }}
            >
              <span>{claim}</span>
              <span style={{ minHeight: "22px", fontSize: "16px", fontWeight: 700 }}>
                {isAnswered && (isLie ? "The lie" : "True")}
                {isAnswered && i === picked && ", your pick"}
              </span>
            </motion.button>
          );
        })}
      </div>
      <div
        style={{
          marginTop: "24px",
          minHeight: "64px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "12px 24px",
        }}
      >
        <p aria-live="polite" style={{ margin: 0, fontWeight: 700, fontSize: "20px" }}>
          {isAnswered && `${picked === lie ? "You got it." : "Fooled you."} ${truth}`}
        </p>
        {isAnswered && (
          <button type="button" onClick={onNext} style={pill}>
            {isLast ? "See how you did" : "Next round"}
          </button>
        )}
      </div>
    </>
  );
}

function Result({ score, onRestart }) {
  return (
    <div style={{ padding: "clamp(28px, 4vw, 48px)", borderRadius: "28px", background: "#FFFBF4" }}>
      <p
        style={{
          margin: "0 0 24px",
          fontFamily: "var(--font-serif), serif",
          fontWeight: 700,
          fontSize: "clamp(28px, 4vw, 44px)",
          lineHeight: 1.25,
        }}
      >
        {VERDICTS[score]}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 28px" }}>
        <button type="button" onClick={onRestart} style={pill}>
          Play again
        </button>
        <a href="#memory" style={{ padding: "10px 0", fontWeight: 700 }}>
          Know something I left out? Leave me a memory
        </a>
      </div>
    </div>
  );
}
