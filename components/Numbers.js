import Strava from "@/components/Strava";
import { monthly } from "@/content/site";

export default function Numbers({ showSetupNote }) {
  return (
    <section id="numbers" style={{ background: "#DCE4D8" }}>
      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "88px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: "40px 72px",
        }}
      >
        <div style={{ flex: "1 1 280px", minWidth: "0" }}>
          <h2
            style={{
              margin: "0 0 12px",
              fontFamily: "var(--font-serif), serif",
              fontWeight: "700",
              fontSize: "clamp(30px, 3.6vw, 44px)",
              lineHeight: "1.2",
            }}
          >
            The monthly count
          </h2>
          <p style={{ margin: "0", maxWidth: "26em" }}>
            Some of these are goals. One of them is dairy. {monthly.caption}
          </p>
        </div>
        <table style={{ flex: "2 1 340px", minWidth: "0", borderCollapse: "collapse", fontSize: "19px" }}>
          <thead>
            <tr style={{ textAlign: "right", fontSize: "16px" }}>
              <th scope="col" style={{ padding: "0 0 12px", textAlign: "left", fontWeight: "500" }}>
                What I counted
              </th>
              <th scope="col" style={{ padding: "0 0 12px 12px", fontWeight: "500" }}>
                {monthly.previousMonth}
              </th>
              <th scope="col" style={{ padding: "0 0 12px 12px", fontWeight: "500" }}>
                {monthly.currentMonth}
              </th>
            </tr>
          </thead>
          <tbody style={{ fontVariantNumeric: "tabular-nums" }}>
            {monthly.rows.map((row) => (
              <tr key={row.label} style={{ borderTop: "1px solid #A9B8A3" }}>
                <th scope="row" style={{ padding: "16px 0", textAlign: "left", fontWeight: 500 }}>
                  {row.label}
                  {row.aside && <span style={{ color: "#9A3A23" }}> ({row.aside})</span>}
                </th>
                <td style={{ padding: "16px 0 16px 12px", textAlign: "right" }}>{row.previous}</td>
                <td style={{ padding: "16px 0 16px 12px", textAlign: "right", fontWeight: 700 }}>
                  {row.current}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Strava showSetupNote={showSetupNote} />
    </section>
  );
}
