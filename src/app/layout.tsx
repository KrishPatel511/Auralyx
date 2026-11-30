import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Hanken_Grotesk, Fraunces } from "next/font/google";
import AppProviders from "@/src/providers/AppProviders";
import { Toaster } from "sonner";
import LocalBusinessSchema from "@/src/components/seo/LocalBusinessSchema";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://auralyxskin.vercel.app";

const SITE_NAME = "AURALYX CLINIC";
const SITE_TITLE = "AURALYX CLINIC | Best Skin, Hair & Longevity Clinic in Ahmedabad, India";
const SITE_DESCRIPTION =
  "AURALYX Clinic is a luxury skin clinic, hair clinic and longevity clinic in Ahmedabad, India. Book HydraGlass facials, microneedling, injectables, body contouring and hair growth treatments with expert doctors.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Auralyx",
    "Auralyx Clinic",
    "Auralyx skin clinic",
    "clinic",
    "skin clinic",
    "best skin clinic in India",
    "top clinic in India",
    "clinic in Ahmedabad",
    "skin clinic in Ahmedabad",
    "best skin clinic in Ahmedabad",
    "hair clinic in Ahmedabad",
    "aesthetic clinic in Ahmedabad",
    "Auralyx Ahmedabad",
    "aesthetic clinic",
    "dermatology clinic",
    "hair growth treatment",
    "hair clinic",
    "longevity clinic",
    "HydraGlass facial",
    "glass skin treatment",
    "microneedling",
    "exosome treatment",
    "botox and fillers",
    "acne treatment",
    "pigmentation treatment",
    "anti-ageing treatment",
    "body contouring",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Health & Beauty",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  formatDetection: { telephone: true, email: true, address: true },
};

// The site is dark-only: tell the browser so scrollbars, form controls and the
// mobile address bar render dark instead of following the visitor's OS theme.
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#3d4844",
};

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-hanken",
});

// FIX: Removed weight and style arrays so Next.js treats it as a Variable Font
const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz", "WONK"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${fraunces.variable}`}
    >
      <body className="max-w-[1920px] mx-auto ">
        <LocalBusinessSchema />

        <Toaster
          position="top-center"
          richColors
          expand={false}
          closeButton
          duration={4000}
        />

        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
