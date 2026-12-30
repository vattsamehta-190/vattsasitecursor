import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "48px 24px 64px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "56px",
      }}
    >
      <div style={{ flex: "1 1 340px", minWidth: "0" }}>
        <p
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            margin: "0 0 28px",
            padding: "8px 16px",
            borderRadius: "999px",
            background: "#F2EBE0",
            color: "#6B5D49",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <MapPin size={14} aria-hidden="true" /> Building in Manhattan, New York
        </p>
        <h1
          style={{
            margin: "0 0 24px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "clamp(36px, 5vw, 62px)",
            lineHeight: "1.16",
            letterSpacing: "-0.01em",
          }}
        >
          Consultant, creator, and <em style={{ color: "#B84A30" }}>builder.</em>
        </h1>
        <p style={{ margin: "0 0 32px", maxWidth: "32em", fontSize: "20px" }}>
          I live by the values of exploration, iteration, and connection. I love building decks that persuade,
          products that ship, and content that helps people level up.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <Link
            href="/journal/november-2026"
            style={{
              padding: "14px 26px",
              borderRadius: "999px",
              background: "#B84A30",
              color: "#FFFFFF",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Read the Journal
          </Link>
          <a
            href="mailto:VattsaMehta@gmail.com"
            style={{
              padding: "12px 24px",
              borderRadius: "999px",
              border: "2px solid #1E3A44",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>
      <div style={{ flex: "1 1 300px", maxWidth: "420px", minWidth: "0", margin: "0 auto" }}>
        <Image
          src="/portrait.jpg"
          alt="Vattsa smiling on a wooden walkway beside a waterfall, with fall leaves behind"
          width={768}
          height={1024}
          priority
          sizes="(max-width: 768px) 100vw, 420px"
          style={{
            display: "block",
            width: "100%",
            aspectRatio: "4 / 5",
            borderRadius: "210px 210px 48px 48px",
            objectFit: "cover",
            objectPosition: "50% 100%",
          }}
        />
      </div>
    </section>
  );
}
