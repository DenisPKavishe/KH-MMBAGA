import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AOSProvider from "@/providers/AOSProvider";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "KH MMBAGA — Construction and Supplier Since 2008",
  description: "Premier construction & supply partner in Arusha, Moshi, and across Tanzania. Trusted by breweries, industries & enterprises.",
  keywords: "construction Tanzania, building supplies Arusha, industrial painting, brewery construction, hardware store Moshi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
      </head>
      <body className={`${roboto.variable} font-sans antialiased bg-gray-50 overflow-x-hidden`}>
        <AOSProvider />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}