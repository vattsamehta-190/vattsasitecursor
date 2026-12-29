import Builds from "@/components/Builds";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import JournalTeaser from "@/components/JournalTeaser";
import Lever from "@/components/Lever";
import Lifts from "@/components/Lifts";
import Memory from "@/components/Memory";
import Numbers from "@/components/Numbers";
import Quiz from "@/components/Quiz";
import Reading from "@/components/Reading";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Lifts />
        <Quiz />
        <Builds />
        <Lever />
        <Numbers showSetupNote={process.env.VERCEL_ENV !== "production"} />
        <JournalTeaser />
        <Memory />
        <Reading />
      </main>
      <Footer />
    </>
  );
}
