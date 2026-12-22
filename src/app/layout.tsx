
import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
title: {
    default: "Ashritha Supermarket | Everyday Shopping Destination",
    template: "%s | Ashritha Supermarket",
  },
  description:
    "Explore Ashritha Supermarket. Discover our departments, shopping experience, store locations and everyday essentials.",
    keywords: [
    "Ashritha Supermarket",
    "Supermarket",
    "Grocery Shopping",
    "Supermarket Hyderabad",
    "Fresh Products",
    "Shopping Departments",
  ],
  applicationName: "Ashritha Supermarket",
      openGraph: {
    title: "Ashritha Supermarket",
    description:
      "Discover quality, convenience and a better everyday shopping experience.",
    type: "website",
    locale: "en_IN",
    siteName: "Ashritha Supermarket",
  },
        robots: {
    index: true,
    follow: true,
  },
};
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  <body className={inter.className}>
  {children}
</body>
  return (
    <html lang="en">
      <body>
        <AnnouncementBar />
        <Navbar />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
