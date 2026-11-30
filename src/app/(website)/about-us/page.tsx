import type { Metadata } from "next";
import {
  AboutHero,
  StorySection,
  CredentialsSection,
  ValuesSection,
  GoalQuoteSection,
  TeamCarouselSection,
} from "@/src/components/sections/about";

export const metadata: Metadata = {
  title: "About AURALYX CLINIC | Luxury Skin & Aesthetic Clinic",
  alternates: { canonical: "/about-us" },
  description:
    "Meet the practitioners behind Auralyx Clinic. Discover our story, values and commitment to safe, results-led aesthetic medicine in Ahmedabad, India.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StorySection />
      <TeamCarouselSection />
      <CredentialsSection />
      <ValuesSection />
      <GoalQuoteSection />
    </>
  );
}
