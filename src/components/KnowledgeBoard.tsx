import React from 'react';
import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { KNOWLEDGE_SECTIONS, LESSON_META, WORD_PRACTICE_ITEMS } from '../data/lessonData';

interface KnowledgeBoardProps {
  answers: Record<string, 'don' | 'ghep' | 'lay'>;
  onAnswerWord: (word: string, type: 'don' | 'ghep' | 'lay') => void;
  onResetAnswers: () => void;
}

export const KnowledgeBoard: React.FC<KnowledgeBoardProps> = ({
  answers,
  onAnswerWord,
  onResetAnswers,
}) => {
  const correctCount = WORD_PRACTICE_ITEMS.filter((item) => answers[item.word] === item.type).length;

  return (
    <div className="w-full h-full overflow-y-auto custom-scroll bg-slate-950 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-medium text-amber-400">
              {LESSON_META.subject} · {LESSON_META.unitTitle}
            </div>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Bảng Tri thức Ngữ văn & Thực hành Tiếng Việt
            </h2>
          </div>
          <div className="text-xs text-slate-300 italic">
            “{LESSON_META.epigraph}” — {LESSON_META.epigraphSource}
          </div>
        </div>

        {/* Textbook Knowledge Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {KNOWLEDGE_SECTIONS.map((sec) => (
            <article
              key={sec.id}
              className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-amber-300">{sec.title}</h3>
                <span className="text-xs text-slate-400 shrink-0">{sec.pageRef}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{sec.summary}</p>
              <div className="space-y-2.5 pt-1">
                {sec.keyPoints.map((kp, i) => (
                  <div key={i} className="p-3 rounded bg-slate-950/75 border border-slate-800/80 space-y-1">
                    <div className="text-xs font-semibold text-white">{kp.heading}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{kp.detail}</p>
                    {kp.example && (
                      <p className="text-xs text-emerald-300/90 leading-relaxed">
                        <span className="font-medium">Ví dụ: </span>
                        {kp.example}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Vietnamese Word Structure Lab (Page 20) */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Thực hành nhanh (Trang 20): Phân loại Từ đơn · Từ ghép · Từ láy
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Chọn loại từ phù hợp cho các từ ngữ trích từ văn bản Bài học đường đời đầu tiên.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono-nums text-amber-300 font-semibold">
                Đúng {correctCount}/{WORD_PRACTICE_ITEMS.length} từ · +{correctCount}/{WORD_PRACTICE_ITEMS.length} điểm
              </span>
              <button
                type="button"
                onClick={onResetAnswers}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Làm lại</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {WORD_PRACTICE_ITEMS.map((item) => {
              const userChoice = answers[item.word];
              const isCorrect = userChoice === item.type;

              return (
                <div
                  key={item.word}
                  className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-base font-bold text-amber-300">{item.word}</div>
                    <div className="flex items-center gap-1.5 mt-2.5">
                      {(
                        [
                          ['don', 'Từ đơn'],
                          ['ghep', 'Từ ghép'],
                          ['lay', 'Từ láy'],
                        ] as const
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => onAnswerWord(item.word, val)}
                          className={`flex-1 py-1.5 px-1.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                            userChoice === val
                              ? val === item.type
                                ? 'bg-emerald-500 text-slate-950 font-semibold'
                                : 'bg-rose-500 text-white font-semibold'
                              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {userChoice && (
                    <div
                      className={`text-[11px] leading-relaxed flex items-start gap-1.5 ${
                        isCorrect ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <HelpCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span>{item.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
