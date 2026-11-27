import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Footprints,
  HeartHandshake,
  MessageCircleWarning,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';

interface FoxTamingGameProps {
  foxTamed: boolean;
  onFoxStep: (step: number, startled?: boolean) => void;
  onCompleteFoxTame: () => void;
  onBackPart: () => void;
  onAdvancePart: () => void;
}

const TOTAL_STEPS = 4;

export const FoxTamingGame: React.FC<FoxTamingGameProps> = ({
  foxTamed,
  onFoxStep,
  onCompleteFoxTame,
  onBackPart,
  onAdvancePart,
}) => {
  const [step, setStep] = useState(foxTamed ? TOTAL_STEPS : 0);
  const [foxMood, setFoxMood] = useState<'alert' | 'calm'>(foxTamed ? 'calm' : 'alert');
  const [feedback, setFeedback] = useState<string>(
    foxTamed
      ? 'Con cáo đã được cảm hoá hoàn toàn và ngồi cạnh Hoàng tử bé bên đồng lúa mì.'
      : 'Con cáo đang đứng từ xa cảnh giác. Hãy giữ bình tĩnh và kiên nhẫn từng ngày một.'
  );
  const [tone, setTone] = useState<'neutral' | 'good' | 'warn'>(foxTamed ? 'good' : 'neutral');

  // Sync initial 3D fox position on mount
  useEffect(() => {
    onFoxStep(step, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Gentle breathing rhythm between alert and calm while taming is in progress
  useEffect(() => {
    if (step >= TOTAL_STEPS) return;
    const id = window.setInterval(() => {
      setFoxMood((prev) => (prev === 'alert' ? 'calm' : 'alert'));
    }, 2600);
    return () => clearInterval(id);
  }, [step]);

  const handleSitQuietly = () => {
    setFoxMood('calm');
    setTone('good');
    setFeedback(
      'Cậu ngồi lặng yên trên cỏ, mỉm cười hiền hòa. Con cáo thôi dè chừng và nhìn về phía cậu.'
    );
    soundEngine.playChime('reflective');
  };

  const handleStepCloser = () => {
    if (step >= TOTAL_STEPS) return;
    if (foxMood === 'calm') {
      const next = Math.min(TOTAL_STEPS, step + 1);
      setStep(next);
      onFoxStep(next, false);
      if (next === TOTAL_STEPS) {
        setFoxMood('calm');
        setTone('good');
        setFeedback(
          'Cảm hoá thành công! Giờ đây cả hai đã trở thành duy nhất trên đời của nhau. Tiếng bước chân cậu như là tiếng nhạc!'
        );
        onCompleteFoxTame();
        soundEngine.playChime('constructive');
      } else {
        setFoxMood('alert');
        setTone('good');
        setFeedback(
          `Ngày ${next}/${TOTAL_STEPS}: Cậu xích lại gần thêm một chút. Con cáo quen dần với sự hiện diện của cậu.`
        );
        soundEngine.playChime('discover');
      }
    } else {
      const prev = Math.max(0, step - 1);
      setStep(prev);
      onFoxStep(prev, true);
      setTone('warn');
      setFeedback(
        'Vội bước tới khi Con cáo đang cảnh giác! Nó giật mình lùi lại. Hãy "Ngồi lặng yên" chờ cáo bình tâm trước nhé.'
      );
      soundEngine.playChime('cautionary');
    }
  };

  const handleTalkTooMuch = () => {
    if (step >= TOTAL_STEPS) return;
    const prev = Math.max(0, step - 1);
    setStep(prev);
    setFoxMood('alert');
    onFoxStep(prev, true);
    setTone('warn');
    setFeedback(
      'Con cáo giật mình thụt lùi! Nhớ lời cáo dặn: "Lời nói là nguồn gốc của mọi sự hiểu lầm."'
    );
    soundEngine.playChime('cautionary');
  };

  const handleRestart = () => {
    setStep(0);
    setFoxMood('alert');
    setTone('neutral');
    setFeedback('Bắt đầu lại: Con cáo đứng phía xa đồng lúa mì. Hãy kiên nhẫn tiếp cận từng bước.');
    onFoxStep(0, false);
    soundEngine.playChime('transition');
  };

  const isCompleted = step >= TOTAL_STEPS || foxTamed;

  return (
    <section
      aria-label="Phần 4: Mini-game Cảm hoá Con cáo"
      className="absolute bottom-3 left-4 right-4 z-20 bg-slate-950/92 border border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[45%]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <HeartHandshake className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
          <h2 className="font-display text-sm sm:text-base font-bold text-white truncate">
            Phần 4: Mini-game Cảm Hoá Con Cáo
          </h2>
          <span className="text-xs font-mono-nums font-semibold text-emerald-300 whitespace-nowrap shrink-0">
            Tiến độ: {step}/{TOTAL_STEPS} bước ({isCompleted ? '+6/6đ' : '0/6đ'})
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackPart}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Xem lại Phần 3</span>
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Thử lại</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-y-auto custom-scroll">
        {/* Left: Fox Status & Progress */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Trạng thái Con cáo trên đồng 3D:</span>
              <span
                className={`font-semibold ${
                  isCompleted
                    ? 'text-emerald-300'
                    : foxMood === 'calm'
                    ? 'text-emerald-300'
                    : 'text-amber-300'
                }`}
              >
                {isCompleted
                  ? 'Đã cảm hoá · Thân thiết'
                  : foxMood === 'calm'
                  ? 'Đang thư giãn · Có thể xích lại gần'
                  : 'Đang cảnh giác · Cần kiên nhẫn'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((d) => (
                <div
                  key={d}
                  className={`h-2 rounded-full transition-colors ${
                    step >= d ? 'bg-amber-400' : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>

            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                tone === 'good'
                  ? 'text-emerald-200'
                  : tone === 'warn'
                  ? 'text-rose-200'
                  : 'text-slate-200'
              }`}
            >
              {feedback}
            </p>
          </div>
        </div>

        {/* Right: Actions OR Unlock Part 5 */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-2.5">
          {!isCompleted ? (
            <>
              <div className="text-xs text-slate-300">
                Hoàn thành 4 bước kiên nhẫn để cảm hoá Con cáo trước khi bước sang Phần 5:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={handleSitQuietly}
                  className="p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-sky-500/40 text-left space-y-1 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Ngồi lặng yên</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Giúp cáo hết cảnh giác trước khi bước lại gần.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={handleStepCloser}
                  className="p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-amber-500/50 text-left space-y-1 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                    <Footprints className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Xích lại gần</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Tiến thêm 1 bước khi cáo đang thư giãn.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={handleTalkTooMuch}
                  className="p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-left space-y-1 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                    <MessageCircleWarning className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Hỏi dồn dập</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Nói liên tục để mau chóng làm quen ngay.
                  </p>
                </button>
              </div>

              <div className="text-[11px] text-slate-400 italic">
                “Cần phải rất kiên nhẫn. Thoạt tiên, bạn ngồi xa mình một chút, như thế, trên cỏ. Mình sẽ liếc nhìn bạn, còn bạn chẳng nói năng gì cả.” (Trang 23 SGK)
              </div>
            </>
          ) : (
            <div className="p-4 rounded-lg bg-slate-900/90 border border-emerald-500/40 flex flex-col justify-between gap-3 h-full">
              <div className="space-y-1.5">
                <div className="text-sm font-semibold text-emerald-300">
                  Chúc mừng! Em đã hoàn thành Phần 4 — Cảm hoá Con cáo (+6/6 điểm)
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Con cáo đã tin tưởng và ngồi ngay cạnh Hoàng tử bé giữa cánh đồng lúa mì vàng óng. Hãy sẵn sàng cho cuộc chia tay đầy ý nghĩa ở Phần 5.
                </p>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onAdvancePart}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-emerald-400 hover:bg-emerald-300 text-xs font-semibold text-slate-950 transition-colors cursor-pointer"
                >
                  <span>Sang Phần 5: Giờ chia tay, Sân trường & Mái hiên mưa</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
