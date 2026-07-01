"use client";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import HomeServices from "./components/HomeServices";
import HomeProjects from "./components/HomeProjects";
import Testimonials from "./components/testimonials";
import CTA from "./components/CTA";
import Footer from "./components/footer";


export default function Home() {
  return (
    <main className="bg-[#080705] text-white">
      <Navbar />
      <Hero />
      <HomeServices />
      <HomeProjects />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}