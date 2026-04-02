import { Navbar } from "../layouts/Navbar";
import { Footer } from "../layouts/Footer";
import { Hero } from "../components/sections/Hero";
import { Services } from "../components/sections/Services";
import { Industries } from "../components/sections/Industries";
import { About } from "../components/sections/About";
import { CaseStudies } from "../components/sections/CaseStudies";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { Testimonials } from "../components/sections/Testimonials";
import { Contact } from "../components/sections/Contact";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Industries />
        <About />
        <CaseStudies />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
