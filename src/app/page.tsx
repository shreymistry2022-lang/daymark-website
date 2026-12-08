import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CoreFeatures } from "@/components/CoreFeatures";
import { ExtraFeatures } from "@/components/ExtraFeatures";
import { PrivacyBackup } from "@/components/PrivacyBackup";
import { Pricing } from "@/components/Pricing";
import { BetaTesterProgram } from "@/components/BetaTesterProgram";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0D0E12] text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CoreFeatures />
        <ExtraFeatures />
        <PrivacyBackup />
        <Pricing />
        <BetaTesterProgram />
        <ComparisonTable />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
