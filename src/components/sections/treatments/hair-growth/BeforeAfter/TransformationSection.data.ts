import { asset } from "@/src/lib/assets";
import { TransformationSectionProps } from "./TransformationSection.types";

export const transformationData: TransformationSectionProps = {
  eyebrow: "RESULTS",
  heading: {
    before: "Before",
    highlight: "& After",
    after: "",
  },
  description:
    "Real patient results, unretouched, shown with consent. Individual results vary.",
  transformations: [
    {
      title: "HydraGlass™ Skin Transformation",
      category: "GLASS SKIN",
      beforeImage: asset("/assets/auralyx/before-after/Hair-growth-treatment-london-Auralyx-Before.png"),
      afterImage: asset("/assets/auralyx/before-after/Hair-growth-treatment-london-Auralyx-After.png"),
      duration: "AFTER · WEEK 12",
    },
    {
      title: "Pigmentation Correction",
      category: "PIGMENTATION",
      beforeImage: asset("/assets/auralyx/before-after/Hair-growth-treatment-auralyx-clinic-before.png"),
      afterImage: asset("/assets/auralyx/before-after/Hair-growth-treatment-Auralyx-clinic-After.png"),
      duration: "8 WEEK PROGRAM",
    },
  ],
};
