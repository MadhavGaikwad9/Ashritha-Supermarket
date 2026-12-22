
import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans, Nunito } from "next/font/google";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
      "http://localhost:3000",
  ),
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
const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${nunito.variable}`}>
      <body className={dmSans.className}>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-leaf px-4 py-3 text-sm font-bold text-white focus:translate-y-0"
        >
          Skip to main content
        </a>
        <AnnouncementBar />
        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
