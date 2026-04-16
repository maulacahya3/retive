import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Pillars from "./components/Pillars";
import HowItWorks from "./components/HowItWorks";
import Services from "./components/Services";
import WhyRetive from "./components/WhyRetive";
import Results from "./components/Results";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <HowItWorks />
        <Services />
        <WhyRetive />
        <Results />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
