import { reading } from "@/content/site";

export default function Reading() {
  return (
    <section style={{ maxWidth: "1120px", margin: "0 auto", padding: "96px 24px" }}>
      <h2
        style={{
          margin: "0 0 24px",
          fontFamily: "var(--font-serif), serif",
          fontWeight: "700",
          fontSize: "28px",
          lineHeight: "1.3",
        }}
      >
        Currently in my ears and on my nightstand
      </h2>
      <ul
        style={{
          margin: "0",
          padding: "0",
          listStyle: "none",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          gap: "24px 32px",
        }}
      >
        {reading.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <br />
            {item.by}, {item.kind}
          </li>
        ))}
      </ul>
    </section>
  );
}
