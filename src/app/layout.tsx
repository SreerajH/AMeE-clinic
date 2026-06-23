import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { clinic, fullAddress, careAreas } from "@/lib/clinic";

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const description =
  "AMeE Family Clinic in Choolaimedu, Chennai — evening-only general medicine & diabetes care by Dr. Fias Musthafa. 4.9★ across 126 Google reviews. Open Mon–Fri 6:00–9:30 PM, Sat 6:00–8:00 PM. Made for people who work all day. Call +91 98844 64522.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: {
    default:
      "AMeE Family Clinic | Evening General Medicine & Diabetes Doctor, Choolaimedu, Chennai",
    template: "%s · AMeE Family Clinic",
  },
  description,
  keywords: [
    "family doctor Choolaimedu",
    "evening doctor Chennai",
    "diabetes doctor Choolaimedu",
    "general physician near me Chennai",
    "diabetologist Choolaimedu",
    "Dr. Fias Musthafa",
    "AMeE Family Clinic",
    "physician Anna Nedumpathai",
  ],
  authors: [{ name: clinic.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: clinic.url,
    siteName: clinic.name,
    title:
      "AMeE Family Clinic — The family doctor who's open when you're free",
    description,
    images: [{ url: "/images/amee-signboard.jpg", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMeE Family Clinic — Your family's evening doctor",
    description,
    images: ["/images/amee-signboard.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2E7D4F",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${clinic.url}/#clinic`,
  name: clinic.name,
  medicalSpecialty: ["FamilyMedicine", "Endocrinology"],
  description,
  url: clinic.url,
  telephone: clinic.phone.tel,
  image: `${clinic.url}/images/amee-signboard.jpg`,
  priceRange: "₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.line1}, ${clinic.address.line2}`,
    addressLocality: "Choolaimedu, Chennai",
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.latitude,
    longitude: clinic.geo.longitude,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviewCount,
    bestRating: "5",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "18:00",
      closes: "21:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "18:00",
      closes: "20:00",
    },
  ],
  physician: {
    "@type": "Physician",
    name: clinic.doctor,
    medicalSpecialty: ["FamilyMedicine", "Endocrinology"],
  },
  availableService: careAreas.map((c) => ({
    "@type": "MedicalProcedure",
    name: c.title,
  })),
  areaServed: ["Choolaimedu", "Chennai", "Tamil Nadu"],
  isAcceptingNewPatients: true,
  address_full: fullAddress,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${body.variable} ${display.variable} bg-butter font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
