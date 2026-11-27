import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundEngine } from './audio/soundEngine';
import { FoxTamingGame } from './components/FoxTamingGame';
import { KnowledgeBoard } from './components/KnowledgeBoard';
import { ReflectionAndTask } from './components/ReflectionAndTask';
import { RelationshipDiagram } from './components/RelationshipDiagram';
import { SituationPanel } from './components/SituationPanel';
import { StudentGuideModal } from './components/StudentGuideModal';
import { TeacherGuideModal } from './components/TeacherGuideModal';
import { AppTab, TopBar } from './components/TopBar';
import { TuLayMatchGame } from './components/TuLayMatchGame';
import { WorldViewport } from './components/WorldViewport';
import { SITUATIONS } from './data/lessonData';
import { LiteraryWorld3D } from './three/LiteraryWorld3D';
import { ChoiceOption, LiteraryHotspot, TuLayActionId, WeatherPreset } from './types/lesson';
import { computeActivityScore } from './utils/scoring';

const WEATHER_ORDER: WeatherPreset[] = ['auto', 'sunbeams', 'golden_dusk', 'rain'];

type JourneyStep =
  | {
      kind: 'story';
      partNumber: 1 | 3 | 5;
      partTitle: string;
      situationIndex: number;
      stepInPart: number;
      totalInPart: number;
      nextLabel: string;
    }
  | {
      kind: 'tul_lay';
      partNumber: 2;
      partTitle: string;
      situationIndex: number;
    }
  | {
      kind: 'fox_tame';
      partNumber: 4;
      partTitle: string;
      situationIndex: number;
    };

