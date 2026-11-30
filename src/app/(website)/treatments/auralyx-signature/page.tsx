import type { Metadata } from "next";
import {
  BeforeAfter,
  Practitioners,
  ServiceHero,
  ServiceStats,
  SignatureTreatments,
  SocialSection,
  SuccessStories,
  TreatmentApproach,
  TreatmentBenefits,
  WhyChooseUs,
} from "@/src/components/sections/treatments/auralyx-signature";
import ServiceSchema from "@/src/components/seo/ServiceSchema";
import { treatmentData, treatmentCards } from "@/src/components/sections/treatments/auralyx-signature/SignatureTreatments/SignatureTreatments.data";

export const metadata: Metadata = {
  title: "Signature Skin Treatments | AURALYX CLINIC",
  alternates: { canonical: "/treatments/auralyx-signature" },
  description: treatmentData.description,
};

export default async function AuralyxSIgnaturePage() {
  return (
    <>
      <ServiceSchema
        name={treatmentData.highlight}
        description={treatmentData.description}
        offers={treatmentCards.flatMap((card) => card.rows).map((row) => ({
          name: row.title,
          price: row.price,
          description: row.description,
        }))}
      />
      <ServiceHero />
      <SignatureTreatments />
      <ServiceStats />
      <BeforeAfter />
      <WhyChooseUs />
      <TreatmentApproach />
      <TreatmentBenefits />
      <Practitioners />
      <SuccessStories />
      <SocialSection />
    </>
  );
}
