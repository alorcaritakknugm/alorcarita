import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTop from "@/components/ScrollToTop";

const foremost = localFont({
  src: [
    {
      path: "../public/fonts/foremost-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/foremost-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-title",
  display: "swap",
});

const satoshi = localFont({
  src: [
    { path: "../public/fonts/Satoshi-Light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Satoshi-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/Satoshi-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/Satoshi-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = "https://alorcarita.com";
const TITLE = "Alor Carita — KKN-PPM UGM 2026 Kabola, Alor, NTT";
const DESCRIPTION =
  "Alor Carita, tim KKN-PPM UGM 2026 di Kecamatan Kabola, Kabupaten Alor, NTT. Kenali tim, pilar program kerja, lokasi, dan cerita pengabdian kami.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Alor Carita" },
  description: DESCRIPTION,
  keywords: ["KKN UGM Alor", "KKN-PPM UGM 2026", "Kabola", "Alor", "NTT", "Alor Carita"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Alor Carita",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Alor Carita",
      alternateName: "Tim KKN-PPM UGM 2026 Alor Carita",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      description: DESCRIPTION,
      sameAs: [
        "https://instagram.com/alorcarita",
        "https://tiktok.com/@alor.carita",
        "https://facebook.com/AlorCarita",
      ],
      parentOrganization: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Gadjah Mada",
        url: "https://ugm.ac.id",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Kecamatan Kabola, Kabupaten Alor, Nusa Tenggara Timur",
      },
      subjectOf: {
        "@type": "WebSite",
        "@id": "https://jelajah.alorcarita.com/#website",
        name: "Jelajah Alor Carita",
        url: "https://jelajah.alorcarita.com",
        inLanguage: "id-ID",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Alor Carita",
      url: SITE_URL,
      inLanguage: "id-ID",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${foremost.variable} ${satoshi.variable}`}>
      <body className="font-body antialiased text-navy selection:bg-alor-cyan/20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <ScrollToTop />
      </body>
    </html>
  );
}
