"use client";

import { useGiveawayStore } from "@/store/useGiveawayStore";

export default function CriteriaSelector() {
  const criteria = useGiveawayStore((s) => s.criteria);
  const updateCriteria = useGiveawayStore((s) => s.updateCriteria);

  return (
    <div className="card space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">
        2. Critères du concours
      </h2>

      <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
        <span className="text-sm text-slate-700">Avoir commenté le post</span>
        <input
          type="checkbox"
          checked={criteria.requireComment}
          onChange={(e) =>
            updateCriteria({ requireComment: e.target.checked })
          }
        />
      </label>

      <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
        <span className="text-sm text-slate-700">Avoir liké le post</span>
        <input
          type="checkbox"
          checked={criteria.requireLike}
          onChange={(e) => updateCriteria({ requireLike: e.target.checked })}
        />
      </label>

      <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
        <div>
          <span className="text-sm text-slate-700">
            Suivre / aimer la page
          </span>
          <p className="text-xs text-slate-400">
            Vérification manuelle requise (limitation API Meta)
          </p>
        </div>
        <input
          type="checkbox"
          checked={criteria.requireFollow}
          onChange={(e) =>
            updateCriteria({ requireFollow: e.target.checked })
          }
        />
      </label>

      <div className="rounded-lg border border-slate-200 p-3">
        <label className="label-field">
          Nombre d&apos;amis tagués minimum en commentaire
        </label>
        <input
          type="number"
          min={0}
          className="input-field"
          value={criteria.minTags}
          onChange={(e) =>
            updateCriteria({ minTags: Number(e.target.value) || 0 })
          }
        />
      </div>
    </div>
  );
}
