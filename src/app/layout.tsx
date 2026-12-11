import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-navy text-cloud font-sans selection:bg-teal/30 selection:text-cloud overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
