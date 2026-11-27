import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Eye, Sparkles, X } from 'lucide-react';
import { LITERARY_HOTSPOTS } from '../data/lessonData';
import { LiteraryWorld3D, ProjectedLabel } from '../three/LiteraryWorld3D';
import { ChoiceOption, LiteraryHotspot, Situation, WeatherPreset } from '../types/lesson';

interface WorldViewportProps {
  situation: Situation;
  selectedChoice: ChoiceOption | null;
  worldMode: 'story' | 'tul_lay' | 'fox_tame';
  activeHotspot: LiteraryHotspot | null;
  onSelectHotspot: (h: LiteraryHotspot | null) => void;
  showLabels: boolean;
  weatherMode: WeatherPreset;
  worldRefOut: React.MutableRefObject<LiteraryWorld3D | null>;
  celebrationActive?: boolean;
  hideCelebrationBanner?: boolean;
  celebrationBurstKey?: number;
  totalScore?: number;
  totalMax?: number;
  rankLabel?: string;
  onReplayFireworks?: () => void;
  onBackToJourney?: () => void;
  onGoToReflection?: () => void;
}

export const WorldViewport: React.FC<WorldViewportProps> = ({
  situation,
  selectedChoice,
  worldMode,
  activeHotspot,
  onSelectHotspot,
  showLabels,
  weatherMode,
  worldRefOut,
  celebrationActive = false,
  hideCelebrationBanner = false,
  celebrationBurstKey = 0,
  totalScore = 0,
  totalMax = 100,
  rankLabel = '',
  onReplayFireworks,
  onBackToJourney,
  onGoToReflection,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const onHotspotRef = useRef(onSelectHotspot);
  onHotspotRef.current = onSelectHotspot;

  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [contextLost, setContextLost] = useState(false);

  // Mount WebGL scene once
  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const world = new LiteraryWorld3D(el, LITERARY_HOTSPOTS, {
      onHotspotSelect: (h) => onHotspotRef.current(h),
      onLabelsUpdate: (nextLabels) => setLabels(nextLabels),
      onContextLostChange: (lost) => setContextLost(lost),
    });
    worldRefOut.current = world;

    return () => {
      world.dispose();
      worldRefOut.current = null;
    };
  }, [worldRefOut]);

  // Sync zone & camera when situation or active 3D mode changes
  useEffect(() => {
    const world = worldRefOut.current;
    if (!world || celebrationActive) return;
    if (worldMode === 'tul_lay') {
      world.setZone('meadow', [-2.2, 1.85, 3.8], [-1.15, 0.65, 0.25], false);
      world.triggerChoiceAnimation('default');
    } else if (worldMode === 'fox_tame') {
      world.setZone('wheatfield', [0.5, 2.2, 5.8], [0.0, 0.9, 0.0], false);
    } else {
      world.triggerTuLayAction(null);
      world.setZone(
        situation.worldZone,
        situation.cameraPreset.position,
        situation.cameraPreset.target,
        false
      );
      world.triggerChoiceAnimation(selectedChoice?.sceneAnimation ?? 'default');
    }
  }, [
    celebrationActive,
    worldMode,
    situation.id,
    situation.worldZone,
    situation.cameraPreset,
    worldRefOut,
  ]);

  // Trigger choice animation when student picks an option
  useEffect(() => {
    const world = worldRefOut.current;
    if (!world || celebrationActive) return;
    world.triggerChoiceAnimation(selectedChoice?.sceneAnimation ?? 'default');
  }, [selectedChoice, celebrationActive, worldRefOut]);

  // Sync weather preset
  useEffect(() => {
    worldRefOut.current?.setWeatherMode(weatherMode);
  }, [weatherMode, worldRefOut]);

  // Trigger 3D Celebration Fireworks when full lesson journey is completed
  useEffect(() => {
    const world = worldRefOut.current;
    if (!world) return;
    if (celebrationActive) {
      world.setCameraPreset([1.1, 2.55, 7.0], [0.4, 1.65, -0.8]);
      world.triggerFireworks(10);
    } else {
      world.stopFireworks();
    }
  }, [celebrationActive, celebrationBurstKey, worldRefOut]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-950 select-none">
      {/* Isolated WebGL canvas mount */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Fallback notice if WebGL context is lost */}
      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/95 z-40 p-6 text-center">
          <div className="max-w-md space-y-2">
            <p className="font-display text-xl text-amber-300">Đang khôi phục khung cảnh 3D</p>
            <p className="text-sm text-slate-300">
              Trình duyệt tạm gián đoạn kết nối đồ họa WebGL. Vui lòng đợi giây lát hoặc nhấn Trải nghiệm lại.
            </p>
          </div>
        </div>
      )}

      {/* Projected 3D Labels (Character Names & Clickable Hotspots) */}
      {showLabels &&
        labels.map((lbl) => {
          if (!lbl.visible) return null;
          if (lbl.kind === 'hotspot') {
            const matched = LITERARY_HOTSPOTS.find((h) => h.id === lbl.id);
            if (!matched) return null;
            const isSelected = activeHotspot?.id === matched.id;
            return (
              <button
                key={lbl.id}
                type="button"
                onClick={() => onSelectHotspot(matched)}
                style={{
                  transform: `translate3d(${lbl.x}px, ${lbl.y}px, 0) translate(-50%, -100%)`,
                }}
                className={`absolute top-0 left-0 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-slate-900/90 text-amber-200 border-amber-500/45 hover:bg-amber-400 hover:text-slate-950'
                }`}
              >
                <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{lbl.title}</span>
              </button>
            );
          }

          return (
            <div
              key={lbl.id}
              style={{
                transform: `translate3d(${lbl.x}px, ${lbl.y}px, 0) translate(-50%, -100%)`,
              }}
              className="absolute top-0 left-0 z-10 pointer-events-none px-2 py-0.5 text-[11px] font-medium text-slate-100 bg-slate-950/80 border border-slate-700/80 rounded whitespace-nowrap"
            >
              {lbl.title}
            </div>
          );
        })}

      {/* Literary Hotspot Inspector Drawer (Top-Left floating card, compact & dismissible) */}
      {activeHotspot && (
        <aside
          aria-label="Chi tiết nghệ thuật văn học"
          className="absolute top-14 left-4 z-20 w-[min(390px,90vw)] max-h-[60%] overflow-y-auto custom-scroll bg-slate-950/95 border border-amber-500/40 rounded-lg p-4 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <div className="text-xs text-amber-400 font-medium flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeHotspot.category}</span>
              </div>
              <h3 className="font-display text-base font-bold text-white mt-0.5">
                {activeHotspot.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectHotspot(null)}
              aria-label="Đóng thẻ chi tiết"
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <blockquote className="text-xs italic text-amber-100/95 bg-slate-900/90 border border-slate-800 rounded p-2.5 leading-relaxed mb-3">
            {activeHotspot.quote}
          </blockquote>

          <p className="text-xs text-slate-200 leading-relaxed mb-2.5">{activeHotspot.analysis}</p>

          <div className="pt-2 border-t border-slate-800 text-xs text-emerald-300 leading-relaxed">
            <span className="font-semibold text-emerald-200">Điểm sáng ngôn từ: </span>
            {activeHotspot.languageNote}
          </div>
        </aside>
      )}

      {/* 3D Celebration Achievement Overlay (Rendered inside WorldViewport on Journey Completion) */}
      {celebrationActive && !hideCelebrationBanner && (
        <section
          aria-label="Chúc mừng hoàn thành hành trình bài học"
          className="absolute bottom-4 left-4 right-4 z-20 bg-slate-950/92 border border-amber-400/55 rounded-xl p-4 sm:p-5 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-amber-400/15 border border-amber-400/40 shrink-0">
                <Award className="w-6 h-6 text-amber-300" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold text-amber-300">
                  Hoàn thành toàn bộ 5 phần hành trình 3D · Bài 1: Tôi và Các Bạn
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                  Chúc mừng em đã về đích!
                </h2>
                <p className="text-xs sm:text-sm text-slate-200">
                  Điểm hiện tại:{' '}
                  <strong className="font-mono-nums text-emerald-300">
                    {totalScore}/{totalMax} điểm
                  </strong>{' '}
                  · {rankLabel}. Hãy tiếp tục sang phần Phản biện & Viết đoạn văn để hoàn tất trọn vẹn điểm số.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {onBackToJourney && (
                <button
                  type="button"
                  onClick={onBackToJourney}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Xem lại chặng cuối</span>
                </button>
              )}
              {onReplayFireworks && (
                <button
                  type="button"
                  onClick={onReplayFireworks}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-slate-900 hover:bg-slate-800 border border-amber-400/50 text-xs font-semibold text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bắn lại pháo hoa</span>
                </button>
              )}
              {onGoToReflection && (
                <button
                  type="button"
                  onClick={onGoToReflection}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-emerald-400 hover:bg-emerald-300 text-xs font-semibold text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Sang Bảng điểm & Vận dụng</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
