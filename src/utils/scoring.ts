import { LITERARY_HOTSPOTS, SITUATIONS, WORD_PRACTICE_ITEMS } from '../data/lessonData';
import { ChoiceOption, Situation, TuLayActionId } from '../types/lesson';

export interface ScoreBreakdown {
  situationsEarned: number;
  situationsMax: number;
  minigamesEarned: number;
  minigamesMax: number;
  hotspotsEarned: number;
  hotspotsMax: number;
  wordPracticeEarned: number;
  wordPracticeMax: number;
  reflectionEarned: number;
  reflectionMax: number;
  totalEarned: number;
  totalMax: number;
  rankLabel: string;
}

export function getChoicePoints(situation: Situation, choice: ChoiceOption): number {
  // Tình huống 5 là tình huống mở hoàn toàn với 3 góc nhìn lập luận đều hợp lí theo SGK
  if (situation.id === 5) return 8;
  if (choice.tone === 'constructive') return 8;
  if (choice.tone === 'reflective') return 6;
  return 5;
}

export function computeActivityScore(params: {
  choicesMap: Record<number, ChoiceOption>;
  solvedTuLayIds: TuLayActionId[];
  foxTamed: boolean;
  discoveredHotspotIds: string[];
  wordAnswers: Record<string, 'don' | 'ghep' | 'lay'>;
  criticalNote: string;
  essayText: string;
  checkedIds: string[];
}): ScoreBreakdown {
  const {
    choicesMap,
    solvedTuLayIds,
    foxTamed,
    discoveredHotspotIds,
    wordAnswers,
    criticalNote,
    essayText,
    checkedIds,
  } = params;

  const situationsMax = SITUATIONS.length * 8; // 56
  let situationsEarned = 0;
  for (const s of SITUATIONS) {
    const ch = choicesMap[s.id];
    if (ch) situationsEarned += getChoicePoints(s, ch);
  }

  const minigamesMax = 16; // 5 Từ láy * 2đ (10đ) + Cảm hoá Cáo (6đ)
  const minigamesEarned = Math.min(solvedTuLayIds.length, 5) * 2 + (foxTamed ? 6 : 0);

  const hotspotsMax = LITERARY_HOTSPOTS.length * 2; // 12
  const hotspotsEarned = Math.min(discoveredHotspotIds.length, LITERARY_HOTSPOTS.length) * 2;

  const wordPracticeMax = WORD_PRACTICE_ITEMS.length; // 8
  const wordPracticeEarned = WORD_PRACTICE_ITEMS.filter(
    (item) => wordAnswers[item.word] === item.type
  ).length;

  const reflectionMax = 8;
  let reflectionEarned = 0;
  if (criticalNote.trim().length >= 15) {
    reflectionEarned += 3;
  }
  const sentenceCount = essayText
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter(Boolean).length;
  if (sentenceCount >= 4 && checkedIds.length >= 3) {
    reflectionEarned += 5;
  } else if (essayText.trim().length >= 25) {
    reflectionEarned += 2;
  }

  const totalEarned =
    situationsEarned + minigamesEarned + hotspotsEarned + wordPracticeEarned + reflectionEarned;
  const totalMax =
    situationsMax + minigamesMax + hotspotsMax + wordPracticeMax + reflectionMax; // 100

  let rankLabel = 'Mới khởi hành';
  if (totalEarned >= 85) rankLabel = 'Xuất sắc · Thấu cảm & Vận dụng sâu sắc';
  else if (totalEarned >= 70) rankLabel = 'Giỏi · Vững kiến thức & Biết lập luận';
  else if (totalEarned >= 45) rankLabel = 'Khá · Đang hoàn thiện trải nghiệm';
  else if (totalEarned > 0) rankLabel = 'Đang khám phá thế giới văn học';

  return {
    situationsEarned,
    situationsMax,
    minigamesEarned,
    minigamesMax,
    hotspotsEarned,
    hotspotsMax,
    wordPracticeEarned,
    wordPracticeMax,
    reflectionEarned,
    reflectionMax,
    totalEarned,
    totalMax,
    rankLabel,
  };
}
