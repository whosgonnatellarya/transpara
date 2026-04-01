type Props = {
  label: string;
  score: number;
};

export function ScoreCard({ label, score }: Props) {
  const tone = score > 75 ? "text-emerald-300" : score > 50 ? "text-amber-300" : "text-rose-300";

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-4">
      <p className="text-xs uppercase tracking-wider text-slate-400">{label}</p>
      <p className={`text-3xl font-bold ${tone}`}>{score}</p>
    </div>
  );
}
