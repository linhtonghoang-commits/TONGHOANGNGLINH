import React, { useState } from 'react';
import { Award, CheckSquare, Download, PenLine, Square } from 'lucide-react';
import { CRITICAL_PROMPTS, SITUATIONS } from '../data/lessonData';
import { ChoiceOption } from '../types/lesson';
import { getChoicePoints, ScoreBreakdown } from '../utils/scoring';

interface ReflectionAndTaskProps {
  choicesMap: Record<number, ChoiceOption>;
  score: ScoreBreakdown;
  criticalNote: string;
  essayText: string;
  checkedIds: string[];
  onChangeCriticalNote: (val: string) => void;
  onChangeEssayText: (val: string) => void;
  onToggleCheck: (id: string) => void;
}

const WRITING_CHECKLIST = [
  { id: 'c1', text: 'Dùng nhất quán người kể chuyện ngôi thứ nhất (xưng "tôi" hoặc "em").' },
  { id: 'c2', text: 'Giới thiệu được trải nghiệm đáng nhớ về tình bạn (không gian, thời gian, nhân vật).' },
  { id: 'c3', text: 'Tập trung kể diễn biến sự việc đã xảy ra (khoảng 5 – 7 câu).' },
  { id: 'c4', text: 'Thể hiện rõ cảm xúc, suy nghĩ và bài học rút ra của bản thân.' },
  { id: 'c5', text: 'Có sử dụng ít nhất 1 – 2 từ láy hoặc phép so sánh giàu hình ảnh.' },
];

