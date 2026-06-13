"use client";
import type { ReactNode } from "react";
import "./globals.css";
import { usePathname } from "next/navigation";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/Footer";
config.autoAddCss = false;

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith('/admin');
  return (
    <html lang="fr">
      <head>
        <title>EventSync — Gestion d'événements Web3</title>
        <meta name="description" content="Plateforme de gestion d'événements Web3, conférences et meetups" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>
        {!isAdminPage && <Navbar />}
        <main>{children}</main>
        {!isAdminPage && <Footer />}
      </body>
    </html>
  );
}
