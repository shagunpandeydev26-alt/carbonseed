import { HeroSection } from '@/components/sections/HeroSection';

export default function Index() {
  return (
    <div className="w-full bg-background text-foreground">
      <HeroSection />
      <div className="w-full min-h-screen bg-[#0d0a07] flex items-center justify-center">
        <h2 className="text-4xl text-white">More Content Coming</h2>
      </div>
    </div>
  );
}
