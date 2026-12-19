import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Ninthwave — Technology & Digital Systems",
    template: "%s | Ninthwave",
  },
  description:
    "The technology behind your next wave. Websites, e-commerce stores, custom software, practical AI & automation, and digital products — built around how your business actually works.",
  keywords: [
    "Ninthwave",
    "web development India",
    "custom software development",
    "billing software",
    "e-commerce websites",
    "AI automation",
    "business software Tripura",
    "Dharmanagar software company",
    "digital systems",
  ],
  authors: [{ name: "Ninthwave", url: "https://www.ninthwave.in" }],
  creator: "Ninthwave",
  publisher: "Ninthwave",
  metadataBase: new URL("https://www.ninthwave.in"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Ninthwave — Technology & Digital Systems",
    description:
      "The technology behind your next wave. Websites, online stores, custom software, and practical AI & automation — built around how your business actually works.",
    url: "https://www.ninthwave.in",
    siteName: "Ninthwave",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-preview.jpg",
        secureUrl: "https://www.ninthwave.in/og-preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Ninthwave — Technology & Digital Systems. Websites, Online Stores, Software, Automation.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ninthwave — Technology & Digital Systems",
    description:
      "The technology behind your next wave. Websites, online stores, custom software, and practical AI & automation.",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Ninthwave — Technology & Digital Systems",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#101820",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.ninthwave.in/#organization",
      name: "Ninthwave",
      legalName: "Ninthwave",
      url: "https://www.ninthwave.in",
      logo: "https://www.ninthwave.in/brand/ninthwave-icon-color-on-dark.svg",
      image: "https://www.ninthwave.in/og-preview.jpg",
      description:
        "Technology & Digital Systems studio building websites, e-commerce platforms, custom software, practical AI & automation, and digital products.",
      email: "business@ninthwave.in",
      telephone: "+91-69097-92826",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dharmanagar",
        addressRegion: "Tripura",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-69097-92826",
        email: "business@ninthwave.in",
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Bengali", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.ninthwave.in/#website",
      url: "https://www.ninthwave.in",
      name: "Ninthwave",
      publisher: { "@id": "https://www.ninthwave.in/#organization" },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full scroll-smooth bg-navy antialiased motion-reduce:scroll-auto`}
    >
      <body className="min-h-full overflow-x-clip bg-navy font-sans text-cloud selection:bg-gold/30 selection:text-cloud">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
