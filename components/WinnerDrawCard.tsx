"use client";

import { useState } from "react";
import { useGiveawayStore } from "@/store/useGiveawayStore";
import { isParticipantValid } from "@/types/giveaway";
import { Dices, PartyPopper } from "lucide-react";

export default function WinnerDrawCard() {
  const participants = useGiveawayStore((s) => s.participants);
  const criteria = useGiveawayStore((s) => s.criteria);
  const winners = useGiveawayStore((s) => s.winners);
  const setWinners = useGiveawayStore((s) => s.setWinners);

  const [winnerCount, setWinnerCount] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);

  const validParticipants = participants.filter(
    (p) => isParticipantValid(p, criteria).valid
  );

  const handleDraw = () => {
    if (validParticipants.length === 0) return;
    setIsDrawing(true);

    // petite animation de suspense avant de révéler le(s) gagnant(s)
    setTimeout(() => {
      const shuffled = [...validParticipants].sort(() => Math.random() - 0.5);
      setWinners(shuffled.slice(0, Math.min(winnerCount, shuffled.length)));
      setIsDrawing(false);
    }, 900);
  };

  return (
    <div className="card space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">
        4. Tirage au sort
      </h2>

      <p className="text-sm text-slate-500">
        <strong>{validParticipants.length}</strong> participant(s) valide(s)
        sur {participants.length} au total.
      </p>

      <div className="flex items-center gap-3">
        <label className="text-sm text-slate-600">
          Nombre de gagnants
        </label>
        <input
          type="number"
          min={1}
          max={Math.max(validParticipants.length, 1)}
          className="input-field w-20"
          value={winnerCount}
          onChange={(e) => setWinnerCount(Number(e.target.value) || 1)}
        />
      </div>

      <button
        type="button"
        onClick={handleDraw}
        disabled={validParticipants.length === 0 || isDrawing}
        className="btn-primary w-full"
      >
        <Dices size={16} className={isDrawing ? "animate-spin" : ""} />
        {isDrawing ? "Tirage en cours..." : "Lancer le tirage au sort"}
      </button>

      {winners.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="mb-2 flex items-center gap-2 font-semibold text-amber-800">
            <PartyPopper size={18} /> Gagnant(s)
          </p>
          <ul className="space-y-1">
            {winners.map((w) => (
              <li key={w.id} className="text-sm text-amber-900">
                🎉 {w.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
