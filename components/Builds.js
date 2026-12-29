import Image from "next/image";

export default function Builds() {
  return (
    <section id="builds" style={{ maxWidth: "1120px", margin: "0 auto", padding: "96px 24px" }}>
      <h2
        style={{
          margin: "0 0 12px",
          fontFamily: "var(--font-serif), serif",
          fontWeight: "700",
          fontSize: "clamp(30px, 3.6vw, 44px)",
          lineHeight: "1.2",
        }}
      >
        Things I&apos;m building
      </h2>
      <p style={{ margin: "0 0 40px", maxWidth: "34em" }}>
        At various stages of done. Mostly &quot;almost&quot;.
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "32px 56px",
          padding: "clamp(28px, 4vw, 48px)",
          borderRadius: "32px",
          background: "#F8E2E0",
        }}
      >
        <div style={{ flex: "1 1 320px", minWidth: "0" }}>
          <h3
            style={{
              margin: "0 0 12px",
              fontFamily: "var(--font-serif), serif",
              fontWeight: "700",
              fontSize: "29px",
              lineHeight: "1.25",
            }}
          >
            Gals Getting Rich
          </h3>
          <p style={{ margin: "0 0 24px", maxWidth: "32em" }}>
            My podcast about money, careers and side hustles. It&apos;s the group chat where someone finally
            explains the 401(k), and nobody makes you feel dumb for asking.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 28px", fontWeight: "700" }}>
            <a href="https://open.spotify.com/show/6NZO8HHBoBON5xIXZs9xMm" style={{ padding: "10px 0" }}>
              Listen on Spotify
            </a>
            <a
              href="https://podcasts.apple.com/us/podcast/gals-getting-rich/id1629224294"
              style={{ padding: "10px 0" }}
            >
              Apple Podcasts
            </a>
          </div>
        </div>
        <div style={{ flex: "0 1 240px", minWidth: "200px" }}>
          <Image
            src="/gals-getting-rich.png"
            alt="Gals Getting Rich podcast cover"
            width={576}
            height={590}
            sizes="240px"
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "1 / 1",
              borderRadius: "20px",
              objectFit: "cover",
            }}
          />
        </div>
      </div>

      <div style={{ marginTop: "24px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "4px 32px",
            padding: "28px 0",
            borderBottom: "1px solid #D9CFBF",
          }}
        >
          <h3 style={{ flex: "1 1 260px", margin: "0", fontSize: "22px", lineHeight: "1.35" }}>
            Lift Swim Repeat
          </h3>
          <p style={{ flex: "2 1 340px", margin: "0" }}>
            My own training tracker, for a week of Tone House, yoga, a Sunday swim, and one very specific
            number.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "4px 32px",
            padding: "28px 0",
            borderBottom: "1px solid #D9CFBF",
          }}
        >
          <h3 style={{ flex: "1 1 260px", margin: "0", fontSize: "22px", lineHeight: "1.35" }}>
            AI closet <span style={{ fontWeight: "500", fontSize: "17px", color: "#5A6D74" }}>(up next)</span>
          </h3>
          <p style={{ flex: "2 1 340px", margin: "0" }}>
            Everything I own, catalogued, so a computer can tell me I already have that sweater.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 32px", padding: "28px 0" }}>
          <h3 style={{ flex: "1 1 260px", margin: "0", fontSize: "22px", lineHeight: "1.35" }}>
            This website
          </h3>
          <p style={{ flex: "2 1 340px", margin: "0" }}>
            Version who&apos;s counting. It went quiet for a while. We&apos;re back.
          </p>
        </div>
      </div>
    </section>
  );
}
