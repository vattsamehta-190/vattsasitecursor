"use client";

import { Fragment, useState } from "react";
import { lifting } from "@/content/site";

export default function Lifts() {
  const [isPints, setIsPints] = useState(false);
  const isPounds = !isPints;
  const { goal } = lifting;
  const total = lifting.lifts.reduce((sum, lift) => sum + lift.pounds, 0);
  const percent = Math.min(100, Math.round((total / goal) * 100));
  const heaviest = Math.max(...lifting.lifts.map((lift) => lift.pounds));
  const lifts = lifting.lifts.map((lift) => ({
    name: lift.name,
    value: lift.pounds,
    width: `${(lift.pounds / heaviest) * 100}%`,
  }));
  const unit = isPints ? "pints" : "lb";
  const footnote = isPints
    ? "Calling it a pound a pint. This is a lifting tracker, not a science fair."
    : lifting.source;
  const showPounds = () => setIsPints(false);
  const showPints = () => setIsPints(true);
  const poundsBg = isPounds ? "#FFFBF4" : "transparent";
  const poundsInk = isPounds ? "#1E3A44" : "#FFFFFF";
  const pintsBg = isPints ? "#FFFBF4" : "transparent";
  const pintsInk = isPints ? "#1E3A44" : "#FFFFFF";

  return (
    <section id="lifts" style={{ background: "#1E3A44", color: "#FFFFFF" }}>
      <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "88px 24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "24px 48px",
          }}
        >
          <div style={{ flex: "1 1 340px", minWidth: "0" }}>
            <h2
              style={{
                margin: "0 0 12px",
                fontFamily: "var(--font-serif), serif",
                fontWeight: "700",
                fontSize: "clamp(30px, 3.6vw, 44px)",
                lineHeight: "1.2",
              }}
            >
              The road to {goal}
            </h2>
            <p style={{ margin: "0", maxWidth: "34em", color: "#D5DEE0" }}>
              In 2026 I competed at Lift Off NYC in the open lightweight division and hit nine out of nine
              attempts. Naturally, I decided that wasn&apos;t enough. The goal is 15% more by December 2027.
            </p>
          </div>
          <div
            role="group"
            aria-label="Show weights in"
            style={{ display: "flex", padding: "4px", borderRadius: "999px", background: "#2B4B57" }}
          >
            <button
              type="button"
              onClick={showPounds}
              aria-pressed={isPounds}
              style={{
                minHeight: "44px",
                padding: "0 20px",
                border: "0",
                borderRadius: "999px",
                font: "700 16px var(--font-sans), sans-serif",
                cursor: "pointer",
                background: poundsBg,
                color: poundsInk,
              }}
            >
              Pounds
            </button>
            <button
              type="button"
              onClick={showPints}
              aria-pressed={isPints}
              style={{
                minHeight: "44px",
                padding: "0 20px",
                border: "0",
                borderRadius: "999px",
                font: "700 16px var(--font-sans), sans-serif",
                cursor: "pointer",
                background: pintsBg,
                color: pintsInk,
              }}
            >
              Ice cream
            </button>
          </div>
        </div>

        <div
          style={{
            marginTop: "56px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: "4px 24px",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-serif), serif",
              fontWeight: "700",
              fontSize: "clamp(52px, 8vw, 96px)",
              lineHeight: "1",
            }}
          >
            {total}{" "}
            <span style={{ fontFamily: "var(--font-sans), sans-serif", fontWeight: "500", fontSize: "22px" }}>
              {unit} total
            </span>
          </div>
          <div style={{ fontWeight: "700", fontSize: "20px", color: "#F4A58E" }}>{goal - total} to go</div>
        </div>
        <div
          role="img"
          aria-label={`${total} of ${goal}, ${percent} percent of the goal`}
          style={{
            marginTop: "20px",
            height: "20px",
            borderRadius: "999px",
            background: "#3B5D69",
            overflow: "hidden",
          }}
        >
          <div style={{ width: `${percent}%`, height: "100%", background: "#F08A6C" }}></div>
        </div>
        <div
          style={{
            marginTop: "8px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "16px",
            color: "#D5DEE0",
          }}
        >
          <span>Zero, sitting on the couch</span>
          <span>{goal}</span>
        </div>

        <div style={{ marginTop: "56px", display: "flex", flexDirection: "column", gap: "24px" }}>
          {lifts.map((lift, liftIndex) => (
            <Fragment key={liftIndex}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 16px" }}>
                <div style={{ flex: "0 0 88px", fontWeight: "700", fontSize: "20px" }}>{lift.name}</div>
                <div aria-hidden="true" style={{ flex: "1 1 100px", height: "44px" }}>
                  <div
                    style={{
                      width: lift.width,
                      height: "100%",
                      borderRadius: "0 12px 12px 0",
                      background: "#DCE4D8",
                    }}
                  ></div>
                </div>
                <div style={{ flex: "0 0 100px", fontSize: "20px", textAlign: "right" }}>
                  <strong>{lift.value}</strong> {unit}
                </div>
              </div>
            </Fragment>
          ))}
        </div>
        <p style={{ margin: "40px 0 0", fontSize: "16px", color: "#D5DEE0" }}>{footnote}</p>
      </div>
    </section>
  );
}