export const ReflectionAndTask: React.FC<ReflectionAndTaskProps> = ({
  choicesMap,
  score,
  criticalNote,
  essayText,
  checkedIds,
  onChangeCriticalNote,
  onChangeEssayText,
  onToggleCheck,
}) => {
  const [selectedPromptId, setSelectedPromptId] = useState(CRITICAL_PROMPTS[0].id);

  const chosenList = SITUATIONS.map((s) => ({
    situation: s,
    choice: choicesMap[s.id] ?? null,
  }));

  const sentenceCount = essayText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean).length;

  const handleDownloadWork = () => {
    const lines = [
      'BÀI THU HOẠCH HỌC TẬP · NGỮ VĂN 6 · BÀI 1: TÔI VÀ CÁC BẠN',
      '================================================================',
      `TỔNG ĐIỂM HOẠT ĐỘNG: ${score.totalEarned}/${score.totalMax} điểm (${score.rankLabel})`,
      `- Nhập vai 7 tình huống 3D: ${score.situationsEarned}/${score.situationsMax} điểm`,
      `- Mini-game 3D (Ghép Từ láy & Cảm hoá Cáo): ${score.minigamesEarned}/${score.minigamesMax} điểm`,
      `- Khám phá chi tiết nghệ thuật 3D: ${score.hotspotsEarned}/${score.hotspotsMax} điểm`,
      `- Thực hành Từ đơn & Từ phức: ${score.wordPracticeEarned}/${score.wordPracticeMax} điểm`,
      `- Phản biện & Viết đoạn văn: ${score.reflectionEarned}/${score.reflectionMax} điểm`,
      '',
      '1. TỔNG KẾT CÁC QUYẾT ĐỊNH NHẬP VAI (7 TÌNH HUỐNG):',
      ...chosenList.map((item, idx) => {
        if (!item.choice) return `- Tình huống ${idx + 1}: Chưa lựa chọn (0/8 điểm)`;
        const pts = getChoicePoints(item.situation, item.choice);
        return `- Tình huống ${idx + 1}: ${item.choice.label} (${item.choice.shortTag}) — ${pts}/8 điểm`;
      }),
      '',
      '2. SUY NGẪM PHẢN BIỆN:',
      criticalNote.trim() || '(Học sinh chưa ghi chép)',
      '',
      '3. ĐOẠN VĂN KỂ LẠI MỘT TRẢI NGHIỆM CỦA EM (NGÔI THỨ NHẤT):',
      essayText.trim() || '(Học sinh chưa soạn đoạn văn)',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Bai_thu_hoach_Ngu_van_6_Bai_1.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const activePrompt = CRITICAL_PROMPTS.find((p) => p.id === selectedPromptId) ?? CRITICAL_PROMPTS[0];

  const scoreItems = [
    {
      title: '1. Nhập vai 7 tình huống',
      earned: score.situationsEarned,
      max: score.situationsMax,
      hint: 'Phương án thấu cảm/lập luận đạt 8đ; phân tích nguyên tác 5–6đ',
    },
    {
      title: '2. Mini-game 3D',
      earned: score.minigamesEarned,
      max: score.minigamesMax,
      hint: 'Ghép 5 Từ láy 3D (+10đ) & Cảm hoá Con cáo (+6đ)',
    },
    {
      title: '3. Chi tiết nghệ thuật',
      earned: score.hotspotsEarned,
      max: score.hotspotsMax,
      hint: 'Mở xem 6 điểm chạm chi tiết nghệ thuật trong không gian 3D (+2đ/điểm)',
    },
    {
      title: '4. Từ đơn & Từ phức',
      earned: score.wordPracticeEarned,
      max: score.wordPracticeMax,
      hint: 'Phân loại đúng 8 từ vựng ở mục Tri thức SGK (+1đ/từ)',
    },
    {
      title: '5. Phản biện & Viết',
      earned: score.reflectionEarned,
      max: score.reflectionMax,
      hint: 'Ghi chú quan điểm (+3đ) và viết đoạn văn đủ tiêu chí (+5đ)',
    },
  ];

  return (
    <div className="w-full h-full overflow-y-auto custom-scroll bg-slate-950 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <div className="text-xs font-medium text-amber-400">
              Tổng kết hành trình · Phản biện & Vận dụng cuối bài
            </div>
            <h2 className="font-display text-2xl font-bold text-white mt-1">
              Bảng điểm hoạt động & Kể lại trải nghiệm của em
            </h2>
          </div>
          <button
            type="button"
            onClick={handleDownloadWork}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-slate-950 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Tải xuống bài làm (.txt)</span>
          </button>
        </div>

        {/* Section 0: Transparent Activity Scoreboard */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-amber-400 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Tổng điểm các hoạt động học tập
                </h3>
                <p className="text-xs text-slate-400">{score.rankLabel}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono-nums text-2xl font-bold text-emerald-300">
                {score.totalEarned}
                <span className="text-sm font-normal text-slate-400">/{score.totalMax} điểm</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {scoreItems.map((item) => {
              const pct = Math.round((item.earned / item.max) * 100);
              return (
                <div
                  key={item.title}
                  className="p-3.5 rounded-md bg-slate-950 border border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-100">{item.title}</span>
                    <span className="font-mono-nums font-bold text-amber-300 shrink-0">
                      {item.earned}/{item.max}đ
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{item.hint}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 1: Journey Decisions Overview */}
        <section className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-3">
          <h3 className="font-display text-lg font-bold text-white">
            Hồ sơ quyết định nhập vai của em ({Object.keys(choicesMap).length}/{SITUATIONS.length} tình huống)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {chosenList.map(({ situation, choice }) => {
              const pts = choice ? getChoicePoints(situation, choice) : 0;
              return (
                <div
                  key={situation.id}
                  className="p-3 rounded-md bg-slate-950 border border-slate-800 text-xs space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-amber-300">{situation.title}</div>
                    <span className="font-mono-nums text-[11px] font-semibold text-emerald-300 shrink-0">
                      {pts}/8đ
                    </span>
                  </div>
                  {choice ? (
                    <>
                      <div className="text-slate-100 font-medium">{choice.shortTag}</div>
                      <div className="text-slate-400">
                        Quan hệ: {choice.relationshipShift.statusLabel}
                      </div>
                    </>
                  ) : (
                    <div className="text-slate-500 italic">Chưa đưa ra quyết định trong Không gian 3D.</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Critical Thinking & Open Debate */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-white">
                Câu hỏi phản biện (Thảo luận mở)
              </h3>
              <span className="font-mono-nums text-xs text-emerald-300">
                {criticalNote.trim().length >= 15 ? '+3/3đ' : '0/3đ'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CRITICAL_PROMPTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPromptId(p.id)}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                    p.id === selectedPromptId
                      ? 'bg-amber-400 text-slate-950 font-semibold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  Câu hỏi {idx + 1}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
              <div className="text-xs text-amber-400 font-medium">{activePrompt.textRef}</div>
              <div className="text-sm font-semibold text-white leading-relaxed">
                {activePrompt.question}
              </div>
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <div className="text-xs font-medium text-slate-400">
                  Các hướng lập luận gợi mở (không áp đặt một đáp án):
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                  {activePrompt.perspectives.map((pt, i) => (
                    <li key={i} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="critical-note" className="block text-xs font-medium text-slate-300">
                Ghi chú quan điểm riêng của em (từ 15 ký tự để ghi nhận điểm phản biện):
              </label>
              <textarea
                id="critical-note"
                rows={3}
                value={criticalNote}
                onChange={(e) => onChangeCriticalNote(e.target.value)}
                placeholder="Em đồng tình hay có góc nhìn khác về các câu hỏi trên? Hãy viết ngắn gọn suy nghĩ của mình..."
                className="w-full rounded-md bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none p-3 text-xs text-slate-100 placeholder:text-slate-500"
              />
            </div>
          </div>

          {/* Section 3: Final Writing Application Task (Pages 19, 29–32) */}
          <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <PenLine className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span>Nhiệm vụ vận dụng cuối hành trình</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Viết đoạn văn ngắn (khoảng 5 – 7 câu) kể lại một trải nghiệm đáng nhớ của em với bạn bè (hoặc nhập vai một nhân vật trong Bài 1 để kể lại sự việc).
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono-nums text-xs text-amber-300">{sentenceCount} câu</div>
                <div className="font-mono-nums text-[11px] text-emerald-300">
                  {sentenceCount >= 4 && checkedIds.length >= 3
                    ? '+5/5đ'
                    : essayText.trim().length >= 25
                    ? '+2/5đ'
                    : '0/5đ'}
                </div>
              </div>
            </div>

            <textarea
              rows={7}
              value={essayText}
              onChange={(e) => onChangeEssayText(e.target.value)}
              placeholder="Gợi ý mở đầu: Câu chuyện xảy ra đã lâu nhưng mỗi lần nhớ lại, tôi vẫn nhớ rõ buổi chiều hôm ấy bên người bạn thân của mình..."
              className="w-full rounded-md bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none p-3.5 text-sm text-slate-100 leading-relaxed placeholder:text-slate-500"
            />

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-300">
                Bảng tự rà soát bài viết (Trang 31 – 32 SGK · Chọn tối thiểu 3 tiêu chí):
              </div>
              <div className="space-y-1.5">
                {WRITING_CHECKLIST.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleCheck(item.id)}
                      className="w-full text-left flex items-start gap-2.5 p-2 rounded bg-slate-950/70 hover:bg-slate-950 border border-slate-800/80 text-xs text-slate-200 cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                      )}
                      <span className={checked ? 'text-emerald-200' : ''}>{item.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
