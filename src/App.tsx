import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TheorySection } from './components/TheorySection';
import { PracticeZone } from './components/PracticeZone';
import { SumDiffLab } from './components/labs/SumDiffLab';
import { DoubleHalfLab } from './components/labs/DoubleHalfLab';
import { IdentitiesLab } from './components/labs/IdentitiesLab';
import { EquationsLab } from './components/labs/EquationsLab';
import { TRIG_TOPICS, TopicId } from './data/trigTopics';

const STORAGE_THEME_KEY = 'lamatemateca-trig-theme';
const STORAGE_SOLVED_KEY = 'lamatemateca-trig-solved';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [activeTopicId, setActiveTopicId] = useState<TopicId>('suma');

  const [solvedIds, setSolvedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SOLVED_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [darkMode]);

  const handleMarkSolved = (exerciseId: string) => {
    setSolvedIds((prev) => {
      if (prev.includes(exerciseId)) return prev;
      const next = [...prev, exerciseId];
      try {
        localStorage.setItem(STORAGE_SOLVED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage failures
      }
      return next;
    });
  };

  const activeIndex = TRIG_TOPICS.findIndex((t) => t.id === activeTopicId);
  const activeTopic = TRIG_TOPICS[activeIndex] ?? TRIG_TOPICS[0];
  const totalExercises = TRIG_TOPICS.reduce((acc, t) => acc + t.exercises.length, 0);

  const selectTopic = (id: TopicId) => {
    setActiveTopicId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#1c1917] dark:bg-[#0e1117] dark:text-[#f3f0ea] transition-colors duration-300">
      <Header darkMode={darkMode} onToggleDark={() => setDarkMode((d) => !d)} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-8">
        {/* Compact thematic top banner RGB(28, 43, 140) */}
        <section className="rounded-2xl bg-gradient-to-br from-[#1c2b8c] via-[#192780] to-[#111a59] text-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-math text-indigo-200/90">
            <span>VOL. II / TRIGONOMETRÍA · Actividad interactiva</span>
            <span>
              Progreso global: {solvedIds.length}/{totalExercises} ejercicios
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2 text-balance">
            Trigonometría Avanzada
          </h1>
          <p className="mt-2 text-sm sm:text-base text-indigo-100/90 max-w-3xl">
            Explora en tiempo real las razones trigonométricas compuestas, el ángulo doble y mitad, las identidades y las ecuaciones con funciones arco.
          </p>
        </section>

        {/* 6-Topic Segmented Navigation */}
        <nav
          aria-label="Apartados de trigonometría"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
        >
          {TRIG_TOPICS.map((topic) => {
            const active = topic.id === activeTopic.id;
            const topicSolved = topic.exercises.filter((e) => solvedIds.includes(e.id)).length;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveTopicId(topic.id)}
                className={`text-left px-3.5 py-3 rounded-xl border transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-1 ${
                  active
                    ? 'bg-[#1c2b8c] text-white border-[#1c2b8c] dark:bg-[#2c3fb5] dark:border-[#7c93ff] shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 border-stone-200 dark:border-slate-800 hover:border-[#1c2b8c]/50 dark:hover:border-[#7c93ff]/50'
                }`}
              >
                <div className="flex items-center justify-between w-full text-[11px] font-mono-math">
                  <span className={active ? 'text-indigo-200' : 'text-stone-400 dark:text-slate-500'}>
                    {topic.number}
                  </span>
                  <span className={active ? 'text-indigo-200' : 'text-stone-400 dark:text-slate-500'}>
                    {topicSolved}/{topic.exercises.length}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-semibold leading-tight truncate">
                  {topic.shortTitle}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Active Topic Heading */}
        <div className="space-y-1">
          <div className="text-xs font-mono-math text-[#1c2b8c] dark:text-[#99acff]">
            Apartado {activeTopic.number} de 06
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-[#f3f0ea] text-balance">
            {activeTopic.title}
          </h2>
          <p className="text-sm text-stone-600 dark:text-slate-400">
            {activeTopic.subtitle}
          </p>
        </div>

        {/* Interactive SVG Laboratory */}
        {activeTopic.id === 'suma' && <SumDiffLab key="lab-suma" mode="suma" />}
        {activeTopic.id === 'resta' && <SumDiffLab key="lab-resta" mode="resta" />}
        {activeTopic.id === 'doble' && <DoubleHalfLab key="lab-doble" mode="doble" />}
        {activeTopic.id === 'mitad' && <DoubleHalfLab key="lab-mitad" mode="mitad" />}
        {activeTopic.id === 'identidades' && <IdentitiesLab key="lab-ident" />}
        {activeTopic.id === 'ecuaciones' && <EquationsLab key="lab-ec" />}

        {/* Concise Theory & Worked Examples */}
        <TheorySection key={`theory-${activeTopic.id}`} topic={activeTopic} />

        {/* Interactive Practice Zone with Difficulty Levels */}
        <PracticeZone
          key={`practice-${activeTopic.id}`}
          topic={activeTopic}
          solvedIds={solvedIds}
          onMarkSolved={handleMarkSolved}
        />

        {/* Linear Prev / Next Section Navigation */}
        <div className="pt-2 flex items-center justify-between gap-4">
          {activeIndex > 0 ? (
            <button
              type="button"
              onClick={() => selectTopic(TRIG_TOPICS[activeIndex - 1].id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-medium text-stone-700 dark:text-slate-200 hover:border-[#1c2b8c] dark:hover:border-[#7c93ff] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{TRIG_TOPICS[activeIndex - 1].shortTitle}</span>
            </button>
          ) : (
            <div />
          )}

          {activeIndex < TRIG_TOPICS.length - 1 && (
            <button
              type="button"
              onClick={() => selectTopic(TRIG_TOPICS[activeIndex + 1].id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1c2b8c] hover:bg-[#2437ab] dark:bg-[#384dd1] dark:hover:bg-[#465de0] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>Siguiente: {TRIG_TOPICS[activeIndex + 1].shortTitle}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
