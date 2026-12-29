"use client";

import { Fragment, useState } from "react";
import { quizRounds } from "@/content/site";

export default function Quiz() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const { claims: texts, lie } = quizRounds[round];
  const answered = picked !== null;
  const isLast = round === quizRounds.length - 1;

  const claims = texts.map((text, i) => ({
    text,
    light: !answered ? "transparent" : i === lie ? "#C62F1D" : "#FFFFFF",
    verdict: !answered ? "Red light this one" : i === lie ? "No lift. That was the lie." : "Good lift. True.",
    pick: () => {
      if (answered) return;
      setPicked(i);
      if (i === lie) setScore(score + 1);
    },
  }));
  const quizLine = !answered
    ? `Round ${round + 1} of ${quizRounds.length}`
    : `${picked === lie ? "Good call, judge." : "Got you."} ${score} right so far.`;
  const nextLabel = isLast ? "Start over" : "Next round";
  const nextRound = () => {
    setPicked(null);
    setRound(isLast ? 0 : round + 1);
    if (isLast) setScore(0);
  };

  return (
    <section id="lie" style={{ background: "#F08A6C" }}>
      <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "88px 24px" }}>
        <h2
          style={{
            margin: "0 0 12px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "clamp(30px, 3.6vw, 44px)",
            lineHeight: "1.2",
          }}
        >
          Two good lifts, one no-lift
        </h2>
        <p style={{ margin: "0 0 32px", maxWidth: "34em" }}>
          You&apos;re the judge. Two of these are true. Give the red light to the lie.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
          }}
        >
          {claims.map((c, cIndex) => (
            <Fragment key={cIndex}>
              <button
                type="button"
                onClick={c.pick}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "28px",
                  minHeight: "190px",
                  padding: "24px",
                  border: "0",
                  borderRadius: "28px",
                  textAlign: "left",
                  cursor: "pointer",
                  background: "#FFFBF4",
                  color: "#1E3A44",
                  font: "500 21px/1.4 var(--font-sans), sans-serif",
                }}
              >
                <span>{c.text}</span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    fontSize: "16px",
                    fontWeight: "700",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      border: "2px solid #1E3A44",
                      background: c.light,
                    }}
                  ></span>
                  {c.verdict}
                </span>
              </button>
            </Fragment>
          ))}
        </div>
        <div
          style={{
            marginTop: "28px",
            minHeight: "48px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px 24px",
          }}
        >
          <p aria-live="polite" style={{ margin: "0", fontWeight: "700", fontSize: "20px" }}>
            {quizLine}
          </p>
          {answered && (
            <>
              <button
                type="button"
                onClick={nextRound}
                style={{
                  minHeight: "48px",
                  padding: "0 26px",
                  border: "0",
                  borderRadius: "999px",
                  font: "700 18px var(--font-sans), sans-serif",
                  cursor: "pointer",
                  background: "#1E3A44",
                  color: "#FFFFFF",
                }}
              >
                {nextLabel}
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
