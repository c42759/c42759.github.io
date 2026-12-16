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

export const metadata = {
  metadataBase: new URL("https://c42759.github.io"),
  title: "Carlos Quintinha | Software Architect & Tech Reviewer",
  description: "The digital home of Carlos Quintinha. Discover my experience in software architecture, read my tech blog, and explore my workspace and gaming interests.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    images: [
      {
        url: "/avatar.jpg",
        width: 800,
        height: 800,
        alt: "Carlos Quintinha Avatar",
      },
    ],
  },
};

import StickyMenu from '@/components/StickyMenu';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import EditorialFooter from '@/components/EditorialFooter';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GoogleAnalytics />
        <div className="min-h-screen bg-[#001514] text-[#FBFFFE] font-sans selection:bg-[#E6AF2E] selection:text-[#001514] pb-10">
          <main className="flex flex-col items-center w-full">
            <StickyMenu />
            {children}
          </main>

          <EditorialFooter />
        </div>
      </body>
    </html>
  );
}
