import { SiteHeader } from "@/components/shared/site-header";
import { HeroSection } from "@/features/landing/components/hero-section";

function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-white">
      <SiteHeader />

      <main>
        <HeroSection />
      </main>
    </div>
  );
}

export default App;
