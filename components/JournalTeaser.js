import Link from "next/link";
import { latestUpdate } from "@/content/site";

export default function JournalTeaser() {
  const { month, href, quote, quoteEnd, about } = latestUpdate;

  return (
    <section id="journal" style={{ maxWidth: "1120px", margin: "0 auto", padding: "104px 24px" }}>
      <p style={{ margin: "0 0 8px", fontWeight: 500 }}>The latest monthly update</p>
      <h2
        style={{
          margin: "0 0 32px",
          fontFamily: "var(--font-serif), serif",
          fontSize: "clamp(36px, 5vw, 62px)",
          lineHeight: 1.16,
          letterSpacing: "-0.01em",
        }}
      >
        {month}
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 72px" }}>
        <blockquote
          style={{
            flex: "1 1 340px",
            minWidth: "0",
            margin: "0",
            fontFamily: "var(--font-serif), serif",
            fontSize: "clamp(22px, 2.4vw, 28px)",
            lineHeight: "1.4",
          }}
        >
          {quote} <em style={{ color: "#B84A30" }}>{quoteEnd}</em>
        </blockquote>
        <div style={{ flex: "1 1 340px", minWidth: "0" }}>
          <p style={{ margin: "0 0 20px" }}>{about}</p>
          <Link href={href} style={{ display: "inline-block", padding: "10px 0", fontWeight: "700" }}>
            Read {month}
          </Link>
        </div>
      </div>
    </section>
  );
}
