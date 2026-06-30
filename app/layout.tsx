import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soulaiman Messaya | Candidature dnata Switzerland AG",
  description:
    "Portfolio de candidature pour un poste d'Agent piste et Agent tri-bagages en CDD chez dnata Switzerland AG."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
