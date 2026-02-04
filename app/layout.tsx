import type { Metadata } from "next";
import { Fraunces, Space_Grotesk } from "next/font/google";

import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://startup-directory.example.com'),
  title: {
    default: 'Startup Directory | Top 200 Funded Startups',
    template: '%s | Startup Directory',
  },
  description:
    'Discover the top 200 funded startups worldwide. Browse startups by sector, funding, and headquarters. Get insights on funding rounds, sectors, and company profiles.',
  keywords: [
    'startups',
    'funding',
    'venture capital',
    'tech startups',
    'startup directory',
    'funded companies',
    'unicorns',
    'startup database',
  ],
  authors: [{ name: 'Startup Directory Team' }],
  creator: 'Startup Directory',
  publisher: 'Startup Directory',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://startup-directory.example.com',
    title: 'Startup Directory | Top 200 Funded Startups',
    description:
      'Discover the top 200 funded startups worldwide. Browse by sector, funding, and headquarters.',
    siteName: 'Startup Directory',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Startup Directory | Top 200 Funded Startups',
    description:
      'Discover the top 200 funded startups worldwide. Browse by sector, funding, and headquarters.',
    creator: '@startupdirectory',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${fraunces.variable} min-h-screen antialiased`}
      >
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 px-6 py-10">
              <div className="mx-auto w-full max-w-7xl 2xl:max-w-[1400px]">{children}</div>
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
