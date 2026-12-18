import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "IvoirLex — Le droit ivoirien à portée de main",
    template: "%s | IvoirLex",
  },
  description:
    "IvoirLex, plateforme d'accès à l'information juridique en Côte d'Ivoire.",
  applicationName: "IvoirLex",
  keywords: ["droit ivoirien", "lois", "juridique", "Côte d'Ivoire", "IvoirLex"],
  openGraph: {
    title: "IvoirLex — Nul n'est censé ignorer la loi",
    description: "L'information juridique ivoirienne, plus accessible.",
    locale: "fr_CI",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#101a35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
