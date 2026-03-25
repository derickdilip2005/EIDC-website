import { About } from "@/components/About";
import { CentreLabs } from "@/components/CentreLabs";
import { Contact } from "@/components/Contact";
import { Events } from "@/components/Events";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { Navbar } from "@/components/Navbar";
import { Team } from "@/components/Team";
import { Vision } from "@/components/Vision";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Mission />
        <Vision />
        <Events />
        <Team />
        <CentreLabs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
