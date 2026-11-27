import React, { useState } from 'react';
import { ChoiceOption } from '../types/lesson';
import { SITUATIONS } from '../data/lessonData';

interface RelationshipDiagramProps {
  choicesMap: Record<number, ChoiceOption>;
}

interface GraphLink {
  id: string;
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  defaultLabel: string;
  situationIds: number[];
}

const NODES = [
  { id: 'demen', label: 'Dế Mèn', role: 'Ngôi kể thứ 1 · Cường tráng, xốc nổi', x: 180, y: 120, color: '#d97706' },
  { id: 'dechoat', label: 'Dế Choắt', role: 'Yếu đuối · Giàu lòng vị tha', x: 420, y: 95, color: '#a8a29e' },
  { id: 'chicoc', label: 'Chị Cốc', role: 'Nóng nảy · Mỏ như dùi sắt', x: 300, y: 235, color: '#475569' },
  { id: 'caocao', label: 'Chị Cào Cào & Gọng Vó', role: 'Hàng xóm bờ cỏ', x: 95, y: 245, color: '#4d7c0f' },

  { id: 'prince', label: 'Hoàng tử bé', role: 'Đi tìm bạn · Trái tim chân thành', x: 640, y: 115, color: '#16a34a' },
  { id: 'fox', label: 'Con cáo', role: 'Giữ bí mật "Cảm hoá"', x: 875, y: 115, color: '#ea580c' },
  { id: 'rose', label: 'Bông hồng', role: 'Duy nhất trên hành tinh', x: 755, y: 245, color: '#e11d48' },

  { id: 'beto', label: 'Chú chó Bê-tô', role: 'Ngôi kể thứ 1 · Quan sát tinh tế', x: 240, y: 405, color: '#ca8a04' },
  { id: 'laica', label: 'Lai-ca', role: 'Nghịch ngợm, hấp dẫn', x: 95, y: 495, color: '#f59e0b' },
  { id: 'bino', label: 'Bi-nô', role: 'Thông thái · Nghe mưa mái tôn', x: 395, y: 495, color: '#0284c7' },

  { id: 'to_poem', label: 'Nhân vật "tớ" (Bắt nạt)', role: 'Hồn nhiên, thẳng thắn, bảo vệ lẽ phải', x: 650, y: 420, color: '#0d9488' },
  { id: 'thonon', label: 'Bạn nhút nhát (Thỏ non)', role: 'Cần được yêu thương & chở che', x: 890, y: 420, color: '#cbd5e1' },
];

