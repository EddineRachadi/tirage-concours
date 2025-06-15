"use client";

import { useGiveawayStore } from "@/store/useGiveawayStore";
import { buildFacebookParticipants, buildInstagramParticipants } from "@/lib/participantsBuilder";
import { Loader2, Search } from "lucide-react";

export default function ConnectionForm() {
  const settings = useGiveawayStore((s) => s.settings);
  const updateSettings = useGiveawayStore((s) => s.updateSettings);
  const setParticipants = useGiveawayStore((s) => s.setParticipants);
  const isLoading = useGiveawayStore((s) => s.isLoading);
  const setLoading = useGiveawayStore((s) => s.setLoading);
  const setError = useGiveawayStore((s) => s.setError);
  const error = useGiveawayStore((s) => s.error);

  const handleFetch = async () => {
    setError(null);

    if (!settings.accessToken || !settings.postId) {
      setError("Merci de renseigner le token d'accès et l'identifiant du post.");
      return;
    }

    setLoading(true);
    try {
      if (settings.platform === "facebook") {
        const [commentsRes, reactionsRes] = await Promise.all([
          fetch("/api/facebook/comments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              postId: settings.postId,
              accessToken: settings.accessToken,
            }),
          }).then((r) => r.json()),
          fetch("/api/facebook/reactions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              postId: settings.postId,
              accessToken: settings.accessToken,
            }),
          }).then((r) => r.json()),
        ]);

        if (commentsRes.error) throw new Error(commentsRes.error);
        if (reactionsRes.error) throw new Error(reactionsRes.error);

        const participants = buildFacebookParticipants(
          commentsRes.comments || [],
          reactionsRes.reactions || []
        );
        setParticipants(participants);
      } else {
        const commentsRes = await fetch("/api/instagram/comments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mediaId: settings.postId,
            accessToken: settings.accessToken,
          }),
        }).then((r) => r.json());

        if (commentsRes.error) throw new Error(commentsRes.error);

        const participants = buildInstagramParticipants(
          commentsRes.comments || []
        );
        setParticipants(participants);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de la récupération des données."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">
        1. Connexion au post
      </h2>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => updateSettings({ platform: "facebook" })}
          className={`rounded-lg border py-2 text-sm font-semibold transition ${
            settings.platform === "facebook"
              ? "border-facebook bg-blue-50 text-facebook"
              : "border-slate-200 text-slate-500 hover:bg-slate-50"
          }`}
        >
          Facebook
        </button>
        <button
          type="button"
          onClick={() => updateSettings({ platform: "instagram" })}
          className={`rounded-lg border py-2 text-sm font-semibold transition ${
            settings.platform === "instagram"
              ? "border-instagram bg-pink-50 text-instagram"
              : "border-slate-200 text-slate-500 hover:bg-slate-50"
          }`}
        >
          Instagram
        </button>
      </div>

      <div>
        <label className="label-field">
          {settings.platform === "facebook"
            ? "ID du post Facebook"
            : "ID du média Instagram"}
        </label>
        <input
          className="input-field"
          placeholder={
            settings.platform === "facebook"
              ? "Ex : 1234567890_0987654321"
              : "Ex : 17895695668004550"
          }
          value={settings.postId}
          onChange={(e) => updateSettings({ postId: e.target.value })}
        />
      </div>

      <div>
        <label className="label-field">Token d&apos;accès (Graph API)</label>
        <input
          type="password"
          className="input-field"
          placeholder="EAAG..."
          value={settings.accessToken}
          onChange={(e) => updateSettings({ accessToken: e.target.value })}
        />
        <p className="mt-1 text-xs text-slate-400">
          Le token n&apos;est jamais stocké : il est envoyé uniquement à
          l&apos;API Meta pour cette requête.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleFetch}
        disabled={isLoading}
        className="btn-primary w-full"
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin" size={16} /> Récupération en
            cours...
          </>
        ) : (
          <>
            <Search size={16} /> Récupérer les participants
          </>
        )}
      </button>
    </div>
  );
}
