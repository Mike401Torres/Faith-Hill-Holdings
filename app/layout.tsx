import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://faith-hill-holdings.vercel.app"),
  title: "Faith Hill Holdings LLC",
  description:
    "Affordable housing, commercial space and local investment opportunities in Winslow and Central Maine.",
  applicationName: "Faith Hill Holdings LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Faith Hill Holdings LLC",
    title: "Faith Hill Holdings LLC",
    description:
      "Affordable housing, commercial space and local investment opportunities in Winslow and Central Maine.",
    images: [{
      url: "/brand/social-preview.png",
      width: 1200,
      height: 630,
      alt: "Faith Hill Holdings LLC — Winslow and Central Maine",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Faith Hill Holdings LLC",
    description:
      "Affordable housing, commercial space and local investment opportunities in Winslow and Central Maine.",
    images: ["/brand/social-preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
