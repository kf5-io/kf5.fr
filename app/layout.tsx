import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

import { IBM_Plex_Sans } from 'next/font/google'
import Navigation from "./components/Navigation/Navigation";

const font = IBM_Plex_Sans({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://kf5.fr"),
  title: "KF5 : designer d'interfaces et développeur à Lille",
  description: "KF5, designer d'interfaces et développeur à Lille. Sites et outils pour les streamers et pour FlashFA, un serveur GTA RP.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "KF5", locale: "fr_FR", url: "./", images: "/partage.jpg" },
  twitter: { card: "summary_large_image" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "KF5",
  url: "https://kf5.fr/",
  image: "https://kf5.fr/partage.jpg",
  jobTitle: "Designer d'interfaces et développeur",
  sameAs: ["https://github.com/kf5-io", "https://twitch.tv/imkf5", "https://x.com/imKF5_", "https://instagram.com/matheo.bda"],
};

// Avant le premier affichage, pour éviter un flash blanc : choix enregistré, sinon mode clair.
const themeScript = `(() => {
  let theme;
  try { theme = localStorage.getItem("theme"); } catch {}
  document.documentElement.dataset.theme = theme || "light";
})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={font.className + ' antialiased text-foreground bg-background overflow-x-hidden'}>
        <div className="gradient-bg"></div>

        <Navigation />
        <SmoothScroll />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
