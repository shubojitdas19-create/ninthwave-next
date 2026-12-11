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
  title: "Ninthwave — Technology & Digital Systems",
  description:
    "The technology behind your next wave. Websites, custom software, practical AI & automation, and digital products — built around how your business actually works.",
  metadataBase: new URL("https://ninthwave.in"),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Ninthwave — The technology behind your next wave.",
    description:
      "Our full digital home is in the workshop. We're live and shipping websites, business software, and practical automation.",
    url: "https://ninthwave.in",
    siteName: "Ninthwave",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#101820",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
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
        {children}
      </body>
    </html>
  );
}
