import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Advantages from "@/components/sections/Advantages";
import Sectors from "@/components/sections/Sectors";
import Profile from "@/components/sections/Profile";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only z-[60] rounded-lg bg-brand px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Lewati ke konten
      </a>
      <Header />
      <main id="konten">
        <Hero />
        <About />
        <Services />
        <Advantages />
        <Sectors />
        <Profile />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
