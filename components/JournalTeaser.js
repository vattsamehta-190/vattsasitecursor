import Link from "next/link";

export default function JournalTeaser() {
  return (
    <section
      id="journal"
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "104px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-end",
        gap: "40px 72px",
      }}
    >
      <blockquote
        style={{
          flex: "2 1 340px",
          minWidth: "0",
          margin: "0",
          fontFamily: "var(--font-serif), serif",
          fontWeight: "700",
          fontSize: "clamp(29px, 4vw, 48px)",
          lineHeight: "1.24",
        }}
      >
        Wanting to be stronger is a mood. <em style={{ color: "#B84A30" }}>Signing up is a plan.</em>
      </blockquote>
      <div style={{ flex: "1 1 280px", minWidth: "0" }}>
        <p style={{ margin: "0 0 20px" }}>
          That&apos;s from the month I registered for a lifting meet before I felt ready. I write one of these
          on the first of every month: what worked, what didn&apos;t, what I&apos;m trying next.
        </p>
        <Link
          href="/journal/november-2026"
          style={{ display: "inline-block", padding: "10px 0", fontWeight: "700" }}
        >
          Read the latest update
        </Link>
      </div>
    </section>
  );
}
