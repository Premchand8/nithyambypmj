import type { Metadata, Viewport } from "next";
import { Cinzel, Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import "./globals.css";

/** Brand font - Baskerville (guidelines) */
const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-baskerville",
  display: "swap",
});

/** Alternative brand font - Trajan Pro stand-in (guidelines) */
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cinzel",
  display: "swap",
});

/** UI sans for chrome only - not a brand display face */
const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nithyam.example"),
  title: {
    default: "Nithyam by PMJ Jewels | Handcrafted Silver",
    template: "%s | Nithyam by PMJ Jewels",
  },
  description:
    "Nithyam - handcrafted silver jewellery by PMJ Jewels. Shop idols, jhoolas, gifts and more. Silver, crafted to perfection.",
  keywords: [
    "Nithyam",
    "PMJ Jewels",
    "handcrafted silver",
    "silver idols",
    "silver jewellery",
    "Hyderabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Nithyam by PMJ Jewels",
    title: "Nithyam by PMJ Jewels | Handcrafted Silver",
    description:
      "Handcrafted silver jewellery by PMJ Jewels - idols, jhoolas, gifting and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nithyam by PMJ Jewels",
    description: "Handcrafted silver - crafted to perfection.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body
        className={`${baskerville.variable} ${cinzel.variable} ${sourceSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
