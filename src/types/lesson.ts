export type WorldZoneId = 'meadow' | 'wheatfield' | 'porch';

export type WeatherPreset = 'auto' | 'sunbeams' | 'golden_dusk' | 'rain';

export type TuLayActionId = 'dun_day' | 'phanh_phach' | 'ngoam_ngoap' | 'leu_ngheu' | 'ngo_ngac';

export interface TuLayChallenge {
  id: TuLayActionId;
  sentenceBefore: string;
  sentenceAfter: string;
  correctWord: string;
  options: string[];
  characterFocus: 'Dế Mèn' | 'Dế Choắt';
  layType: string;
  effectNote: string;
  pageRef: string;
}

export type CompetencyTag = 'Thấu cảm' | 'Khiêm tốn' | 'Trách nhiệm' | 'Tư duy phản biện' | 'Ngôn ngữ nghệ thuật';

export interface DialogueLine {
  speaker: string;
  role: 'narrator' | 'character';
  text: string;
}

export interface ChoiceOption {
  id: string;
  label: string;
  shortTag: string;
  isCanonical?: boolean;
  tone: 'constructive' | 'cautionary' | 'reflective';
  outcomeTitle: string;
  outcomeNarrative: string;
  causeEffectAnalysis: {
    cause: string;
    effect: string;
    literaryMeaning: string;
  };
  relationshipShift: {
    targetPair: string;
    statusLabel: string;
    delta: number; // -2 to +2
  };
  competencyFocus: CompetencyTag;
  sceneAnimation:
    | 'default'
    | 'de_men_strut'
    | 'de_men_help'
    | 'chi_coc_strike'
    | 'de_men_apologize'
    | 'fox_approach'
    | 'fox_retreat'
    | 'rain_to_sun'
    | 'empathy_circle';
}

export interface LiteraryHotspot {
  id: string;
  worldZone: WorldZoneId;
  situationIds: number[];
  title: string;
  category: string;
  position: [number, number, number];
  quote: string;
  analysis: string;
  languageNote: string;
}

export interface Situation {
  id: number;
  title: string;
  textSource: string;
  pageRef: string;
  worldZone: WorldZoneId;
  cameraPreset: {
    position: [number, number, number];
    target: [number, number, number];
  };
  isOpenEnded: boolean;
  contextPrompt: string;
  dialogues: DialogueLine[];
  rolePrompt: string;
  choices: ChoiceOption[];
  criticalQuestion: string;
}

export interface KnowledgeSection {
  id: string;
  title: string;
  pageRef: string;
  summary: string;
  keyPoints: {
    heading: string;
    detail: string;
    example?: string;
  }[];
}

export interface WordPracticeItem {
  word: string;
  type: 'don' | 'ghep' | 'lay';
  explanation: string;
}

export interface CriticalPrompt {
  id: string;
  title: string;
  textRef: string;
  question: string;
  perspectives: string[];
}
