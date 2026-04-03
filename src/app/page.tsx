import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import WhyUs from "@/components/sections/WhyUs";

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer currentYear={currentYear} />
    </main>
  );
}
