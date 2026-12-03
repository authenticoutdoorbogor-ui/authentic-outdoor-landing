import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BrandSections } from './components/BrandSections';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0C0C0E] text-white">
      <Header />
      <main>
        <HeroSection />
        <BrandSections />
      </main>
    </div>
  );
}
