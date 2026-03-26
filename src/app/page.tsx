import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Programs from "@/components/home/Programs";
import Activities from "@/components/home/Activities";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Programs />
      <Activities />
      <Stats />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
