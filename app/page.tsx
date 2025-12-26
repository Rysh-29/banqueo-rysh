"use client";

import type { Lang } from "../lib/ui";
import { clsx } from "../lib/utils";

type TopBarProps = {
  lang: Lang;
  setLang: (l: Lang) => void;
  title: string;
  subtitle: string;
  isAnswered: boolean;
  showExplanation: boolean;
  toggleExplanation: () => void;
  showExplanationLabel: string;
  hideExplanationLabel: string;
};

export function TopBar({
  lang,
  setLang,
  title,
  subtitle,
  isAnswered,
  showExplanation,
  toggleExplanation,
  showExplanationLabel,
  hideExplanationLabel,
}: TopBarProps) {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
      <div className="space-y-1">
        <div className="text-sm text-zinc-400">{subtitle}</div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Toggle explicación */}
        <button
          onClick={toggleExplanation}
          disabled={!isAnswered}
          className={clsx(
            "rounded-full border px-4 py-2 text-sm transition",
            isAnswered
              ? "border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
              : "border-zinc-900 bg-zinc-950 text-zinc-600 cursor-not-allowed"
          )}
          title={!isAnswered ? "Responde primero" : ""}
        >
          {showExplanation ? hideExplanationLabel : showExplanationLabel}
        </button>

        {/* Language switch */}
        <div className="rounded-full border border-zinc-800 bg-zinc-900 p-1">
          <button
            onClick={() => setLang("es")}
            className={clsx(
              "rounded-full px-3 py-1 text-sm",
              lang === "es"
                ? "bg-zinc-100 text-zinc-950"
                : "text-zinc-300 hover:bg-zinc-800"
            )}
          >
            ES
          </button>
          <button
            onClick={() => setLang("en")}
            className={clsx(
              "rounded-full px-3 py-1 text-sm",
              lang === "en"
                ? "bg-zinc-100 text-zinc-950"
                : "text-zinc-300 hover:bg-zinc-800"
            )}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
