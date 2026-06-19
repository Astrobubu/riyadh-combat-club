import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./sections.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import ModalProvider from "@/components/ModalProvider";
import Preloader from "@/components/Preloader";
import TextReveal from "@/components/TextReveal";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Riyadh Combat Club — More than a club. A combat sports academy.",
    template: "%s · Riyadh Combat Club",
  },
  description:
    "Riyadh Combat Club (RCC) is Saudi Arabia's leading martial arts and self-defense academy. Muay Thai, Boxing, Wrestling, Kickboxing, Jiu-Jitsu and MMA across 9 branches in Riyadh & Al-Kharj. Book a free trial.",
  keywords: [
    "Riyadh Combat Club",
    "RCC",
    "martial arts Riyadh",
    "MMA Riyadh",
    "Muay Thai Riyadh",
    "Jiu-Jitsu Riyadh",
    "boxing Riyadh",
    "self defense Saudi Arabia",
  ],
  openGraph: {
    title: "Riyadh Combat Club — A combat sports academy",
    description:
      "Discipline, confidence, self-defense, strength, and community. Train across 9 branches in Riyadh & Al-Kharj.",
    url: SITE,
    siteName: "Riyadh Combat Club",
    type: "website",
    images: [{ url: "/images/hero-1.jpg", width: 1200, height: 630 }],
  },
  icons: { icon: "/logo-mark.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* User-supplied Google Sans face. Stack falls back to Plus Jakarta
            Sans + system so type stays premium if the family doesn't resolve. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Preloader />
        <ModalProvider>
          {/* Nav lives outside #smooth-content so position:fixed stays viewport-fixed */}
          <Nav />
          <SmoothScroll>
            <TextReveal />
            {children}
          </SmoothScroll>
        </ModalProvider>
      </body>
    </html>
  );
}
