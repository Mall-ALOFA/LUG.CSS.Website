import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Computer Science Society - Lancaster University Ghana",
    template: "%s | CSS LUG",
  },
  description: "The Computer Science Society (CSS) at Lancaster University Ghana - Empowering future technologists through community, learning, and innovation.",
  keywords: ["computer science", "student society", "lancaster university ghana", "tech community", "hackathon", "workshops", "programming"],
  authors: [{ name: "CSS Technical Team" }],
  creator: "CSS Technical Team",
  publisher: "Computer Science Society - Lancaster University Ghana",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: "https://lug-css-website.vercel.app",
    siteName: "CSS LUG",
    title: "Computer Science Society - Lancaster University Ghana",
    description: "Empowering future technologists through community, learning, and innovation",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "CSS LUG - Computer Science Society",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Computer Science Society - Lancaster University Ghana",
    description: "Empowering future technologists through community, learning, and innovation",
    images: ["/images/og-image.png"],
    creator: "@LUG_CSS",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1E40AF" },
    { media: "(prefers-color-scheme: dark)", color: "#1E3A8A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        <Header />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}