import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import { HOSPITAL, SITE_URL } from "@/lib/site";

const display = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `MS-39 Guided Femto LASIK | ${HOSPITAL}`, template: `%s | ${HOSPITAL}` },
  description:
    "MS-39 Guided Femto LASIK glasses removal surgery in Pakistan — advanced 3D corneal mapping and a detailed eye assessment at Amanat Eye Hospital.",
  applicationName: HOSPITAL,
  robots: { index: true, follow: true },
  verification: { google: "gSd4RKJSCUzX9kgQnmuUCDZkZPEvx3JwYejb7VSbyi8" },
};

export const viewport: Viewport = {
  themeColor: "#06141f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
