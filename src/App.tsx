import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { useEffect } from "react";
import { testSupabaseConnection } from "@/lib/test-supabase";

import { SiteHeader } from "@/components/shared/site-header";
import { HeroSection } from "@/features/landing/components/hero-section";
import { ServicesSection } from "@/features/landing/components/services-section";
import { ProcessSection } from "@/features/landing/components/process-section";
import { CtaSection } from "@/features/landing/components/cta-section";
import { LoginPage } from "@/features/authentication/pages/login-page";
import { ProtectedRoute } from "@/features/authentication/components/protected-route";
import { TeamPage } from "@/features/team-form/pages/team-page";

import { AdminLoginPage } from "@/features/dashboard/pages/admin-login-page";
import { AdminProtectedRoute } from "@/features/dashboard/components/admin-protected-route";
import { AdminDashboardPage } from "@/features/dashboard/pages/admin-dashboard-page";

function LandingPage() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark((current) => !current);
  };
  useEffect(() => {
    testSupabaseConnection()
      .then(() => console.log("Supabase connection successful!"))
      .catch((error: unknown) =>
        console.error("Supabase connection failed:", error),
      );
  }, []);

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

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/team"
        element={
          <ProtectedRoute>
            <TeamPage />
          </ProtectedRoute>
        }
      />

      <Route path="/admin/login" element={<AdminLoginPage />} />

      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminDashboardPage />
          </AdminProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
