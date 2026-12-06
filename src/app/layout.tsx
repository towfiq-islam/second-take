import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Second Take — Film Reviews & Editorial Criticism",
    template: "%s | Second Take",
  },
  description:
    "Considered film reviews, criterion-based ratings, and curated cinema notes from Second Take.",
  openGraph: {
    type: "website",
    siteName: "Second Take",
    title: "Second Take — Film Reviews & Editorial Criticism",
    description:
      "Considered film reviews, criterion-based ratings, and curated cinema notes from Second Take.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Second Take",
    description:
      "Considered film reviews, criterion-based ratings, and curated cinema notes from Second Take.",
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
      className={`${instrumentSerif.variable} ${geist.variable}`}
    >
      <body className="min-h-screen bg-[#f7f4ed] text-[#24211f] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
