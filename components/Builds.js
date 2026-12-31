import Image from "next/image";
import Link from "next/link";
import { lifting } from "@/content/site";

export default function Builds() {
  const total = lifting.lifts.reduce((sum, lift) => sum + lift.pounds, 0);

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
        What I&apos;ve been making
      </h2>
      <p style={{ margin: "0 0 40px", maxWidth: "34em" }}>
        A few experiments, in public, at various stages of done.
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
            Candid, upbeat conversations about money, careers, side hustles, and leveling up — served with
            humor and practical takeaways.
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

      <div
        style={{
          marginTop: "24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "32px 56px",
          padding: "clamp(28px, 4vw, 48px)",
          borderRadius: "32px",
          background: "#DCE4D8",
        }}
      >
        <div style={{ flex: "1 1 320px", minWidth: "0" }}>
          <h3
            style={{
              margin: "0 0 12px",
              fontFamily: "var(--font-serif), serif",
              fontSize: "29px",
              lineHeight: "1.25",
            }}
          >
            The lift tracker
          </h3>
          <p style={{ margin: "0 0 24px", maxWidth: "32em" }}>
            Squat, bench and deadlift, out in the open, on the way to one very specific number.
          </p>
          <a href="#lifts" style={{ display: "inline-block", padding: "10px 0", fontWeight: "700" }}>
            See the lifts
          </a>
        </div>
        <div style={{ flex: "0 1 240px", minWidth: "200px" }}>
          <p style={{ margin: "0 0 12px", fontSize: "18px" }}>
            <strong
              style={{ fontFamily: "var(--font-serif), serif", fontSize: "56px", lineHeight: 1, marginRight: "8px" }}
            >
              {total}
            </strong>
            of {lifting.goal} lb
          </p>
          <div
            aria-hidden="true"
            style={{ height: "16px", borderRadius: "999px", background: "#FFFBF4", overflow: "hidden" }}
          >
            <div style={{ width: `${(total / lifting.goal) * 100}%`, height: "100%", background: "#B84A30" }} />
          </div>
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
            AI closet <span style={{ fontWeight: "500", fontSize: "17px", color: "#5A6D74" }}>(private)</span>
          </h3>
          <div style={{ flex: "2 1 340px" }}>
            <p style={{ margin: "0" }}>
              Everything I own, catalogued, so a computer can tell me I already have that sweater.
            </p>
            <Link
              href="/closet"
              prefetch={false}
              style={{ display: "inline-block", padding: "10px 0", fontWeight: "700" }}
            >
              Open the closet (password needed)
            </Link>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 32px", padding: "28px 0" }}>
          <h3 style={{ flex: "1 1 260px", margin: "0", fontSize: "22px", lineHeight: "1.35" }}>
            This website
          </h3>
          <p style={{ flex: "2 1 340px", margin: "0" }}>It went quiet for a while. Now it&apos;s back.</p>
        </div>
      </div>
    </section>
  );
}
