import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FloatingHabitBubbles } from "@/components/FloatingHabitBubbles";
import { CoreFeatures } from "@/components/CoreFeatures";
import { ExtraFeatures } from "@/components/ExtraFeatures";
import { PrivacyBackup } from "@/components/PrivacyBackup";
import { Pricing } from "@/components/Pricing";
import { PreRegistration } from "@/components/PreRegistration";
import { InteractiveAppDemo } from "@/components/InteractiveAppDemo";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0D0E12] text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FloatingHabitBubbles />
        <PreRegistration />
        <InteractiveAppDemo />
        <CoreFeatures />
        <ExtraFeatures />
        <PrivacyBackup />
        <Pricing />
        <ComparisonTable />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
