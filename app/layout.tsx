import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const title = {
  default: "Vysagh Sekhar — Design Manager",
  template: "%s — Vysagh Sekhar",
};
const description =
  "Vysagh Sekhar is a design leader working at the intersection of beauty and purpose — case studies, notes, and how he works.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vysaghsekhar.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Vysagh Sekhar",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${grotesk.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
