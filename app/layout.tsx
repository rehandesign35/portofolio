import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rehan Rizwan | AI Engineer",
  description:
    "Rehan Rizwan builds voice agents, retrieval systems, and automation for lead recovery. Explore demos, evaluation results, and source code.",
  openGraph: {
    title: "Rehan Rizwan | AI Engineer",
    description:
      "Rehan Rizwan builds voice agents, retrieval systems, and automation for lead recovery. Explore demos, evaluation results, and source code.",
    type: "website",
    locale: "en_US",
    siteName: "Rehan — AI Engineer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rehan Rizwan | AI Engineer",
    description:
      "Rehan Rizwan builds voice agents, retrieval systems, and automation for lead recovery. Explore demos, evaluation results, and source code.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-text-primary font-body">
        {children}
      </body>
    </html>
  );
}
