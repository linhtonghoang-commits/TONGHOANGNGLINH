import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Play,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { TU_LAY_CHALLENGES } from '../data/lessonData';
import { TuLayActionId } from '../types/lesson';

interface TuLayMatchGameProps {
  solvedIds: TuLayActionId[];
  onSolveChallenge: (id: TuLayActionId) => void;
  onTrigger3DAction: (id: TuLayActionId) => void;
  onBackPart: () => void;
  onAdvancePart: () => void;
}

export const TuLayMatchGame: React.FC<TuLayMatchGameProps> = ({
  solvedIds,
  onSolveChallenge,
  onTrigger3DAction,
  onBackPart,
  onAdvancePart,
}) => {
  const initialIdx = Math.max(
    0,
    TU_LAY_CHALLENGES.findIndex((c) => !solvedIds.includes(c.id))
  );
  const [activeIdx, setActiveIdx] = useState(
    solvedIds.length >= TU_LAY_CHALLENGES.length ? TU_LAY_CHALLENGES.length - 1 : initialIdx
  );
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [feedbackKind, setFeedbackKind] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const challenge = TU_LAY_CHALLENGES[activeIdx];
  const isSolved = solvedIds.includes(challenge.id);
  const effectiveSolved = isSolved || feedbackKind === 'correct';
  const allSolved = solvedIds.length >= TU_LAY_CHALLENGES.length;

  const handleStep = (nextIdx: number) => {
    setActiveIdx(nextIdx);
    setPickedOption(null);
    setFeedbackKind('idle');
    const target = TU_LAY_CHALLENGES[nextIdx];
    if (solvedIds.includes(target.id)) {
      onTrigger3DAction(target.id);
    }
    soundEngine.playChime('transition');
  };

  const handlePickOption = (option: string) => {
    setPickedOption(option);
    if (option === challenge.correctWord) {
      setFeedbackKind('correct');
      onSolveChallenge(challenge.id);
      onTrigger3DAction(challenge.id);
      soundEngine.playChime('constructive');
    } else {
      setFeedbackKind('wrong');
      soundEngine.playChime('cautionary');
    }
  };

  return (
    <section
      aria-label="Phần 2: Trò chơi ghép từ láy kích hoạt chuyển động 3D"
      className="absolute bottom-3 left-4 right-4 z-20 bg-slate-950/92 border border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[45%]"
    >
      {/* Header: Single Current Challenge Progress Only */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-sm sm:text-base font-bold text-white truncate">
            Phần 2: Ghép Từ Láy Kích Hoạt Chuyển Động 3D
          </h2>
          <span className="text-xs font-mono-nums font-semibold text-amber-300 whitespace-nowrap shrink-0">
            Câu {activeIdx + 1}/{TU_LAY_CHALLENGES.length}
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-xs font-mono-nums font-semibold text-emerald-300 whitespace-nowrap shrink-0">
            +{solvedIds.length * 2}/10 điểm
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeIdx > 0 ? (
            <button
              type="button"
              onClick={() => handleStep(activeIdx - 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Câu trước</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBackPart}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Xem lại Phần 1</span>
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-y-auto custom-scroll">
        {/* Left: Current Sentence */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              {challenge.pageRef} · Nhân vật quan sát:{' '}
              <strong className="text-amber-300">{challenge.characterFocus}</strong>
            </span>
            <span>Chọn từ láy đúng để mở khóa câu tiếp theo</span>
          </div>

          <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-sm sm:text-base text-slate-100 leading-relaxed">
            “{challenge.sentenceBefore}{' '}
            <span
              className={`inline-block px-2.5 py-0.5 mx-1 rounded font-semibold border ${
                effectiveSolved
                  ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                  : 'bg-slate-950 border-amber-400/50 text-amber-300'
              }`}
            >
              {effectiveSolved ? challenge.correctWord : '......'}
            </span>{' '}
            {challenge.sentenceAfter}”
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {challenge.options.map((opt) => {
              const isPicked = pickedOption === opt;
              const isRight = opt === challenge.correctWord;
              let btnStyle =
                'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-100';
              if (effectiveSolved && isRight) {
                btnStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-200';
              } else if (isPicked && !isRight) {
                btnStyle = 'bg-rose-500/20 border-rose-400 text-rose-200';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePickOption(opt)}
                  className={`px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: 3D Feedback & Next Step Gate */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-3">
          {effectiveSolved ? (
            <div className="p-3.5 rounded-lg bg-slate-900/90 border border-emerald-500/40 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chính xác! Đã kích hoạt “{challenge.correctWord}”</span>
                </div>
                <span className="text-xs text-amber-300 font-medium">{challenge.layType}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {challenge.effectNote}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onTrigger3DAction(challenge.id);
                    soundEngine.playChime('discover');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-amber-300 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Xem lại động tác 3D</span>
                </button>

                {activeIdx < TU_LAY_CHALLENGES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleStep(activeIdx + 1)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-slate-950 cursor-pointer"
                  >
                    <span>Từ láy tiếp theo</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : allSolved ? (
                  <button
                    type="button"
                    onClick={onAdvancePart}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-emerald-400 hover:bg-emerald-300 text-xs font-semibold text-slate-950 cursor-pointer"
                  >
                    <span>Sang Phần 3: Đồng lúa mì Hoàng tử bé</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          ) : feedbackKind === 'wrong' ? (
            <div className="p-3.5 rounded-lg bg-rose-950/40 border border-rose-500/40 space-y-2">
              <div className="flex items-center gap-2 text-rose-300 text-sm font-semibold">
                <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chưa phải từ láy phù hợp văn cảnh của Tô Hoài</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Gợi ý: Hãy tìm từ có hai tiếng quan hệ về âm (lặp âm đầu hoặc lặp vần) giúp gợi hình, gợi thanh cho hành động của <strong>{challenge.characterFocus}</strong>.
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-slate-900/75 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="font-semibold text-amber-300">Nhiệm vụ Phần 2</div>
              <p className="leading-relaxed">
                Hoàn thành lần lượt 5 câu ghép từ láy để quan sát <strong>Dế Mèn</strong> và <strong>Dế Choắt</strong> diễn hoạt trên bãi cỏ 3D trước khi bước sang cánh đồng lúa mì ở Phần 3.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
