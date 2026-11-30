import { asset } from "@/src/lib/assets";
import { FooterDataProps } from "./Footer.types";

export const footerData: FooterDataProps = {
  footerImg: asset("/assets/auralyx/decorations/auralyx-footer.png"),
  footerRightImg: asset("/assets/auralyx/decorations/footer-top-right.png"),
  footerLeftImg: asset("/assets/auralyx/decorations/footer-left.png"),
  columns: [
    {
      title: "TREATMENTS",
      links: [
        {
          label: "Auralyx Signature",
          href: "/treatments/auralyx-signature",
        },
        {
          label: "Skin",
          href: "/treatments/hydra-glass",
        },
        {
          label: "Face",
          href: "/treatments/auralyx-signature",
        },
        {
          label: "Body",
          href: "/treatments/body-treatment",
        },
        {
          label: "Hair",
          href: "/treatments/hair-growth",
        },
        {
          label: "Injectables",
          href: "/treatments/injectables",
        },
        {
          label: "Microneedling",
          href: "/treatments/microneedling",
        },
      ],
    },
    {
      title: "CONCERNS",
      links: [
        {
          label: "Acne",
          href: "/concerns/acne",
        },
        {
          label: "Scarring",
          href: "/concerns/acne-scarring",
        },
        {
          label: "Dull Skin",
          href: "/concerns/dull-skin",
        },
        {
          label: "Fine Lines & Wrinkles",
          href: "/concerns/wrinkles",
        },
        {
          label: "Uneven Skin Tone",
          href: "/concerns/uneven-skin-tone",
        },
        {
          label: "Sagging & Loose Skin",
          href: "/concerns/loose-skin",
        },
        {
          label: "Premature Aging",
          href: "/concerns/premature-aging",
        },
      ],
    },
    {
      title: "CLINIC",
      links: [
        {
          label: "About",
          href: "/about-us",
        },
        {
          label: "Products",
          href: "/products",
        },
        {
          label: "Doctors",
          href: "/doctors",
        },
        {
          label: "Blog",
          href: "/blog",
        },
        {
          label: "Contact Us",
          href: "/contact-us",
        },
        {
          label: "FAQ",
          href: "/faqs",
        },
        {
          label: "Careers",
          href: "/careers",
        },
        {
          label: "Book a Consultation",
          href: "/contact-us",
        },
      ],
    },
  ],
  contact: {
    phone: "098250 00000",
    email: "info@auralyx.com",
    address: "12 Example Street, Ahmedabad, Gujarat 380015",
    timings: ["Mon - Sat: 10am - 6pm", "Sunday: Opening Soon"],
  },
  socialLinks: [
    {
      name: "Instagram",
      icon: asset("/assets/auralyx/social/insta-icon.png"),
      // Replace with your own profile, e.g. https://www.instagram.com/your-handle
      href: "https://www.instagram.com/",
    },
    {
      name: "Facebook",
      icon: asset("/assets/auralyx/social/fb-icon.png"),
      // Replace with your own page, e.g. https://www.facebook.com/your-page
      href: "https://www.facebook.com/",
    },
  ],
};
