import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#F6F6F3",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.daymark-habittracker.online"),
  title: "Daymark — Build Habits That Actually Stick | Privacy-First Habit Tracker",
  description:
    "Zero sign-up required. Instant 1-tap check-ins, 365-day visual heatmaps, focus timer, routines, goals, and private Google Drive backups.",
  keywords: [
    "habit tracker",
    "privacy-first habit tracker",
    "local-first habit app",
    "365 day habit heatmap",
    "no account habit tracker",
    "Daymark",
    "focus timer",
    "routine tracker",
  ],
  authors: [{ name: "Daymark" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.daymark-habittracker.online",
    title: "Daymark — Build Habits That Actually Stick",
    description:
      "Turn daily actions into visual streaks you refuse to break. Zero sign-up required, 365-day heatmaps, focus timer, routines, goals, and private Google Drive backups.",
    siteName: "Daymark",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daymark — Build Habits That Actually Stick",
    description:
      "Privacy-first mobile habit tracker with 1-tap check-ins, 365-day heatmaps, focus timer, routines, and private Google Drive backups.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F6F3] text-[#141413] selection:bg-[#143D2B]/15 selection:text-[#143D2B]">
        {children}
      </body>
    </html>
  );
}