export const RelationshipDiagram: React.FC<RelationshipDiagramProps> = ({ choicesMap }) => {
  const [selectedLinkId, setSelectedLinkId] = useState<string>('l_men_choat');

  const getRelationState = (situationIds: number[], fallback: string) => {
    for (let i = situationIds.length - 1; i >= 0; i--) {
      const choice = choicesMap[situationIds[i]];
      if (choice) {
        return {
          label: choice.relationshipShift.statusLabel,
          tone: choice.tone,
          delta: choice.relationshipShift.delta,
          situationTitle: SITUATIONS.find((s) => s.id === situationIds[i])?.title ?? '',
        };
      }
    }
    return { label: fallback, tone: 'neutral' as const, delta: 0, situationTitle: 'Chưa quyết định' };
  };

  const links: GraphLink[] = [
    {
      id: 'l_men_caocao',
      from: 'demen',
      to: 'caocao',
      x1: 180,
      y1: 120,
      x2: 95,
      y2: 245,
      defaultLabel: 'E dè / Cà khịa',
      situationIds: [1],
    },
    {
      id: 'l_men_choat',
      from: 'demen',
      to: 'dechoat',
      x1: 180,
      y1: 120,
      x2: 420,
      y2: 95,
      defaultLabel: 'Khinh thường → Bài học ân hận',
      situationIds: [2, 3],
    },
    {
      id: 'l_choat_coc',
      from: 'dechoat',
      to: 'chicoc',
      x1: 420,
      y1: 95,
      x2: 300,
      y2: 235,
      defaultLabel: 'Tai họa oan uổng từ trò đùa',
      situationIds: [3],
    },
    {
      id: 'l_prince_fox',
      from: 'prince',
      to: 'fox',
      x1: 640,
      y1: 115,
      x2: 875,
      y2: 115,
      defaultLabel: 'Xa lạ → Cảm hoá duy nhất',
      situationIds: [4, 5],
    },
    {
      id: 'l_prince_rose',
      from: 'prince',
      to: 'rose',
      x1: 640,
      y1: 115,
      x2: 755,
      y2: 245,
      defaultLabel: 'Trách nhiệm mãi mãi',
      situationIds: [5],
    },
    {
      id: 'l_beto_laica',
      from: 'beto',
      to: 'laica',
      x1: 240,
      y1: 405,
      x2: 95,
      y2: 495,
      defaultLabel: 'Đồng điệu · Nghịch ngợm',
      situationIds: [7],
    },
    {
      id: 'l_beto_bino',
      from: 'beto',
      to: 'bino',
      x1: 240,
      y1: 405,
      x2: 395,
      y2: 495,
      defaultLabel: 'Khám phá nắng sau mưa',
      situationIds: [7],
    },
    {
      id: 'l_to_thonon',
      from: 'to_poem',
      to: 'thonon',
      x1: 650,
      y1: 420,
      x2: 890,
      y2: 420,
      defaultLabel: 'Đứng ra bảo vệ · Không bắt nạt',
      situationIds: [6],
    },
  ];

  const activeLink = links.find((l) => l.id === selectedLinkId) ?? links[1];
  const activeState = getRelationState(activeLink.situationIds, activeLink.defaultLabel);

  return (
    <div className="w-full h-full flex flex-col lg:flex-row gap-6 p-6 bg-slate-950 overflow-y-auto custom-scroll">
      {/* Left: Interactive SVG Relationship Constellation */}
      <div className="flex-1 bg-slate-900/90 border border-slate-800 rounded-lg p-4 flex flex-col">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-800">
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Sơ đồ Mối quan hệ Nhân vật · Bài 1
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Nhấp vào từng đường nối để xem sự chuyển biến tình cảm theo quyết định nhập vai của em.
            </p>
          </div>
          <div className="text-xs text-slate-300 flex items-center gap-4 shrink-0">
            <span className="text-emerald-400">Gắn kết / Tích cực</span>
            <span className="text-slate-600">/</span>
            <span className="text-rose-400">Rạn nứt / Hệ quả</span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center min-h-[380px]">
          <svg viewBox="0 0 1000 570" className="w-full h-full max-h-[520px]">
            {/* Group subtle containers */}
            <rect x="24" y="24" width="490" height="275" rx="12" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.18)" />
            <text x="42" y="48" fill="#fbbf24" fontSize="13" fontWeight="600">
              Văn bản 1: Bài học đường đời đầu tiên
            </text>

            <rect x="540" y="24" width="435" height="275" rx="12" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.18)" />
            <text x="558" y="48" fill="#fbbf24" fontSize="13" fontWeight="600">
              Văn bản 2: Nếu cậu muốn có một người bạn...
            </text>

            <rect x="24" y="324" width="490" height="225" rx="12" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.18)" />
            <text x="42" y="348" fill="#fbbf24" fontSize="13" fontWeight="600">
              Thực hành đọc: Những người bạn (Tôi là Bê-tô)
            </text>

            <rect x="540" y="324" width="435" height="225" rx="12" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.18)" />
            <text x="558" y="348" fill="#fbbf24" fontSize="13" fontWeight="600">
              Văn bản 3: Bắt nạt
            </text>

            {/* Relationship edges */}
            {links.map((link) => {
              const st = getRelationState(link.situationIds, link.defaultLabel);
              const isSelected = link.id === selectedLinkId;
              const strokeColor =
                st.tone === 'constructive'
                  ? '#34d399'
                  : st.tone === 'cautionary'
                  ? '#f87171'
                  : st.tone === 'reflective'
                  ? '#fbbf24'
                  : '#64748b';
              const midX = (link.x1 + link.x2) / 2;
              const midY = (link.y1 + link.y2) / 2;

              return (
                <g
                  key={link.id}
                  onClick={() => setSelectedLinkId(link.id)}
                  className="cursor-pointer"
                >
                  <line
                    x1={link.x1}
                    y1={link.y1}
                    x2={link.x2}
                    y2={link.y2}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 4.5 : 2.5}
                    strokeDasharray={st.tone === 'cautionary' ? '6 4' : undefined}
                  />
                  <rect
                    x={midX - 78}
                    y={midY - 12}
                    width="156"
                    height="24"
                    rx="4"
                    fill={isSelected ? '#f59e0b' : '#0f172a'}
                    stroke={strokeColor}
                    strokeWidth="1"
                  />
                  <text
                    x={midX}
                    y={midY + 4}
                    textAnchor="middle"
                    fill={isSelected ? '#0f172a' : '#e2e8f0'}
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    {st.label.length > 24 ? `${st.label.slice(0, 23)}…` : st.label}
                  </text>
                </g>
              );
            })}

            {/* Character Nodes */}
            {NODES.map((node) => (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <circle r="24" fill="#0f172a" stroke={node.color} strokeWidth="3" />
                <circle r="10" fill={node.color} />
                <text y="38" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontWeight="700">
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Right: Inspector Details */}
      <div className="w-full lg:w-[360px] bg-slate-900/90 border border-slate-800 rounded-lg p-5 flex flex-col gap-4 shrink-0">
        <div>
          <span className="text-xs font-medium text-amber-400">Phân tích trục quan hệ</span>
          <h3 className="font-display text-lg font-bold text-white mt-1">
            {NODES.find((n) => n.id === activeLink.from)?.label} ↔{' '}
            {NODES.find((n) => n.id === activeLink.to)?.label}
          </h3>
        </div>

        <div className="p-3.5 rounded-md bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-xs text-slate-400">Trạng thái hiện tại</div>
          <div className="text-sm font-semibold text-amber-300">{activeState.label}</div>
          <div className="text-xs text-slate-400">Gắn với: {activeState.situationTitle}</div>
        </div>

        <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
          <div className="p-3 rounded bg-slate-950/60 border border-slate-800/80">
            <div className="font-semibold text-slate-100 mb-1">
              {NODES.find((n) => n.id === activeLink.from)?.label}
            </div>
            <p>{NODES.find((n) => n.id === activeLink.from)?.role}</p>
          </div>
          <div className="p-3 rounded bg-slate-950/60 border border-slate-800/80">
            <div className="font-semibold text-slate-100 mb-1">
              {NODES.find((n) => n.id === activeLink.to)?.label}
            </div>
            <p>{NODES.find((n) => n.id === activeLink.to)?.role}</p>
          </div>
        </div>

        <div className="mt-auto pt-3 border-t border-slate-800 text-xs text-slate-400 leading-relaxed">
          Mẹo học tập: Khi quay lại Không gian 3D và thử một phương án ứng xử khác cho nhân vật, sơ đồ này sẽ tự động cập nhật chiều hướng mối quan hệ.
        </div>
      </div>
    </div>
  );
};
