import { HeroSection } from '@/components/sections/HeroSection';
import { InvisibleProblem } from '@/components/sections/InvisibleProblem';
import { LegacyReality } from '@/components/sections/LegacyReality';
import { ThermalIntelligence } from '@/components/sections/ThermalIntelligence';
import { ChaosToControl } from '@/components/sections/ChaosToControl';
import { OperatorUI } from '@/components/sections/OperatorUI';
import { CarbonManagement } from '@/components/sections/CarbonManagement';
import { PayAsYouSave } from '@/components/sections/PayAsYouSave';
import { WhyMatters } from '@/components/sections/WhyMatters';
import { InvestorCTA } from '@/components/sections/InvestorCTA';

export default function Index() {
  return (
    <div className="w-full bg-background text-foreground">
      {/* Scroll-driven narrative sections */}
      <HeroSection />
      <InvisibleProblem />
      <LegacyReality />
      <ThermalIntelligence />
      <ChaosToControl />
      <OperatorUI />
      <CarbonManagement />
      <PayAsYouSave />
      <WhyMatters />
      <InvestorCTA />
    </div>
  );
}
