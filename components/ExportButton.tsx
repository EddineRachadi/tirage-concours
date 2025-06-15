"use client";

import Papa from "papaparse";
import { useGiveawayStore } from "@/store/useGiveawayStore";
import { isParticipantValid } from "@/types/giveaway";
import { Download } from "lucide-react";

export default function ExportButton() {
  const participants = useGiveawayStore((s) => s.participants);
  const criteria = useGiveawayStore((s) => s.criteria);
  const winners = useGiveawayStore((s) => s.winners);

  const handleExport = () => {
    const rows = participants.map((p) => {
      const { valid, reasons } = isParticipantValid(p, criteria);
      return {
        Nom: p.name,
        Plateforme: p.platform,
        Commenté: p.commented ? "Oui" : "Non",
        "Nb tags": p.tagCount,
        Liké: p.liked ? "Oui" : "Non",
        "Suit la page": p.followsPage ? "Oui" : "Non",
        Statut: valid ? "Valide" : "Invalide",
        "Raisons (si invalide)": reasons.join(" ; "),
        Gagnant: winners.some((w) => w.id === p.id) ? "🎉 Oui" : "",
      };
    });

    const csv = Papa.unparse(rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "resultats-concours.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (participants.length === 0) return null;

  return (
    <button type="button" onClick={handleExport} className="btn-secondary w-full">
      <Download size={16} /> Exporter les résultats (CSV)
    </button>
  );
}
