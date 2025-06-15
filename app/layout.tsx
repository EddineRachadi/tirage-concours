import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tirage Concours — Tirage au sort pour concours Facebook/Instagram",
  description:
    "Vérifiez automatiquement les critères de participation (commentaires, tags, likes) et tirez au sort un gagnant parmi les participants valides.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