const JOURNEY_FLOW: JourneyStep[] = [
  {
    kind: 'story',
    partNumber: 1,
    partTitle: 'Bờ cỏ Dế Mèn',
    situationIndex: 0,
    stepInPart: 1,
    totalInPart: 3,
    nextLabel: 'Tiếp tục Tình huống 2',
  },
  {
    kind: 'story',
    partNumber: 1,
    partTitle: 'Bờ cỏ Dế Mèn',
    situationIndex: 1,
    stepInPart: 2,
    totalInPart: 3,
    nextLabel: 'Tiếp tục Tình huống 3',
  },
  {
    kind: 'story',
    partNumber: 1,
    partTitle: 'Bờ cỏ Dế Mèn',
    situationIndex: 2,
    stepInPart: 3,
    totalInPart: 3,
    nextLabel: 'Sang Phần 2: Trò chơi Từ láy 3D',
  },
  {
    kind: 'tul_lay',
    partNumber: 2,
    partTitle: 'Trò chơi Ghép Từ Láy 3D',
    situationIndex: 2,
  },
  {
    kind: 'story',
    partNumber: 3,
    partTitle: 'Đồng lúa mì Hoàng tử bé',
    situationIndex: 3,
    stepInPart: 1,
    totalInPart: 1,
    nextLabel: 'Sang Phần 4: Cảm hoá Con cáo',
  },
  {
    kind: 'fox_tame',
    partNumber: 4,
    partTitle: 'Mini-game Cảm hoá Con cáo',
    situationIndex: 3,
  },
  {
    kind: 'story',
    partNumber: 5,
    partTitle: 'Chia tay, Sân trường & Mái hiên mưa',
    situationIndex: 4,
    stepInPart: 1,
    totalInPart: 3,
    nextLabel: 'Tiếp tục Tình huống 6',
  },
  {
    kind: 'story',
    partNumber: 5,
    partTitle: 'Chia tay, Sân trường & Mái hiên mưa',
    situationIndex: 5,
    stepInPart: 2,
    totalInPart: 3,
    nextLabel: 'Tiếp tục Tình huống 7',
  },
  {
    kind: 'story',
    partNumber: 5,
    partTitle: 'Chia tay, Sân trường & Mái hiên mưa',
    situationIndex: 6,
    stepInPart: 3,
    totalInPart: 3,
    nextLabel: 'Hoàn thành hành trình 3D · Ăn mừng!',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('world');
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [choicesMap, setChoicesMap] = useState<Record<number, ChoiceOption>>({});
  const [solvedTuLayIds, setSolvedTuLayIds] = useState<TuLayActionId[]>([]);
  const [foxTamed, setFoxTamed] = useState(false);
  const [discoveredHotspotIds, setDiscoveredHotspotIds] = useState<string[]>([]);
  const [wordAnswers, setWordAnswers] = useState<Record<string, 'don' | 'ghep' | 'lay'>>({});
  const [criticalNote, setCriticalNote] = useState('');
  const [essayText, setEssayText] = useState('');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const [activeHotspot, setActiveHotspot] = useState<LiteraryHotspot | null>(null);
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [weatherMode, setWeatherMode] = useState<WeatherPreset>('auto');
  const [journeyCompleted, setJourneyCompleted] = useState(false);
  const [celebrationBurstKey, setCelebrationBurstKey] = useState(0);

  const worldRef = useRef<LiteraryWorld3D | null>(null);
  const currentPart = JOURNEY_FLOW[journeyIndex];
  const currentSituation = SITUATIONS[currentPart.situationIndex];
  const selectedChoice = choicesMap[currentSituation.id] ?? null;

  // Start procedural Web Audio ambient soundscape on first user interaction
  useEffect(() => {
    const startAmbient = () => {
      soundEngine.ensureAmbientStarted();
    };
    window.addEventListener('pointerdown', startAmbient, { once: true });
    window.addEventListener('keydown', startAmbient, { once: true });
    return () => {
      window.removeEventListener('pointerdown', startAmbient);
      window.removeEventListener('keydown', startAmbient);
    };
  }, []);

  const score = useMemo(
    () =>
      computeActivityScore({
        choicesMap,
        solvedTuLayIds,
        foxTamed,
        discoveredHotspotIds,
        wordAnswers,
        criticalNote,
        essayText,
        checkedIds,
      }),
    [
      choicesMap,
      solvedTuLayIds,
      foxTamed,
      discoveredHotspotIds,
      wordAnswers,
      criticalNote,
      essayText,
      checkedIds,
    ]
  );

  const handlePrevStep = useCallback(() => {
    setJourneyCompleted(false);
    setJourneyIndex((prev) => Math.max(0, prev - 1));
    setActiveHotspot(null);
    soundEngine.playChime('transition');
  }, []);

  const handleNextStep = useCallback(() => {
    setActiveHotspot(null);
    setHudCollapsed(false);
    if (journeyIndex < JOURNEY_FLOW.length - 1) {
      setJourneyIndex((prev) => prev + 1);
      soundEngine.playChime('transition');
    } else {
      setJourneyCompleted(true);
      setCelebrationBurstKey((k) => k + 1);
      soundEngine.playChime('celebrate');
    }
  }, [journeyIndex]);

  const handleReplayFireworks = useCallback(() => {
    setCelebrationBurstKey((k) => k + 1);
    soundEngine.playChime('celebrate');
  }, []);

  const handlePickChoice = useCallback(
    (choice: ChoiceOption) => {
      setChoicesMap((prev) => ({
        ...prev,
        [currentSituation.id]: choice,
      }));
      soundEngine.playChime(choice.tone);
    },
    [currentSituation.id]
  );

  const handleRetrySituation = useCallback(() => {
    setChoicesMap((prev) => {
      const next = { ...prev };
      delete next[currentSituation.id];
      return next;
    });
    soundEngine.playChime('transition');
  }, [currentSituation.id]);

  const handleSolveTuLay = useCallback((id: TuLayActionId) => {
    setSolvedTuLayIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleTriggerTuLay3D = useCallback((id: TuLayActionId) => {
    worldRef.current?.triggerTuLayAction(id);
  }, []);

  const handleFoxStep = useCallback((step: number, startled = false) => {
    worldRef.current?.setFoxTamingProgress(step, startled);
  }, []);

  const handleCompleteFoxTame = useCallback(() => {
    setFoxTamed(true);
  }, []);

  const handleSelectHotspot = useCallback((hotspot: LiteraryHotspot | null) => {
    setActiveHotspot(hotspot);
    if (hotspot) {
      setDiscoveredHotspotIds((prev) => (prev.includes(hotspot.id) ? prev : [...prev, hotspot.id]));
      soundEngine.playChime('discover');
    }
  }, []);

  const handleAnswerWord = useCallback((word: string, type: 'don' | 'ghep' | 'lay') => {
    setWordAnswers((prev) => ({ ...prev, [word]: type }));
  }, []);

  const handleToggleChecklist = useCallback((id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleCycleWeather = useCallback(() => {
    setWeatherMode((prev) => {
      const idx = WEATHER_ORDER.indexOf(prev);
      return WEATHER_ORDER[(idx + 1) % WEATHER_ORDER.length];
    });
    soundEngine.playChime('transition');
  }, []);

  const handleResetAll = useCallback(() => {
    setChoicesMap({});
    setSolvedTuLayIds([]);
    setFoxTamed(false);
    setDiscoveredHotspotIds([]);
    setWordAnswers({});
    setCriticalNote('');
    setEssayText('');
    setCheckedIds([]);
    setJourneyIndex(0);
    setJourneyCompleted(false);
    setActiveHotspot(null);
    setHudCollapsed(false);
    setWeatherMode('auto');
    setActiveTab('world');
    worldRef.current?.stopFireworks();
    worldRef.current?.triggerTuLayAction(null);
    worldRef.current?.setZone(
      SITUATIONS[0].worldZone,
      SITUATIONS[0].cameraPreset.position,
      SITUATIONS[0].cameraPreset.target,
      false
    );
    worldRef.current?.triggerChoiceAnimation('default');
    soundEngine.playChime('transition');
  }, []);

  // Keyboard shortcuts (H to toggle Cinema View, Arrow keys follow sequential completion)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'h' || e.key === 'H') {
        setHudCollapsed((prev) => !prev);
      } else if (
        activeTab === 'world' &&
        !journeyCompleted &&
        currentPart.kind === 'story' &&
        selectedChoice &&
        e.key === 'ArrowRight'
      ) {
        handleNextStep();
      } else if (
        activeTab === 'world' &&
        currentPart.kind === 'story' &&
        journeyIndex > 0 &&
        e.key === 'ArrowLeft'
      ) {
        handlePrevStep();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeTab,
    journeyCompleted,
    currentPart.kind,
    selectedChoice,
    journeyIndex,
    handleNextStep,
    handlePrevStep,
  ]);

  return (
    <div className="w-screen h-screen bg-[#050811] flex items-center justify-center overflow-hidden">
      {/* 16:9 Cinema Educational Frame for TV & Desktop */}
      <div className="relative w-full h-full max-w-[177.78vh] max-h-[56.25vw] flex flex-col bg-slate-950 border border-slate-800/80 shadow-2xl overflow-hidden">
        <TopBar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            soundEngine.playChime('transition');
          }}
          onReset={handleResetAll}
        />

        <main className="relative flex-1 min-h-0 overflow-hidden">
          {/* Persistent 3D World Stage */}
          <WorldViewport
            situation={currentSituation}
            selectedChoice={selectedChoice}
            worldMode={currentPart.kind}
            activeHotspot={activeHotspot}
            onSelectHotspot={handleSelectHotspot}
            showLabels={showLabels && activeTab === 'world'}
            weatherMode={weatherMode}
            worldRefOut={worldRef}
            celebrationActive={activeTab === 'world' && journeyCompleted}
            hideCelebrationBanner={hudCollapsed}
            celebrationBurstKey={celebrationBurstKey}
            totalScore={score.totalEarned}
            totalMax={score.totalMax}
            rankLabel={score.rankLabel}
            onReplayFireworks={handleReplayFireworks}
            onBackToJourney={() => setJourneyCompleted(false)}
            onGoToReflection={() => setActiveTab('reflection')}
          />

          {/* Strictly Sequential 3D HUD: Only 1 Part Visible at a Time */}
          {activeTab === 'world' && (
            <>
              <SituationPanel
                situation={currentSituation}
                selectedChoice={selectedChoice}
                partNumber={currentPart.partNumber}
                partTitle={currentPart.partTitle}
                journeyStepIndex={journeyIndex}
                journeyTotalSteps={JOURNEY_FLOW.length}
                stepInPart={currentPart.kind === 'story' ? currentPart.stepInPart : 1}
                totalInPart={currentPart.kind === 'story' ? currentPart.totalInPart : 1}
                showStoryDock={currentPart.kind === 'story' && !journeyCompleted}
                canGoBack={journeyIndex > 0}
                nextStepLabel={currentPart.kind === 'story' ? currentPart.nextLabel : ''}
                totalScore={score.totalEarned}
                totalMax={score.totalMax}
                hudCollapsed={hudCollapsed}
                showLabels={showLabels}
                soundEnabled={soundEnabled}
                weatherMode={weatherMode}
                onToggleHud={() => setHudCollapsed((p) => !p)}
                onToggleLabels={() => setShowLabels((p) => !p)}
                onToggleSound={handleToggleSound}
                onCycleWeather={handleCycleWeather}
                onPickChoice={handlePickChoice}
                onRetrySituation={handleRetrySituation}
                onPrevStep={handlePrevStep}
                onNextStep={handleNextStep}
              />

              {!hudCollapsed && !journeyCompleted && currentPart.kind === 'tul_lay' && (
                <TuLayMatchGame
                  solvedIds={solvedTuLayIds}
                  onSolveChallenge={handleSolveTuLay}
                  onTrigger3DAction={handleTriggerTuLay3D}
                  onBackPart={handlePrevStep}
                  onAdvancePart={handleNextStep}
                />
              )}

              {!hudCollapsed && !journeyCompleted && currentPart.kind === 'fox_tame' && (
                <FoxTamingGame
                  foxTamed={foxTamed}
                  onFoxStep={handleFoxStep}
                  onCompleteFoxTame={handleCompleteFoxTame}
                  onBackPart={handlePrevStep}
                  onAdvancePart={handleNextStep}
                />
              )}
            </>
          )}

          {/* Secondary Pedagogical Views Overlaid Cleanly */}
          {activeTab === 'guide' && (
            <div className="absolute inset-0 z-25">
              <StudentGuideModal
                onStartPlaying={() => {
                  setActiveTab('world');
                  soundEngine.playChime('transition');
                }}
              />
            </div>
          )}

          {activeTab === 'relationships' && (
            <div className="absolute inset-0 z-25">
              <RelationshipDiagram choicesMap={choicesMap} />
            </div>
          )}

          {activeTab === 'knowledge' && (
            <div className="absolute inset-0 z-25">
              <KnowledgeBoard
                answers={wordAnswers}
                onAnswerWord={handleAnswerWord}
                onResetAnswers={() => setWordAnswers({})}
              />
            </div>
          )}

          {activeTab === 'reflection' && (
            <div className="absolute inset-0 z-25">
              <ReflectionAndTask
                choicesMap={choicesMap}
                score={score}
                criticalNote={criticalNote}
                essayText={essayText}
                checkedIds={checkedIds}
                onChangeCriticalNote={setCriticalNote}
                onChangeEssayText={setEssayText}
                onToggleCheck={handleToggleChecklist}
              />
            </div>
          )}

          {activeTab === 'teacher' && (
            <div className="absolute inset-0 z-25">
              <TeacherGuideModal />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
