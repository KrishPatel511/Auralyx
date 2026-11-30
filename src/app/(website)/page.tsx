import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  HeroSection,
  LogoSlider,
  AboutSection,
} from "@/src/components/sections/home";
// Everything below the hero is split into its own chunks (still server-rendered
// for SEO), so the hero becomes interactive without waiting for their JS.
const TreatmentSection = dynamic(
  () => import("@/src/components/sections/home/TreatmentSection"),
);
const WhyChooseUsSection = dynamic(
  () => import("@/src/components/sections/home/WhyChooseUsSection"),
);
const ExperienceSection = dynamic(
  () => import("@/src/components/sections/home/ExperienceSection"),
);
const SignatureTreatmentSection = dynamic(
  () => import("@/src/components/sections/home/SignatureTreatmentSection"),
);

export const metadata: Metadata = {
  title: "AURALYX CLINIC | Best Skin, Hair & Longevity Clinic in Ahmedabad, India",
  alternates: { canonical: "/" },
  description:
    "AURALYX Clinic is a luxury skin clinic, hair clinic and longevity clinic in Ahmedabad, India. Book HydraGlass facials, microneedling, injectables, body contouring and hair growth treatments with expert doctors.",
};

export default async function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoSlider />
      <AboutSection />
      <section className="p-2 lg:p-4 overflow-hidden">
        <TreatmentSection />
      </section>
      <section className="relative overflow-hidden rounded-[24px] lg:rounded-[40px] bg-[#EBE0D1] m-2 lg:m-4">
        <WhyChooseUsSection />
        <ExperienceSection />
      </section>
      <SignatureTreatmentSection />
    </>
  );
}
