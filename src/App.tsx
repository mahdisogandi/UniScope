import { useState } from "react";

import { SiteHeader } from "@/components/shared/site-header";
import { HeroSection } from "@/features/landing/components/hero-section";
import { ServicesSection } from "@/features/landing/components/services-section";
import { ProcessSection } from "@/features/landing/components/process-section";
import { CtaSection } from "@/features/landing/components/cta-section";

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((current) => !current);
  };

  return (
    <div className={isDark ? "dark" : ""} dir="rtl">
      <div className="min-h-screen bg-white text-zinc-900 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
        <SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />

        <main>
          <HeroSection />
          <ServicesSection />
          <ProcessSection />
          <CtaSection />
        </main>
      </div>
    </div>
  );
}

export default App;
