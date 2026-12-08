import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { StateOfArtSection } from '@/components/sections/StateOfArtSection';
import { HypothesisSection } from '@/components/sections/HypothesisSection';
import { MethodologySection } from '@/components/sections/MethodologySection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <StateOfArtSection />
        <HypothesisSection />
        <MethodologySection />
      </main>
      <Footer />
    </>
  );
}