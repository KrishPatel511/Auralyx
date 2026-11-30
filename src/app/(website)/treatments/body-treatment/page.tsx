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
} from "@/src/components/sections/treatments/body-treatment";
import ServiceSchema from "@/src/components/seo/ServiceSchema";
import { treatmentData, treatmentCards } from "@/src/components/sections/treatments/body-treatment/SignatureTreatments/SignatureTreatments.data";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Body Contouring & Skin Tightening | AURALYX CLINIC",
  alternates: { canonical: "/treatments/body-treatment" },
  description: treatmentData.description,
};

export default async function BodyTreatmentPage() {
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
