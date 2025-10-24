import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "EQUILIBRIUM — Social Dining Experience",
  description: "Join or start social dining experiences at the city's favourite spots.",
  openGraph: {
    type: "website",
    url: "https://example.com/",
    siteName: "EQUILIBRIUM",
    title: "EQUILIBRIUM — Social Dining Experience",
    description: "Join or start social dining experiences at the city's favourite spots.",
    images: [{ url: "https://i.postimg.cc/D4srPrFb/equilibrium-logo.png", width: 1200, height: 630, alt: "EQUILIBRIUM" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "EQUILIBRIUM — Social Dining Experience",
    description: "Meet new people for friendship, personal growth, and professional connection.",
    images: ["https://i.postimg.cc/D4srPrFb/equilibrium-logo.png"]
  },
  icons: { icon: "/favicon.ico" },
  alternates: { canonical: "https://example.com/" },
  themeColor: "#fa5d89"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
