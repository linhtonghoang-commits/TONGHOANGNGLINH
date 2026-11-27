import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  CloudRain,
  Compass,
  RotateCcw,
  Sun,
  Sunset,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ChoiceOption, Situation, WeatherPreset } from '../types/lesson';
import { getChoicePoints } from '../utils/scoring';

interface SituationPanelProps {
  situation: Situation;
  selectedChoice: ChoiceOption | null;
  partNumber: 1 | 2 | 3 | 4 | 5;
  partTitle: string;
  journeyStepIndex: number;
  journeyTotalSteps: number;
  stepInPart: number;
  totalInPart: number;
  showStoryDock: boolean;
  canGoBack: boolean;
  nextStepLabel: string;
  totalScore: number;
  totalMax: number;
  hudCollapsed: boolean;
  showLabels: boolean;
  soundEnabled: boolean;
  weatherMode: WeatherPreset;
  onToggleHud: () => void;
  onToggleLabels: () => void;
  onToggleSound: () => void;
  onCycleWeather: () => void;
  onPickChoice: (choice: ChoiceOption) => void;
  onRetrySituation: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
}

const WEATHER_LABELS: Record<WeatherPreset, string> = {
  auto: 'Thời tiết: Tự động',
  sunbeams: 'Nắng ban mai',
  golden_dusk: 'Nắng chiều vàng',
  rain: 'Mưa & Sương',
};

