import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

export const metadata: Metadata = {
  title: {
    default: "A Little Bit Of Everything Lawncare | Lake Wales, FL",
    template: "%s | ALBOE Lawncare",
  },
  description:
    "Lake Wales, FL landscaping and property services. Lawn care, pressure washing, sod, tree removal, concrete, hauling & car detailing. Owner-operated. Open 24/7. Call (863) 513-4939.",
  keywords: [
    "landscaping Lake Wales FL",
    "lawn care Polk County",
    "pressure washing Lake Wales",
    "sod installation Florida",
    "A Little Bit Of Everything Lawncare",
    "ALBOE Lawncare",
  ],
  authors: [{ name: "A Little Bit Of Everything Lawncare LLC" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "A Little Bit Of Everything Lawncare",
    title: "A Little Bit Of Everything Lawncare | Lake Wales, FL",
    description:
      "No job too big or small. Owner-operated landscaping, lawn care, pressure washing & more. Serving Lake Wales and Polk County. Open 24/7.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#1b3a2b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-lime focus:text-forest focus:font-semibold focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
