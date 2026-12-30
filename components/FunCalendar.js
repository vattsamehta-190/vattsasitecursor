import { Dumbbell, Footprints, IceCreamCone, Waves } from "lucide-react";
import { funCalendar } from "@/content/site";

const KINDS = {
  mile: { label: "Mile", Icon: Footprints, background: "#F08A6C", color: "#1E3A44" },
  lift: { label: "Lift", Icon: Dumbbell, background: "#1E3A44", color: "#FFFFFF" },
  swim: { label: "Swim", Icon: Waves, background: "#A9C7D0", color: "#1E3A44" },
  fun: { label: "Just for fun", Icon: IceCreamCone, background: "#FBE7B2", color: "#1E3A44" },
};
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function FunCalendar() {
  const { year, month, days, startNote } = funCalendar;
  const monthName = new Date(Date.UTC(year, month - 1, 1)).toLocaleString("en-US", {
    month: "long",
    timeZone: "UTC",
  });
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const done = Object.keys(days).length;
  const notes = Object.entries(days)
    .filter(([, entry]) => entry.note)
    .sort(([a], [b]) => b - a)
    .slice(0, 3);
  const grid = { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "6px" };

  return (
    <section id="fun" style={{ background: "#F8E2E0" }}>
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
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
          <h2
            style={{
              margin: "0 0 12px",
              fontFamily: "var(--font-serif), serif",
              fontSize: "clamp(30px, 3.6vw, 44px)",
              lineHeight: 1.2,
            }}
          >
            One fun thing a day
          </h2>
          <p style={{ margin: "0 0 24px", maxWidth: "26em" }}>
            It can be a mile, a lift, a swim, or something just for fun. Small counts.
          </p>
          <ul
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px 22px",
            }}
          >
            {Object.values(KINDS).map(({ label, Icon, background, color }) => (
              <li key={label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  aria-hidden="true"
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: "32px",
                    height: "32px",
                    borderRadius: "9px",
                    background,
                    color,
                  }}
                >
                  <Icon size={18} />
                </span>
                {label}
              </li>
            ))}
          </ul>
          {notes.length > 0 && (
            <ul style={{ margin: "32px 0 0", padding: 0, listStyle: "none" }}>
              {notes.map(([day, entry]) => (
                <li key={day} style={{ marginBottom: "10px" }}>
                  <strong>
                    {monthName} {day}:
                  </strong>{" "}
                  {entry.note}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div style={{ flex: "1 1 340px", maxWidth: "520px", minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: "2px 16px",
              marginBottom: "16px",
            }}
          >
            <h3 style={{ margin: 0, fontSize: "22px" }}>
              {monthName} {year}
            </h3>
            <span>{done === 0 ? startNote : `${done} of ${length} days`}</span>
          </div>
          <div
            aria-hidden="true"
            style={{ ...grid, marginBottom: "6px", textAlign: "center", fontSize: "14px" }}
          >
            {WEEKDAYS.map((weekday) => (
              <span key={weekday}>{weekday}</span>
            ))}
          </div>
          <ol style={{ ...grid, margin: 0, padding: 0, listStyle: "none" }}>
            {Array.from({ length }, (_, i) => i + 1).map((day) => {
              const kind = KINDS[days[day]?.kind];
              return (
                <li
                  key={day}
                  style={{
                    gridColumnStart: day === 1 ? firstWeekday + 1 : undefined,
                    aspectRatio: "1",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "12px",
                    fontSize: "14px",
                    lineHeight: 1.3,
                    background: kind?.background ?? "#FFFBF4",
                    color: kind?.color ?? "#1E3A44",
                  }}
                >
                  {kind && <kind.Icon size={20} aria-hidden="true" />}
                  {day}
                  {kind && <span className="sr-only">, {kind.label}</span>}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
