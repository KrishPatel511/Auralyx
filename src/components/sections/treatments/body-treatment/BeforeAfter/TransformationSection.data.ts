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
      title: "Body Sculpting Results",
      category: "BODY TREATMENT",
      beforeImage: asset("/assets/auralyx/before-after/Body-treatment-auralyx-clinic-london-before.png"),
      afterImage: asset("/assets/auralyx/before-after/Body-treatment-auralyx-clinic-london-after.png"),
      duration: "8 WEEK PROGRAM",
    },
    {
      title: "EMS Muscle Toning",
      category: "BODY EMS",
      beforeImage: asset("/assets/auralyx/before-after/Body-ems-before-auralyx-clinic.png"),
      afterImage: asset("/assets/auralyx/before-after/Body-ems-after-auralyx-clinic.png"),
      duration: "AFTER · WEEK 8",
    },
    {
      title: "EMS Body Definition",
      category: "BODY EMS",
      beforeImage: asset("/assets/auralyx/before-after/Body-ems-before-auralyx-clinic-london.png"),
      afterImage: asset("/assets/auralyx/before-after/Body-ems-after-auralyx-clinic-london.png"),
      duration: "6 WEEK PROGRAM",
    },
    {
      title: "Body Contouring Transformation",
      category: "BODY TREATMENT",
      beforeImage: asset("/assets/auralyx/before-after/body-treatment-auralyx-clinic-before.png"),
      afterImage: asset("/assets/auralyx/before-after/body-treatment-auralyx-clinic-after.png"),
      duration: "AFTER · WEEK 12",
    },
  ],
};
