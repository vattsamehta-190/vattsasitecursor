"use client";

import { useState } from "react";
import { email } from "@/content/site";

export default function Memory() {
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [memoryHint, setMemoryHint] = useState("");
  const writing = !sent;

  const typeMemory = (event) => {
    setNote(event.target.value);
    setMemoryHint("");
  };
  const typeName = (event) => setName(event.target.value);
  const sendMemory = () => {
    if (!note.trim()) {
      setMemoryHint("It's blank. Give me a hint, at least.");
      return;
    }
    const subject = encodeURIComponent("A memory for you");
    const body = encodeURIComponent(
      `Remember when...\n\n${note.trim()}${name.trim() ? `\n\n${name.trim()}` : ""}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  const anotherMemory = () => {
    setNote("");
    setSent(false);
  };

  return (
    <section id="memory" style={{ background: "#1E3A44", color: "#FFFFFF" }}>
      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "88px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "36px 72px",
        }}
      >
        <div style={{ flex: "1 1 320px", minWidth: "0" }}>
          <h2
            style={{
              margin: "0 0 12px",
              fontFamily: "var(--font-serif), serif",
              fontWeight: "700",
              fontSize: "clamp(30px, 3.6vw, 44px)",
              lineHeight: "1.2",
            }}
          >
            Leave me a memory
          </h2>
          <p style={{ margin: "0", maxWidth: "30em", color: "#D5DEE0" }}>
            Something we did, something I said, the time it all went sideways. Long or short, I want it.
          </p>
        </div>
        <div style={{ flex: "1 1 340px", minWidth: "0", minHeight: "290px" }}>
          {writing && (
            <>
              <label
                htmlFor="memory-text"
                style={{ display: "block", marginBottom: "8px", fontWeight: "700" }}
              >
                Remember when...
              </label>
              <textarea
                id="memory-text"
                rows={4}
                onChange={typeMemory}
                value={note}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  border: "0",
                  borderRadius: "20px",
                  background: "#FFFBF4",
                  color: "#1E3A44",
                  padding: "16px 18px",
                  font: "500 18px/1.5 var(--font-sans), sans-serif",
                  resize: "vertical",
                }}
              ></textarea>
              <label
                htmlFor="memory-name"
                style={{ display: "block", margin: "14px 0 8px", fontWeight: "700" }}
              >
                Your name
              </label>
              <input
                id="memory-name"
                type="text"
                autoComplete="name"
                onChange={typeName}
                value={name}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  border: "0",
                  borderRadius: "20px",
                  background: "#FFFBF4",
                  color: "#1E3A44",
                  height: "48px",
                  padding: "0 18px",
                  font: "500 18px var(--font-sans), sans-serif",
                }}
              />
              <div
                style={{
                  marginTop: "20px",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "12px 20px",
                }}
              >
                <button
                  type="button"
                  onClick={sendMemory}
                  style={{
                    minHeight: "48px",
                    padding: "0 26px",
                    border: "0",
                    borderRadius: "999px",
                    font: "700 18px var(--font-sans), sans-serif",
                    cursor: "pointer",
                    background: "#F08A6C",
                    color: "#1E3A44",
                  }}
                >
                  Send it to me
                </button>
                <span aria-live="polite" style={{ fontSize: "17px" }}>
                  {memoryHint}
                </span>
              </div>
            </>
          )}
          {sent && (
            <>
              <p
                style={{
                  margin: "0 0 20px",
                  fontFamily: "var(--font-serif), serif",
                  fontSize: "28px",
                  lineHeight: "1.4",
                }}
              >
                Your email should have popped open. Hit send and it&apos;s mine.
              </p>
              <button
                type="button"
                onClick={anotherMemory}
                style={{
                  minHeight: "48px",
                  padding: "0 26px",
                  border: "0",
                  borderRadius: "999px",
                  font: "700 18px var(--font-sans), sans-serif",
                  cursor: "pointer",
                  background: "#DCE4D8",
                  color: "#1E3A44",
                }}
              >
                Leave another
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
