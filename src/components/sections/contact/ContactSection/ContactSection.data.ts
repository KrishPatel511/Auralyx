import { ContactSectionData } from "./ContactSection.types";

export const contactSectionData: ContactSectionData = {
  heading: {
    before: "Get in",
    highlight: "Touch.",
  },

  info: [
    {
      id: "phone",
      icon: "whatsapp",
      title: "CALL US",
      value: "+91 98250 00000",
      href: "https://wa.me/919825000000",
      description: "Mon - Sat, during clinic hours",
    },

    {
      id: "email",
      icon: "mail",
      title: "EMAIL US",
      value: "info@auralyx.com",
      description: "We reply within one working day",
    },

    {
      id: "address",
      icon: "map",
      title: "VISIT US",
      value: ["12 Example Street", "Ahmedabad, Gujarat 380015"],
      description: "Central Ahmedabad",
    },

    {
      id: "hours",
      icon: "clock",
      title: "OPENING HOURS",
      value: [
        "Mon - Sat: 10am - 6pm",
        "Sunday: Opening Soon",
      ],
      description: "",
    },
  ],

  form: {
    heading: {
      before: "Send an",
      highlight: "enquiry.",
    },

    treatmentOptions: [
      "Anti Wrinkle",
      "Glass Skin & Facials",
      "Acne Treatments",
      "Body Contouring",
      "Hair Growth",
      "Dermal Fillers",
      "Chemical Peel",
      "Laser Treatment",
      "Skin Consultation",
      "Other",
    ],

    disclaimer:
      "By submitting this form you agree to our privacy policy. Injectables are prescription-only medicines and are discussed at consultation only.",
  },
};
