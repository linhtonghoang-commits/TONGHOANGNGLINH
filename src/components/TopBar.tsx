import React from 'react';
import { RotateCcw } from 'lucide-react';

export type AppTab = 'world' | 'guide' | 'relationships' | 'knowledge' | 'reflection' | 'teacher';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onReset: () => void;
}

const NAV_ITEMS: { id: AppTab; label: string }[] = [
  { id: 'world', label: 'Không gian 3D' },
  { id: 'guide', label: 'Hướng dẫn chơi' },
  { id: 'relationships', label: 'Sơ đồ Quan hệ' },
  { id: 'knowledge', label: 'Tri thức SGK' },
  { id: 'reflection', label: 'Phản biện & Vận dụng' },
  { id: 'teacher', label: 'Hướng dẫn Giáo viên' },
];

export const TopBar: React.FC<TopBarProps> = ({ activeTab, onSelectTab, onReset }) => {
  return (
    <header className="flex items-center justify-between gap-8 px-5 h-13 bg-slate-950/95 border-b border-slate-800 shrink-0 z-30">
      {/* Zone 1: Single-line Brand Wordmark */}
      <span className="font-display text-lg font-bold tracking-tight text-amber-400 whitespace-nowrap shrink-0">
        Tôi và Các Bạn · Ngữ văn 6
      </span>

      {/* Zone 2: 6 clean single-line navigation links */}
      <nav className="flex items-center gap-5 overflow-x-auto custom-scroll" aria-label="Điều hướng bài học">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400 ${
                isActive
                  ? 'text-amber-300 border-amber-400'
                  : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: 1 Primary Action */}
      <div className="shrink-0">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Trải nghiệm lại</span>
        </button>
      </div>
    </header>
  );
};
