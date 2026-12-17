import type { Metadata, Viewport } from "next";
import { Gantari } from "next/font/google";
import { profile, siteUrl } from "@/content/site";
import "./globals.css";

const gantari = Gantari({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-gantari",
});

const title = `${profile.name}, ${profile.jobTitle} in Indonesia`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.summary,
  openGraph: {
    title,
    description: profile.summary,
    url: "/",
    type: "profile",
    siteName: profile.name,
    images: [{ url: "/images/share.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#e3e9e6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={gantari.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
