import { training } from "@/content/site";

export default function Training() {
  const total = training.months.reduce((sum, month) => sum + month.workouts, 0);
  const busiest = Math.max(...training.months.map((month) => month.workouts));

  return (
    <div style={{ maxWidth: "1120px", margin: "0 auto", padding: "0 24px 88px" }}>
      <div style={{ padding: "clamp(28px, 4vw, 48px)", borderRadius: "32px", background: "#FFFBF4" }}>
        <h3
          style={{
            margin: "0 0 8px",
            fontFamily: "var(--font-serif), serif",
            fontSize: "26px",
            lineHeight: 1.3,
          }}
        >
          {total} workouts since {training.since}
        </h3>
        <p style={{ margin: "0 0 32px", maxWidth: "38em" }}>{training.summary}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {training.months.map((month) => (
            <div key={month.name} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ flex: "0 0 104px", lineHeight: 1.3 }}>
                {month.name}
                {month.aside && (
                  <span style={{ display: "block", fontSize: "15px", color: "#5A6D74" }}>{month.aside}</span>
                )}
              </div>
              <div aria-hidden="true" style={{ flex: "1 1 80px", height: "36px" }}>
                <div
                  style={{
                    width: `${(month.workouts / busiest) * 100}%`,
                    height: "100%",
                    borderRadius: "0 12px 12px 0",
                    background: "#B84A30",
                  }}
                />
              </div>
              <div style={{ flex: "0 0 32px", textAlign: "right", fontWeight: 700, fontSize: "20px" }}>
                {month.workouts}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
