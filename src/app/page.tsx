import { BeliefSection } from "@/components/BeliefSection";
import { CostComparisonSection } from "@/components/CostComparisonSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-white">
      <Navbar />
      <main className="flex w-full flex-col">
        <HeroSection />
        <BeliefSection />
        <CostComparisonSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
