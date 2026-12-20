import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { DifficultyLevel, ExerciseItem, TopicData } from '../data/trigTopics';
import {
  checkAngleSetAnswer,
  checkNumericAnswer,
  checkTrigExpressionAnswer,
  CheckResult,
} from '../utils/mathEval';
import { MathFormula } from './MathFormula';

interface PracticeZoneProps {
  topic: TopicData;
  solvedIds: string[];
  onMarkSolved: (exerciseId: string) => void;
}

const DIFFICULTY_META: { id: DifficultyLevel; label: string }[] = [
  { id: 'basico', label: 'Básico' },
  { id: 'intermedio', label: 'Intermedio' },
  { id: 'avanzado', label: 'Avanzado' },
];

export function PracticeZone({ topic, solvedIds, onMarkSolved }: PracticeZoneProps) {
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('basico');
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<CheckResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const filteredExercises = topic.exercises.filter((e) => e.difficulty === difficulty);
  const currentExercise: ExerciseItem =
    filteredExercises[exerciseIdx] ?? filteredExercises[0];

  // Reset exercise state when topic or difficulty changes
  useEffect(() => {
    setExerciseIdx(0);
    setUserInput('');
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
  }, [topic.id, difficulty]);

  const selectExercise = (idx: number) => {
    setExerciseIdx(idx);
    setUserInput('');
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
  };

  const insertSymbol = (sym: string) => {
    const el = inputRef.current;
    if (!el) {
      setUserInput((prev) => prev + sym);
      return;
    }
    const start = el.selectionStart ?? userInput.length;
    const end = el.selectionEnd ?? userInput.length;
    const next = userInput.slice(0, start) + sym + userInput.slice(end);
    setUserInput(next);
    requestAnimationFrame(() => {
      el.focus();
      const caret = start + sym.length;
      el.setSelectionRange(caret, caret);
    });
  };

  const handleCheck = (e: FormEvent) => {
    e.preventDefault();
    let result: CheckResult;

    if (currentExercise.answerType === 'numeric') {
      result = checkNumericAnswer(userInput, currentExercise.expectedNumeric ?? 0);
    } else if (currentExercise.answerType === 'expression') {
      result = checkTrigExpressionAnswer(
        userInput,
        currentExercise.expectedExpr ?? '',
        currentExercise.forbiddenRawForms ?? []
      );
    } else {
      result = checkAngleSetAnswer(userInput, currentExercise.expectedAngles ?? []);
    }

    setFeedback(result);
    if (result.correct) {
      onMarkSolved(currentExercise.id);
    } else {
      setShowSolution(true);
    }
  };

  const handleNext = () => {
    if (exerciseIdx < filteredExercises.length - 1) {
      selectExercise(exerciseIdx + 1);
    } else if (difficulty === 'basico') {
      setDifficulty('intermedio');
    } else if (difficulty === 'intermedio') {
      setDifficulty('avanzado');
    } else {
      selectExercise(0);
    }
  };

  const keypadSymbols =
    currentExercise.answerType === 'expression'
      ? ['sen(x)', 'cos(x)', 'tg(x)', 'sen(2x)', 'cos(2x)', '^2', '/']
      : currentExercise.answerType === 'angleSet'
      ? ['°', ', ', '0°', '30°', '45°', '60°', '120°', '150°', '180°', '240°', '300°']
      : ['√', '/', '(', ')', '-', '+', '√2', '√3', '√6'];

  const solvedInTopic = topic.exercises.filter((ex) => solvedIds.includes(ex.id)).length;
  const isCurrentSolved = solvedIds.includes(currentExercise.id);

  return (
    <section className="rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm transition-colors duration-300">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-stone-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-slate-400">
            <span>Práctica guiada</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-math">
              {solvedInTopic}/{topic.exercises.length} resueltos en este bloque
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-stone-900 dark:text-slate-100 mt-1">
            Pon a prueba lo aprendido
          </h3>
        </div>

        {/* Difficulty segmented control */}
        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-slate-800/80 self-start sm:self-auto"
          role="group"
          aria-label="Seleccionar nivel de dificultad"
        >
          {DIFFICULTY_META.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setDifficulty(lvl.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                difficulty === lvl.id
                  ? 'bg-[#1c2b8c] text-white dark:bg-[#384dd1] shadow-sm'
                  : 'text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise switcher within current difficulty */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {filteredExercises.map((ex, idx) => {
            const solved = solvedIds.includes(ex.id);
            const active = idx === exerciseIdx;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExercise(idx)}
                className={`px-3 py-1.5 text-xs font-mono-math font-medium rounded-lg border transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? 'bg-[#1c2b8c]/10 dark:bg-[#7c93ff]/20 text-[#1c2b8c] dark:text-[#c7d2fe] border-[#1c2b8c] dark:border-[#7c93ff]'
                    : 'bg-transparent text-stone-600 dark:text-slate-400 border-stone-200 dark:border-slate-700 hover:border-stone-400 dark:hover:border-slate-500'
                }`}
              >
                <span>Ejercicio {idx + 1}</span>
                {solved && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                    aria-label="Completado"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-slate-300 hover:text-[#1c2b8c] dark:hover:text-[#99acff] transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4" />
          <span>{showHint ? 'Ocultar pista' : 'Ver pista'}</span>
        </button>
      </div>

      {/* Prompt area */}
      <div className="mt-5 rounded-xl bg-[#faf7f2] dark:bg-slate-950/60 border border-stone-200/80 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400 mb-2">
          <span>
            Nivel {DIFFICULTY_META.find((d) => d.id === difficulty)?.label} · Ejercicio{' '}
            {exerciseIdx + 1} de {filteredExercises.length}
          </span>
          {isCurrentSolved && (
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Resuelto
            </span>
          )}
        </div>

        <p className="text-base text-stone-800 dark:text-slate-100 font-medium leading-relaxed">
          {currentExercise.promptText}
        </p>

        {currentExercise.promptTex && (
          <div className="mt-3 text-lg text-stone-900 dark:text-slate-50">
            <MathFormula tex={currentExercise.promptTex} display />
          </div>
        )}

        {showHint && (
          <div className="mt-4 pt-3 border-t border-stone-200 dark:border-slate-800 text-xs text-stone-600 dark:text-slate-300">
            <strong className="text-[#1c2b8c] dark:text-[#99acff]">Pista: </strong>
            {currentExercise.hint}
          </div>
        )}
      </div>

      {/* Input form & math keypad */}
      <form onSubmit={handleCheck} className="mt-5 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="exercise-answer-input" className="sr-only">
              Tu respuesta matemática
            </label>
            <input
              ref={inputRef}
              id="exercise-answer-input"
              type="text"
              value={userInput}
              onChange={(e) => {
                setUserInput(e.target.value);
                if (feedback) setFeedback(null);
              }}
              placeholder={currentExercise.placeholder}
              autoComplete="off"
              className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 font-mono-math text-sm text-stone-900 dark:text-slate-100 placeholder:text-stone-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1c2b8c] dark:focus:ring-[#7c93ff] transition-colors"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#1c2b8c] hover:bg-[#2437ab] dark:bg-[#384dd1] dark:hover:bg-[#465de0] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Comprobar solución
          </button>
        </div>

        {/* Quick math symbol insertion bar */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-stone-500 dark:text-slate-400 mr-1">
            Símbolos rápidos:
          </span>
          {keypadSymbols.map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => insertSymbol(sym)}
              className="px-2.5 py-1 text-xs font-mono-math rounded-md border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/80 text-stone-700 dark:text-slate-200 hover:border-[#1c2b8c] dark:hover:border-[#7c93ff] transition-colors cursor-pointer"
            >
              {sym.trim()}
            </button>
          ))}
        </div>
      </form>

      {/* Feedback & Step-by-Step Resolution */}
      {feedback && (
        <div
          role="status"
          className={`mt-5 rounded-xl border p-4 sm:p-5 transition-colors ${
            feedback.correct
              ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70'
              : 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/70'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {feedback.correct ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
              )}
              <div>
                <div
                  className={`text-sm font-semibold ${
                    feedback.correct
                      ? 'text-emerald-900 dark:text-emerald-200'
                      : 'text-rose-900 dark:text-rose-200'
                  }`}
                >
                  {feedback.correct ? '¡Respuesta correcta!' : 'Respuesta incorrecta'}
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    feedback.correct
                      ? 'text-emerald-800 dark:text-emerald-300'
                      : 'text-rose-800 dark:text-rose-300'
                  }`}
                >
                  {feedback.correct
                    ? 'Has aplicado correctamente las relaciones trigonométricas.'
                    : feedback.reason ||
                      'Revisa los signos del cuadrante o la fórmula aplicada. Debajo tienes la resolución completa paso a paso.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!feedback.correct && (
                <button
                  type="button"
                  onClick={() => {
                    setUserInput('');
                    setFeedback(null);
                    inputRef.current?.focus();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 hover:border-stone-500 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reintentar
                </button>
              )}

              {feedback.correct && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white transition-colors cursor-pointer"
                >
                  <span>Siguiente ejercicio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Toggle or show exact solution */}
          <div className="mt-4 pt-3.5 border-t border-stone-200/70 dark:border-slate-800/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-stone-700 dark:text-slate-200">
                Solución exacta:{' '}
                <MathFormula tex={currentExercise.answerDisplayTex} className="ml-1" />
              </span>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1c2b8c] dark:text-[#99acff] hover:underline cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{showSolution ? 'Ocultar resolución' : 'Ver resolución paso a paso'}</span>
              </button>
            </div>

            {showSolution && (
              <ol className="mt-3 space-y-3 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-stone-200/80 dark:border-slate-800 p-4">
                {currentExercise.solutionSteps.map((step, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#99acff] pt-0.5 shrink-0">
                      {i + 1}.
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-stone-700 dark:text-slate-300">
                        {step.explanation}
                      </p>
                      <div className="mt-1 text-sm text-stone-900 dark:text-slate-100">
                        <MathFormula tex={step.tex} display />
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
