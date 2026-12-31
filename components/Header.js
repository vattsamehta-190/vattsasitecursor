import Link from "next/link";

export default function Header() {
  return (
    <header
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "4px 32px",
      }}
    >
      <Link
        href="/#top"
        style={{
          fontFamily: "var(--font-serif), serif",
          fontWeight: "700",
          fontSize: "30px",
          textDecoration: "none",
        }}
      >
        Vattsa.
      </Link>
      <nav
        aria-label="Main"
        style={{ display: "flex", flexWrap: "wrap", gap: "0 clamp(20px, 2.5vw, 28px)", fontWeight: "500", fontSize: "17px" }}
      >
        <Link href="/#builds" style={{ padding: "10px 0", textDecoration: "none" }}>
          Work
        </Link>
        <Link href="/#lifts" style={{ padding: "10px 0", textDecoration: "none" }}>
          Lifts
        </Link>
        <Link href="/#numbers" style={{ padding: "10px 0", textDecoration: "none" }}>
          Numbers
        </Link>
        <Link href="/#journal" style={{ padding: "10px 0", textDecoration: "none" }}>
          Journal
        </Link>
        <Link href="/#who" style={{ padding: "10px 0", textDecoration: "none" }}>
          Who
        </Link>
      </nav>
    </header>
  );
}
