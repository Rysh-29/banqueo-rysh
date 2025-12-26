"use client";

import { clsx } from "@/lib/utils";

export function AchievementsPanel({
  title,
  achievementTitle,
  unlocked,
  unlockedLabel,
  lockedLabel,
  footer,
}: {
  title: string;
  achievementTitle: string;
  unlocked: boolean;
  unlockedLabel: string;
  lockedLabel: string;
  footer: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
      <div className="mb-4 text-sm font-semibold text-zinc-200">{title}</div>

      <div className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950/40 p-3">
        <div className="text-sm text-zinc-200">{achievementTitle}</div>
        <div
          className={clsx(
            "rounded-full px-3 py-1 text-xs font-medium",
            unlocked ? "bg-emerald-500/15 text-emerald-200" : "bg-zinc-800 text-zinc-300"
          )}
        >
          {unlocked ? unlockedLabel : lockedLabel}
        </div>
      </div>

      <div className="mt-4 text-xs text-zinc-500">{footer}</div>
    </div>
  );
}