export const SituationPanel: React.FC<SituationPanelProps> = ({
  situation,
  selectedChoice,
  partNumber,
  partTitle,
  journeyStepIndex,
  journeyTotalSteps,
  stepInPart,
  totalInPart,
  showStoryDock,
  canGoBack,
  nextStepLabel,
  totalScore,
  totalMax,
  hudCollapsed,
  showLabels,
  soundEnabled,
  weatherMode,
  onToggleHud,
  onToggleLabels,
  onToggleSound,
  onCycleWeather,
  onPickChoice,
  onRetrySituation,
  onPrevStep,
  onNextStep,
}) => {
  const choicePoints = selectedChoice ? getChoicePoints(situation, selectedChoice) : 0;

  const renderWeatherIcon = () => {
    if (weatherMode === 'rain') return <CloudRain className="w-3.5 h-3.5 text-sky-300 shrink-0" aria-hidden="true" />;
    if (weatherMode === 'golden_dusk') return <Sunset className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />;
    return <Sun className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />;
  };

  return (
    <>
      {/* Top-Left Single Current-Part Badge (No overlapping game list) */}
      <div className="absolute top-3 left-4 z-20 px-3 py-1.5 rounded-md bg-slate-950/90 border border-slate-800 text-xs text-slate-200 flex items-center gap-2">
        <span className="font-semibold text-amber-400 whitespace-nowrap">
          Phần {partNumber}/5
        </span>
        <span aria-hidden="true" className="text-slate-600">·</span>
        <span className="font-medium text-slate-100 whitespace-nowrap">{partTitle}</span>
      </div>

      {/* Top-Right Compact Context Strip (Progress, Weather, Labels, Sound, TV Projection) */}
      <div className="absolute top-3 right-4 z-20 flex items-center gap-2">
        <div className="px-3 py-1.5 rounded-md bg-slate-950/90 border border-slate-800 text-xs text-slate-200 flex items-center gap-2">
          <span className="font-mono-nums font-semibold text-amber-400">
            Chặng {journeyStepIndex + 1}/{journeyTotalSteps}
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="font-mono-nums font-semibold text-emerald-300">
            {totalScore}/{totalMax} điểm
          </span>
        </div>

        <button
          type="button"
          onClick={onCycleWeather}
          title="Chuyển hiệu ứng thời tiết & ánh sáng 3D"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-950/90 border border-slate-800 hover:border-amber-500/50 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {renderWeatherIcon()}
          <span>{WEATHER_LABELS[weatherMode]}</span>
        </button>

        <button
          type="button"
          onClick={onToggleLabels}
          className="px-3 py-1.5 rounded-md bg-slate-950/90 border border-slate-800 hover:border-slate-600 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showLabels ? 'Ẩn nhãn 3D' : 'Hiện nhãn 3D'}
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          className="p-1.5 rounded-md bg-slate-950/90 border border-slate-800 hover:border-slate-600 text-slate-200 transition-colors cursor-pointer"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
        </button>

        <button
          type="button"
          onClick={onToggleHud}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-950/90 border border-amber-500/40 hover:bg-slate-900 text-xs font-medium text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {hudCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mở bảng hoạt động (H)</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chiếu toàn cảnh 3D (H)</span>
            </>
          )}
        </button>
      </div>

      {/* Collapsible Interactive Situation & Choice Dock (Strictly 1 situation at a time) */}
      {!hudCollapsed && showStoryDock && (
        <section
          aria-label="Bảng nhập vai tình huống"
          className="absolute bottom-3 left-4 right-4 z-20 bg-slate-950/92 border border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[46%]"
        >
          {/* Compact Sequential Header */}
          <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-semibold text-amber-400 whitespace-nowrap shrink-0">
                {situation.pageRef}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <h1 className="font-display text-sm sm:text-base font-bold text-white truncate">
                {situation.title}
              </h1>
              <span aria-hidden="true" className="hidden md:inline text-slate-600">·</span>
              <span className="hidden md:inline text-xs text-slate-400 truncate">
                {situation.textSource}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {canGoBack && (
                <button
                  type="button"
                  onClick={onPrevStep}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bước trước</span>
                </button>
              )}
              <span className="text-xs font-mono-nums text-slate-300 px-2 py-1 rounded bg-slate-800/80 whitespace-nowrap">
                Tình huống {stepInPart}/{totalInPart} (Phần {partNumber})
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-y-auto custom-scroll">
            {/* Left Column: Context & Textbook Dialogues */}
            <div className="lg:col-span-5 space-y-2.5 pr-1">
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {situation.contextPrompt}
              </p>

              <div className="space-y-2">
                {situation.dialogues.map((d, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-lg border text-xs leading-relaxed ${
                      d.role === 'narrator'
                        ? 'bg-slate-900/85 border-slate-800 text-slate-300'
                        : 'bg-slate-900 border-amber-500/30 text-amber-50'
                    }`}
                  >
                    <div className="font-semibold text-amber-300 mb-0.5 flex items-center gap-1.5">
                      <BookOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{d.speaker}</span>
                    </div>
                    <p className={d.role === 'character' ? 'italic' : ''}>“{d.text}”</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Decision Options OR Cause-Effect Outcome */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-3">
              {!selectedChoice ? (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-semibold text-amber-300">
                      {situation.rolePrompt}
                    </p>
                    {situation.isOpenEnded && (
                      <span className="text-[11px] font-medium text-emerald-300 whitespace-nowrap shrink-0">
                        Tình huống mở · Đa góc nhìn
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {situation.choices.map((choice, idx) => (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => onPickChoice(choice)}
                        className="group text-left p-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400/70 transition-colors cursor-pointer flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="text-xs sm:text-sm font-medium text-slate-100 group-hover:text-white leading-snug">
                            <span className="font-mono-nums text-amber-400 mr-2">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            {choice.label}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {choice.shortTag} · Năng lực: {choice.competencyFocus}
                          </div>
                        </div>
                        <ArrowRight
                          className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5 bg-slate-900/90 border border-slate-700/80 rounded-lg p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
                    <h2 className="font-display text-sm sm:text-base font-bold text-amber-300">
                      {selectedChoice.outcomeTitle}
                    </h2>
                    <div className="flex items-center gap-2.5 text-xs">
                      <span
                        className={`font-semibold ${
                          selectedChoice.tone === 'constructive'
                            ? 'text-emerald-400'
                            : selectedChoice.tone === 'cautionary'
                            ? 'text-rose-400'
                            : 'text-amber-300'
                        }`}
                      >
                        {selectedChoice.shortTag}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-mono-nums font-semibold text-emerald-300">
                        +{choicePoints}/8 điểm
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {selectedChoice.outcomeNarrative}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                    <div className="p-2.5 rounded bg-slate-950/80 border border-slate-800">
                      <div className="font-semibold text-amber-300 mb-1">Nguyên nhân</div>
                      <p className="text-slate-300 leading-relaxed">
                        {selectedChoice.causeEffectAnalysis.cause}
                      </p>
                    </div>
                    <div className="p-2.5 rounded bg-slate-950/80 border border-slate-800">
                      <div className="font-semibold text-emerald-300 mb-1">Hệ quả</div>
                      <p className="text-slate-300 leading-relaxed">
                        {selectedChoice.causeEffectAnalysis.effect}
                      </p>
                    </div>
                    <div className="p-2.5 rounded bg-slate-950/80 border border-slate-800">
                      <div className="font-semibold text-sky-300 mb-1">Ý nghĩa văn học</div>
                      <p className="text-slate-300 leading-relaxed">
                        {selectedChoice.causeEffectAnalysis.literaryMeaning}
                      </p>
                    </div>
                  </div>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-300 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                      <span>
                        <strong className="text-slate-100">Gợi mở thảo luận:</strong>{' '}
                        {situation.criticalQuestion}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-auto">
                      <button
                        type="button"
                        onClick={onRetrySituation}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Thử phương án khác</span>
                      </button>
                      <button
                        type="button"
                        onClick={onNextStep}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{nextStepLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
