import "@/App.css";
import { Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SocialProof } from "@/components/SocialProof";
import { PipelineSection } from "@/components/PipelineSection";
import { ToolsGrid } from "@/components/ToolsGrid";
import { ResultsSection } from "@/components/ResultsSection";
import { ComparisonTable } from "@/components/ComparisonTable";
import { PricingSection } from "@/components/PricingSection";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Footer } from "@/components/Footer";
import { ProfilerPage } from "@/components/ProfilerPage";

function LandingPage() {
  return (
    <>
      <main>
        <HeroSection />
        <SocialProof />
        <PipelineSection />
        <div className="section-divider" />
        <ToolsGrid />
        <div className="section-divider" />
        <ResultsSection />
        <ComparisonTable />
        <PricingSection />
        <div className="section-divider" />
        <OpenSourceSection />
        <WaitlistForm />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={
        <div className="noise-overlay min-h-screen bg-[hsl(var(--bg))]">
          <Navbar />
          <LandingPage />
        </div>
      } />
      <Route path="/profiler" element={<ProfilerPage />} />
    </Routes>
  );
}

export default App;
