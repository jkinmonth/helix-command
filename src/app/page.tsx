import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import VehicleShowcase from "@/components/landing/VehicleShowcase";
import Manufacturing from "@/components/landing/Manufacturing";
import Operations from "@/components/landing/Operations";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen grid-bg">
      <Hero />
      <Stats />
      <VehicleShowcase />
      <Manufacturing />
      <Operations />
      <Footer />
    </div>
  );
}
