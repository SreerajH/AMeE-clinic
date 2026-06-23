import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EveningBand from "@/components/EveningBand";
import Care from "@/components/Care";
import Doctor from "@/components/Doctor";
import Clinic from "@/components/Clinic";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import BookForm from "@/components/BookForm";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative pb-20 sm:pb-0">
        <Hero />
        <EveningBand />
        <Care />
        <Doctor />
        <Clinic />
        <Reviews />
        <Visit />
        <BookForm />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
