import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site } from "@/content/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Fractional Asset Management for Multifamily | Aligned",
    template: "%s | Aligned Asset Management",
  },
  description:
    "We run your multifamily portfolio like operators — hands-on, no payroll, paid only when your property performs.",
  metadataBase: new URL(site.url),
  openGraph: {
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalEntity,
  url: site.url,
  logo: `${site.url}/logo.png`,
  founders: [
    {
      "@type": "Person",
      name: "Bonny Wayman",
      sameAs: site.linkedinBonny,
    },
    {
      "@type": "Person",
      name: "Eric Nelson",
      sameAs: site.linkedinEric,
    },
  ],
  areaServed: ["Texas", "Oklahoma", "Arkansas", "Oregon", "Colorado"],
  description: site.tagline,
  email: site.email,
  telephone: site.phone,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#2A2A2A] font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
