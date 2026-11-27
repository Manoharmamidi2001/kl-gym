import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/gymData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata = {
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bebas.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
