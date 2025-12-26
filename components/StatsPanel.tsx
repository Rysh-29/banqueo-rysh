"use client";

export function StatsPanel({
  title,
  correctLabel,
  wrongLabel,
  streakLabel,
  correctCount,
  wrongCount,
  streak,
}: {
  title: string;
  correctLabel: string;
  wrongLabel: string;
  streakLabel: string;
  correctCount: number;
  wrongCount: number;
  streak: number;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
      <div className="mb-4 text-sm font-semibold text-zinc-200">{title}</div>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-3">
          <div className="text-xs text-zinc-400">{correctLabel}</div>
          <div className="mt-1 text-2xl font-semibold">{correctCount}</div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-3">
          <div className="text-xs text-zinc-400">{wrongLabel}</div>
          <div className="mt-1 text-2xl font-semibold">{wrongCount}</div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-3">
          <div className="text-xs text-zinc-400">{streakLabel}</div>
          <div className="mt-1 text-2xl font-semibold">{streak}</div>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 text-xs text-zinc-400">Mini chart</div>
        <div className="space-y-2">
          <Bar label="✅" value={correctCount} />
          <Bar label="❌" value={wrongCount} />
        </div>
        <div className="mt-2 text-xs text-zinc-500">(Luego lo cambiamos por un gráfico bonito tipo AMBOSS)</div>
      </div>
    </div>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  const width = Math.min(100, value * 10);

  return (
    <div className="flex items-center gap-2">
      <div className="w-6 text-xs text-zinc-400">{label}</div>
      <div className="h-2 w-full rounded-full bg-zinc-800">
        <div className="h-2 rounded-full bg-zinc-200" style={{ width: `${width}%` }} />
      </div>
      <div className="w-6 text-right text-xs text-zinc-400">{value}</div>
    </div>
  );
}
