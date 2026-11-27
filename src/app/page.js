import Footer from "@/components/layout/Footer";
import Intro from "@/components/layout/Intro";
import MobileCTA from "@/components/layout/MobileCTA";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";
import SmoothScroll from "@/components/layout/SmoothScroll";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import FinalCTA from "@/components/sections/FinalCTA";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Membership from "@/components/sections/Membership";
import Programs from "@/components/sections/Programs";
import Testimonials from "@/components/sections/Testimonials";
import Trainers from "@/components/sections/Trainers";
import Transformations from "@/components/sections/Transformations";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import { EnquiryProvider } from "@/components/ui/EnquiryContext";

export default function Home() {
  return (
    <EnquiryProvider>
      <Intro />
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Programs />
        <Trainers />
        <Membership />
        <Gallery />
        <Transformations />
        <Testimonials />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
    </EnquiryProvider>
  );
}
