import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Technologies from "@/components/home/Technologies";
import Process from "@/components/home/Process";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Work from "@/components/home/Work";
import Testimonials from "@/components/home/Testimonials";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Technologies />
        <Process />
        <WhyChooseUs />
        <Work />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
