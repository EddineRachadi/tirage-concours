import ConnectionForm from "@/components/ConnectionForm";
import CriteriaSelector from "@/components/CriteriaSelector";
import ParticipantsTable from "@/components/ParticipantsTable";
import WinnerDrawCard from "@/components/WinnerDrawCard";
import ExportButton from "@/components/ExportButton";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 sm:py-12">
      <div className="mx-auto mb-8 max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          🎁 Tirage Concours
        </h1>
        <p className="mt-1 max-w-2xl text-slate-500">
          Vérifiez automatiquement les participants d&apos;un concours
          Facebook ou Instagram (commentaires, tags, likes) via l&apos;API
          officielle Meta, puis tirez au sort un gagnant en toute
          transparence.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <ConnectionForm />
          <CriteriaSelector />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <ParticipantsTable />
          <WinnerDrawCard />
          <ExportButton />
        </div>
      </div>
    </main>
  );
}
