import Builds from "@/components/Builds";
import Footer from "@/components/Footer";
import FunCalendar from "@/components/FunCalendar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import JournalTeaser from "@/components/JournalTeaser";
import Lifts from "@/components/Lifts";
import Memory from "@/components/Memory";
import Numbers from "@/components/Numbers";
import Quiz from "@/components/Quiz";
import Reading from "@/components/Reading";
import WhereAmI from "@/components/WhereAmI";
import Who from "@/components/Who";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <WhereAmI />
        <Hero />
        <Builds />
        <Lifts />
        <Numbers />
        <FunCalendar />
        <JournalTeaser />
        <Quiz />
        <Memory />
        <Reading />
        <Who />
      </main>
      <Footer />
    </>
  );
}
