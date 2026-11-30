import type { Metadata } from "next";
import CareersSection from "@/src/components/sections/careers/CareersSection";
import HeroSection from "@/src/components/sections/careers/HeroSection";

export const metadata: Metadata = {
  title: "Careers at AURALYX CLINIC | Join Our Team",
  alternates: { canonical: "/careers" },
  description:
    "Join the AURALYX Clinic team. We're always looking for passionate, driven individuals to help us deliver excellence in aesthetics and skincare.",
};

export default function CareersPage() {
  return (
    <>
      <HeroSection />
      <CareersSection />
    </>
  );
}
