import { HeroSection } from "@/components/sections/hero";
import { TrustBarSection } from "@/components/sections/trust-bar";
import { ProgramsSection } from "@/components/sections/programs";
import { AboutSection } from "@/components/sections/about";
import { ResourcesSection } from "@/components/sections/resources";
import { ContactSection } from "@/components/sections/contact";
import { CTASection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <main role="main">
      <HeroSection />
      <TrustBarSection />
      <ProgramsSection />
      <AboutSection />
      <ResourcesSection />
      <ContactSection />
      <CTASection />
    </main>
  );
}
