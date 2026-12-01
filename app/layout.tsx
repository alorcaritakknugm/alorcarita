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

export const metadata: Metadata = {
  metadataBase: new URL("https://alorcarita.com"),
  title: "Alor Carita - KKN-PPM UGM",
  description: "Landing page for Tim KKN-PPM UGM 2026 Alor Carita",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${foremost.variable} ${satoshi.variable}`}>
      <body className="font-body antialiased text-navy selection:bg-alor-cyan/20">
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <ScrollToTop />
      </body>
    </html>
  );
}
