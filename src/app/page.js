import { HeroDesktop } from '@/components/hero/HeroDesktop';
import { HeroMobile } from '@/components/hero/HeroMobile';
import { CapabilitiesRoadmap } from '@/components/sections/CapabilitiesRoadmap';
import { TeamSection } from '@/components/sections/TeamSection';
import { ReelSection } from '@/components/sections/ReelSection';
import { WhySection } from '@/components/sections/WhySection';
import { ContactSection } from '@/components/sections/ContactSection';

/**
 * Single-page composition. Both hero variants are rendered; CSS media queries
 * decide which one is visible (desktop framed player vs mobile vertical video),
 * which keeps hydration deterministic and avoids layout shift. `#top` is the
 * scroll anchor used by the logo and "back to top".
 */
export default function HomePage() {
  return (
    <div id="top">
      <HeroDesktop />
      <HeroMobile />
      <CapabilitiesRoadmap />
      <TeamSection />
      <ReelSection />
      <WhySection />
      <ContactSection />
    </div>
  );
}
