import type { Metadata } from "next";
import ContactSection from "@/src/components/sections/contact/ContactSection";
import HeroSection from "@/src/components/sections/contact/HeroSection";

export const metadata: Metadata = {
  title: "Contact & Book a Consultation | AURALYX CLINIC",
  alternates: { canonical: "/contact-us" },
  description:
    "Get in touch with Auralyx Clinic at 12 Example Street, Ahmedabad. Call, email or book your consultation online today.",
};

export default function ContactPage() {
  return (
    <>
      <HeroSection />
      <ContactSection />
    </>
  );
}
