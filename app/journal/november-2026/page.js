import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
  title: "Signing up before I felt ready | Vattsa Builds",
  description: "What worked in October, what didn't, and what I'm trying next.",
};

export default function NovemberUpdate() {
  return (
    <>
      <Header />
      <main
        style={{
          fontSize: "20px",
          lineHeight: 1.65,
          maxWidth: "720px",
          margin: "0 auto",
          padding: "56px 24px 96px",
        }}
      >
        <p style={{ margin: "0 0 12px", fontWeight: "500", color: "#5A6D74" }}>November 1, 2026</p>
        <h1
          style={{
            margin: "0 0 28px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "clamp(34px, 5vw, 54px)",
            lineHeight: "1.2",
            letterSpacing: "-0.01em",
          }}
        >
          Signing up before I felt ready
        </h1>
        <p style={{ margin: "0 0 56px", fontSize: "22px" }}>
          October started stressful and ended with real clarity. Here&apos;s what worked, what didn&apos;t,
          and what I&apos;m trying next.
        </p>

        <h2
          style={{
            margin: "0 0 12px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "27px",
            lineHeight: "1.3",
          }}
        >
          I picked a date and a number
        </h2>
        <p style={{ margin: "0 0 20px" }}>
          Late in the month I registered for a lifting competition. The open level is within reach, which is
          exactly why it works. It isn&apos;t a fantasy, it&apos;s a date on the calendar with a number
          attached to it. I set a second target alongside it: three mornings a week in the studio, no
          negotiating with myself at 6am.
        </p>
        <p style={{ margin: "0 0 56px" }}>
          <strong>Wanting to be stronger is a mood. Signing up is a plan.</strong>
        </p>

        <h2
          style={{
            margin: "0 0 12px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "27px",
            lineHeight: "1.3",
          }}
        >
          I said the thing
        </h2>
        <p style={{ margin: "0 0 56px" }}>
          I put off a conversation for days, and then it took minutes. The relief was immediate and a little
          embarrassing in its size. I&apos;m learning that most of the weight isn&apos;t in the thing itself.
          It&apos;s in the not-saying.
        </p>

        <h2
          style={{
            margin: "0 0 12px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "27px",
            lineHeight: "1.3",
          }}
        >
          Ordinary days, done right
        </h2>
        <p style={{ margin: "0 0 56px" }}>
          The best day in the middle of the month was nothing special: lunch with a friend, then pickleball.
          There was an off-Broadway show, some sleeping in, and a warm evening when I shut the laptop and
          biked to dinner. None of it is remarkable. All of it is the month I&apos;d want to repeat.
        </p>

        <h2
          style={{
            margin: "0 0 12px",
            fontFamily: "var(--font-serif), serif",
            fontWeight: "700",
            fontSize: "27px",
            lineHeight: "1.3",
          }}
        >
          What didn&apos;t work
        </h2>
        <p style={{ margin: "0 0 56px" }}>
          I got stuck in my own head a couple of times. My fix was to optimize harder, the exact thing
          I&apos;d told myself to stop doing this month. Noted.
        </p>

        <section style={{ padding: "clamp(28px, 5vw, 44px)", borderRadius: "32px", background: "#DCE4D8" }}>
          <h2
            style={{
              margin: "0 0 20px",
              fontFamily: "var(--font-serif), serif",
              fontWeight: "700",
              fontSize: "27px",
              lineHeight: "1.3",
            }}
          >
            For November
          </h2>
          <dl style={{ margin: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <dt style={{ fontWeight: "700" }}>Less</dt>
              <dd style={{ margin: "0" }}>Letting my first reaction win. It&apos;s okay to put it down.</dd>
            </div>
            <div>
              <dt style={{ fontWeight: "700" }}>More</dt>
              <dd style={{ margin: "0" }}>Two feet on the ground, then just getting up and moving.</dd>
            </div>
            <div>
              <dt style={{ fontWeight: "700" }}>Same</dt>
              <dd style={{ margin: "0" }}>The gym. Not over-optimizing the gym.</dd>
            </div>
          </dl>
        </section>

        <p style={{ margin: "56px 0 0" }}>Thanks for following along.</p>
        <p
          style={{
            margin: "4px 0 0",
            fontFamily: "var(--font-serif), serif",
            fontStyle: "italic",
            fontSize: "26px",
          }}
        >
          Vattsa
        </p>
      </main>
      <Footer />
    </>
  );
}
