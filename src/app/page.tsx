import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about-section";
import { CalculatorSection } from "@/components/sections/calculator-section";
import { ContactsSection } from "@/components/sections/contacts-section";
import { FleetSection } from "@/components/sections/fleet-section";
import { GeographySection } from "@/components/sections/geography-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TrackingSection } from "@/components/sections/tracking-section";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata(site.title, site.description, "/"),
  title: { absolute: site.title },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CalculatorSection />
      <ServicesSection />
      <FleetSection />
      <GeographySection />
      <TrackingSection />
      <AboutSection />
      <ContactsSection />
    </>
  );
}
