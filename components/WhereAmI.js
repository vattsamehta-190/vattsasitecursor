import CityMap from "@/components/CityMap";
import { Greeting, LastUpdated } from "@/components/Greeting";
import { readLocation } from "@/lib/location";

export default async function WhereAmI() {
  const { city, updatedAt } = await readLocation();

  return (
    <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "8px 24px 0" }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          boxSizing: "border-box",
          minHeight: "clamp(420px, 46vw, 500px)",
          padding: "210px 24px 40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "center",
          textAlign: "center",
          border: "2px solid #1E3A44",
          borderRadius: "48px",
          background: "#EFE5D6",
        }}
      >
        <CityMap city={city} />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, #FFFBF4 38%, rgba(255, 251, 244, 0) 72%)",
          }}
        />
        <h1
          style={{
            position: "relative",
            margin: "0 0 12px",
            fontFamily: "var(--font-serif), serif",
            fontSize: "clamp(32px, 5vw, 56px)",
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
          }}
        >
          <Greeting />
        </h1>
        <p style={{ position: "relative", margin: 0, fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.4 }}>
          Currently adventuring around <strong style={{ display: "inline-block", color: "#B84A30" }}>{city}</strong>
        </p>
        {updatedAt && (
          <p style={{ position: "relative", margin: "10px 0 0", minHeight: "26px", fontSize: "16px", color: "#4F636A" }}>
            <LastUpdated at={updatedAt} />
          </p>
        )}
      </div>
    </section>
  );
}
