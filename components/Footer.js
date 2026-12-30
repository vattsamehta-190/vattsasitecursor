export default function Footer() {
  return (
    <footer style={{ background: "#1E3A44", color: "#FFFFFF" }}>
      <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "80px 24px 40px" }}>
        <h2
          style={{
            margin: "0 0 12px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "clamp(30px, 3.6vw, 44px)",
            lineHeight: "1.2",
          }}
        >
          Let&apos;s Connect
        </h2>
        <p style={{ margin: "0 0 28px", maxWidth: "34em", color: "#D5DEE0" }}>
          Want to collaborate or swap ideas? I&apos;m prioritizing community and connection right now, so
          I&apos;m just a quick reply away.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 32px", fontWeight: "700" }}>
          <a href="mailto:VattsaMehta@gmail.com" style={{ padding: "10px 0", color: "#FFFFFF" }}>
            Email me
          </a>
          <a href="https://www.instagram.com/thevattsanator/" style={{ padding: "10px 0", color: "#FFFFFF" }}>
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/in/vattsa-mehta-676620113/"
            style={{ padding: "10px 0", color: "#FFFFFF" }}
          >
            LinkedIn
          </a>
        </div>
        <p style={{ margin: "56px 0 0", fontSize: "16px", color: "#D5DEE0" }}>
          © 2026 Vattsa Mehta. Built with intent.
        </p>
      </div>
    </footer>
  );
}
