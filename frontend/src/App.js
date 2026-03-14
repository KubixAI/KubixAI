import "@/App.css";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SocialProof } from "@/components/SocialProof";
import { PipelineSection } from "@/components/PipelineSection";
import { ToolsGrid } from "@/components/ToolsGrid";
import { ResultsSection } from "@/components/ResultsSection";
import { InstallationSection } from "@/components/InstallationSection";
import { ComparisonTable } from "@/components/ComparisonTable";
import { PricingSection } from "@/components/PricingSection";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className="noise-overlay min-h-screen bg-[hsl(var(--bg))]">
      <Navbar />
      <main>
        <HeroSection />
        <SocialProof />
        <PipelineSection />
        <div className="section-divider" />
        <ToolsGrid />
        <div className="section-divider" />
        <ResultsSection />
        <InstallationSection />
        <ComparisonTable />
        <PricingSection />
        <div className="section-divider" />
        <OpenSourceSection />
        <WaitlistForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
