import { asset } from "@/src/lib/assets";
import { WhyChooseUsSectionProps } from "./WhyChooseUsSection.types";

export const whyChooseUsData: WhyChooseUsSectionProps = {
  eyebrow: "WHY AURALYX",
  heading: {
    before: "Why Choose Our Ahmedabad",
    highlight: "Skin And Hair Clinic?",
  }, 
  description:
    "At Auralyx Clinic, we specialize in delivering personalized, judgment-free care with tailored treatment packages. Every journey starts with advanced AI face analysis and expert consultations to build a bespoke plan for your needs.",
  button: {
    label: "Schedule Your Appointment",
    href: "/contact-us",
  },
  leftImage: asset("/assets/auralyx/decorations/whychoose-left.png"),
  rightImage: asset("/assets/auralyx/decorations/whychoose-right.png"),
};
