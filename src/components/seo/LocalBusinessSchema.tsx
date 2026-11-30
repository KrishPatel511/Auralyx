import JsonLd from "./JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://auralyxskin.vercel.app";

/**
 * LocalBusiness structured data — required on every page (client review, Sep 2026).
 * Tells Google this is a real, physical clinic: name, address, phone, hours.
 */
export default function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "BeautySalon"],
    "@id": `${SITE_URL}/#clinic`,
    name: "AURALYX Clinic",
    alternateName: ["Auralyx", "AURALYX CLINIC", "Auralyx Skin Clinic", "Auralyx Ahmedabad"],
    description:
      "AURALYX Clinic is a luxury skin, hair and longevity clinic in Ahmedabad, India offering HydraGlass facials, microneedling, injectables, body contouring and hair growth treatments.",
    medicalSpecialty: "Dermatologic",
    areaServed: [
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "Country", name: "India" },
    ],
    priceRange: "$$$",
    knowsAbout: [
      "Skin clinic",
      "Hair growth treatment",
      "HydraGlass facial",
      "Microneedling",
      "Exosome therapy",
      "Injectables",
      "Body contouring",
      "Longevity skincare",
    ],
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/assets/auralyx/brand/auralyx-logo.png`,
    url: SITE_URL,
    telephone: "+919825000000",
    email: "info@auralyx.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 Example Street",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      postalCode: "380015",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "18:00",
      },
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "AURALYX CLINIC",
    alternateName: ["Auralyx", "Auralyx Clinic"],
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#clinic` },
  };

  return (
    <>
      <JsonLd data={data} />
      <JsonLd data={website} />
    </>
  );
}
