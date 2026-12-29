import { strava } from "@/content/site";

// Only Strava's own widget pages may be framed.
const isStravaUrl = (src) => /^https:\/\/(www\.strava\.com|strava-embeds\.com)\//.test(src);

export default function Strava({ showSetupNote }) {
  const widgets = strava.widgets.filter((widget) => isStravaUrl(widget.src));
  if (widgets.length === 0 && !showSetupNote) return null;

  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px 88px" }}>
      <h3
        style={{
          margin: "0 0 8px",
          fontFamily: "var(--font-serif), serif",
          fontWeight: 700,
          fontSize: "26px",
          lineHeight: 1.3,
        }}
      >
        Lately, according to Strava
      </h3>
      {widgets.length === 0 ? (
        <p
          style={{ margin: "20px 0 0", padding: "28px", borderRadius: "28px", border: "2px dashed #1E3A44" }}
        >
          Your Strava widget goes here. This note only shows on previews.
        </p>
      ) : (
        <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {widgets.map((widget) => (
            <iframe
              key={widget.src}
              src={widget.src}
              title={widget.title}
              height={widget.height}
              loading="lazy"
              style={{
                flex: "1 1 300px",
                maxWidth: "100%",
                border: 0,
                borderRadius: "28px",
                background: "#FFFFFF",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
