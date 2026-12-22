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
  title: "KF5 - Portfolio",
  description: "KF5, designer d'interfaces et développeur à Lille. Sites et outils pour les streamers et pour FlashFA, un serveur GTA RP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={font.className + ' antialiased text-foreground bg-background overflow-x-hidden'}>
        <div className="gradient-bg"></div>

        <Navigation />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
