import Image from "next/image";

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
          I build things. Some of them are <em style={{ color: "#B84A30" }}>deadlifts.</em>
        </h1>
        <p style={{ margin: "0 0 16px", maxWidth: "34em", fontSize: "20px" }}>
          Hi, I&apos;m Vattsa. By day I&apos;m a consultant in New York, helping banks fix how they lend.
          Before 8am, I&apos;m usually arguing with a barbell.
        </p>
        <p style={{ margin: "0 0 32px", maxWidth: "34em", fontSize: "20px" }}>
          This is where I keep the receipts: what I&apos;m lifting, what I&apos;m making, and how much ice
          cream was involved.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          <a
            href="#lifts"
            style={{
              padding: "14px 26px",
              borderRadius: "999px",
              background: "#B84A30",
              color: "#FFFFFF",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            See the numbers
          </a>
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
            Say hi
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
