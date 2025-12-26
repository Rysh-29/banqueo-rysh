"use client";

import type { Lang } from "@/lib/ui";
import type { Question, OptionId } from "@/lib/question";
import { clsx } from "@/lib/utils";

type Props = {
  lang: Lang;
  t: Record<string, string>;
  q: Question;
  selected: OptionId | null;
  isAnswered: boolean;
  showExplanation: boolean;
  onAnswer: (id: OptionId) => void;
  correctId?: OptionId;
};

export function QuestionCard({
  lang,
  t,
  q,
  selected,
  isAnswered,
  showExplanation,
  onAnswer,
  correctId,
}: Props) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-zinc-400">
          {t.topic}: <span className="text-zinc-200">{q.topic}</span>
        </div>
        <div className="text-xs text-zinc-400">ID: {q.id}</div>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold leading-snug">
        {q.stem[lang]}
      </h2>
      <div className="mt-2 text-sm text-zinc-400">{t.choose}</div>

      {/* Options */}
      <div className="mt-5 space-y-3">
        {q.options.map((opt) => {
          const isSelected = selected === opt.id;
          const isCorrect = opt.correct;

          return (
            <button
              key={opt.id}
              onClick={() => onAnswer(opt.id)}
              disabled={isAnswered}
              className={clsx(
                "w-full rounded-xl border px-4 py-4 text-left transition",
                "border-zinc-800 bg-zinc-950/40 hover:bg-zinc-950/70",
                isSelected && "ring-2 ring-zinc-200/40",
                isAnswered && isCorrect && "border-emerald-500/40 bg-emerald-500/10",
                isAnswered && isSelected && !isCorrect && "border-rose-500/40 bg-rose-500/10"
              )}
            >
              <div className="flex items-start gap-3">
                {/* Option letter */}
                <div
                  className={clsx(
                    "mt-0.5 flex h-7 w-7 items-center justify-center rounded-full border text-sm font-semibold",
                    "border-zinc-700 text-zinc-200",
                    isAnswered && isCorrect && "border-emerald-500/50 text-emerald-200",
                    isAnswered && isSelected && !isCorrect && "border-rose-500/50 text-rose-200"
                  )}
                >
                  {opt.id}
                </div>

                {/* Text + explanation */}
                <div className="flex-1">
                  <div className="text-base text-zinc-100">
                    {opt.text[lang]}
                  </div>

                  {isAnswered && showExplanation && (
                    <div className="mt-2 text-sm text-zinc-300">
                      {opt.why[lang]}
                    </div>
                  )}
                </div>

                {/* Result badge */}
                {isAnswered && opt.id === correctId && (
                  <div className="text-xs font-medium text-emerald-200">
                    {t.correct}
                  </div>
                )}
                {isAnswered && isSelected && opt.id !== correctId && (
                  <div className="text-xs font-medium text-rose-200">
                    {t.incorrect}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
