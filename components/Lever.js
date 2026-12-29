"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { moments } from "@/content/site";

const FLAVORS = ["#F8C9C4", "#DCE4D8", "#F08A6C"];

export default function Lever() {
  const [pulls, setPulls] = useState(0);
  const [current, setCurrent] = useState(0);
  const [isDown, setIsDown] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const pull = () => {
    clearTimeout(timer.current);
    setIsDown(true);
    setPulls((n) => n + 1);
    // Jump ahead by a random amount, never landing on the same moment twice in a row.
    setCurrent((n) => (n + 1 + Math.floor(Math.random() * (moments.length - 1))) % moments.length);
    timer.current = setTimeout(() => setIsDown(false), 450);
  };

  const leverTurn = isDown ? "rotate(68deg)" : "rotate(8deg)";
  const { when: scoopWhen, text: scoopText } = moments[current];
  const scoops = FLAVORS.slice(0, (pulls % FLAVORS.length) + 1)
    .reverse()
    .map((color) => ({ color }));

  return (
    <section id="lever" style={{ background: "#FBE7B2" }}>
      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "88px 24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "40px 72px",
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
            Pull the lever
          </h2>
          <p style={{ margin: "0 0 28px", maxWidth: "32em" }}>
            Out comes a random bit of my year, plus a scoop. There&apos;s only one lever, so it can&apos;t be
            the wrong one.
          </p>
          <button
            type="button"
            onClick={pull}
            style={{
              minHeight: "48px",
              padding: "0 26px",
              border: "0",
              borderRadius: "999px",
              font: "700 18px var(--font-sans), sans-serif",
              cursor: "pointer",
              background: "#B84A30",
              color: "#FFFFFF",
            }}
          >
            Pull it
          </button>
          <div aria-live="polite" style={{ marginTop: "32px", minHeight: "130px" }}>
            <p style={{ margin: "0 0 6px", fontWeight: "700" }}>{scoopWhen}</p>
            <p
              style={{
                margin: "0",
                maxWidth: "24em",
                fontFamily: "var(--font-serif), serif",
                fontSize: "24px",
                lineHeight: "1.45",
              }}
            >
              {scoopText}
            </p>
          </div>
        </div>
        <div
          style={{ flex: "none", position: "relative", width: "340px", height: "550px", margin: "0 auto" }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "0",
              top: "24px",
              width: "224px",
              height: "112px",
              borderRadius: "32px 32px 16px 16px",
              background: "#1E3A44",
            }}
          ></div>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "24px",
              top: "48px",
              width: "176px",
              height: "60px",
              borderRadius: "14px",
              background: "#F08A6C",
              color: "#1E3A44",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              font: "700 17px var(--font-sans), sans-serif",
            }}
          >
            Vattsa&apos;s year
          </div>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "88px",
              top: "136px",
              width: "48px",
              height: "22px",
              borderRadius: "0 0 12px 12px",
              background: "#1E3A44",
            }}
          ></div>
          <button
            type="button"
            onClick={pull}
            aria-label="Pull the lever"
            style={{
              position: "absolute",
              left: "212px",
              top: "0",
              width: "128px",
              height: "132px",
              padding: "0",
              border: "0",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <span
              className="lever-arm"
              style={{
                position: "absolute",
                left: "16px",
                bottom: "26px",
                width: "12px",
                height: "84px",
                borderRadius: "6px",
                background: "#1E3A44",
                transformOrigin: "50% 100%",
                transform: leverTurn,
                transition: "transform 220ms ease-out",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: "-12px",
                  top: "-18px",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "#B84A30",
                  border: "3px solid #1E3A44",
                  boxSizing: "border-box",
                }}
              ></span>
            </span>
            <span
              style={{
                position: "absolute",
                left: "8px",
                bottom: "12px",
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: "#5A6D74",
              }}
            ></span>
          </button>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "0",
              bottom: "0",
              width: "224px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {scoops.map((sc, scIndex) => (
              <Fragment key={scIndex}>
                <div
                  style={{
                    flex: "none",
                    width: "128px",
                    height: "92px",
                    marginBottom: "-30px",
                    borderRadius: "64px 64px 34px 34px",
                    background: sc.color,
                    border: "3px solid #1E3A44",
                    boxSizing: "border-box",
                  }}
                ></div>
              </Fragment>
            ))}
            <svg
              width="132"
              height="176"
              viewBox="0 0 132 176"
              style={{ flex: "none", position: "relative" }}
            >
              <path
                d="M4 6h124L66 172z"
                fill="#E3A857"
                stroke="#1E3A44"
                strokeWidth="3"
                strokeLinejoin="round"
              ></path>
              <path
                d="M36 8l48 114M66 8l32 76M96 8L48 122M66 8L34 84"
                stroke="#1E3A44"
                strokeWidth="2"
                fill="none"
              ></path>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
