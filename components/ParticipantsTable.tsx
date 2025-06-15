"use client";

import { useGiveawayStore } from "@/store/useGiveawayStore";
import { isParticipantValid } from "@/types/giveaway";
import { HelpCircle } from "lucide-react";

export default function ParticipantsTable() {
  const participants = useGiveawayStore((s) => s.participants);
  const criteria = useGiveawayStore((s) => s.criteria);
  const toggleFollowsPage = useGiveawayStore((s) => s.toggleFollowsPage);
  const toggleLiked = useGiveawayStore((s) => s.toggleLiked);

  if (participants.length === 0) {
    return (
      <div className="card">
        <h2 className="mb-2 text-lg font-semibold text-slate-900">
          3. Participants
        </h2>
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Récupère les participants depuis l&apos;étape 1 pour les voir
          apparaître ici.
        </p>
      </div>
    );
  }

  const showFollowColumn = criteria.requireFollow;
  const showLikeColumn = criteria.requireLike;

  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          3. Participants ({participants.length})
        </h2>
      </div>

      <div className="max-h-[420px] overflow-y-auto">
        <table className="w-full text-left text-sm">
          <thead className="sticky top-0 bg-white text-xs uppercase text-slate-400">
            <tr>
              <th className="pb-2">Nom</th>
              <th className="pb-2">Commenté</th>
              <th className="pb-2">Tags</th>
              {showLikeColumn && <th className="pb-2">Like</th>}
              {showFollowColumn && <th className="pb-2">Suit la page</th>}
              <th className="pb-2">Statut</th>
            </tr>
          </thead>
          <tbody>
            {participants.map((p) => {
              const { valid, reasons } = isParticipantValid(p, criteria);
              return (
                <tr key={p.id} className="border-t border-slate-100">
                  <td className="py-2 font-medium text-slate-900">
                    {p.name}
                  </td>
                  <td className="py-2">{p.commented ? "✅" : "❌"}</td>
                  <td className="py-2">{p.tagCount}</td>
                  {showLikeColumn && (
                    <td className="py-2">
                      {p.likeVerifiable ? (
                        p.liked ? (
                          "✅"
                        ) : (
                          "❌"
                        )
                      ) : (
                        <label className="flex items-center gap-1 text-xs text-slate-500">
                          <input
                            type="checkbox"
                            checked={p.liked}
                            onChange={() => toggleLiked(p.id)}
                          />
                          manuel
                        </label>
                      )}
                    </td>
                  )}
                  {showFollowColumn && (
                    <td className="py-2">
                      <input
                        type="checkbox"
                        checked={p.followsPage}
                        onChange={() => toggleFollowsPage(p.id)}
                      />
                    </td>
                  )}
                  <td className="py-2">
                    {valid ? (
                      <span className="badge-valid">Valide</span>
                    ) : (
                      <span
                        className="badge-invalid inline-flex cursor-help items-center gap-1"
                        title={reasons.join(", ")}
                      >
                        Invalide <HelpCircle size={12} />
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
