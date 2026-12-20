import { useState } from 'react';
import { BookOpen, ChevronRight } from 'lucide-react';
import { TopicData } from '../data/trigTopics';
import { MathFormula } from './MathFormula';

interface TheorySectionProps {
  topic: TopicData;
}

export function TheorySection({ topic }: TheorySectionProps) {
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const currentExample = topic.examples[activeExampleIdx] ?? topic.examples[0];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Formulas & concise summary */}
      <div className="lg:col-span-5 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm transition-colors duration-300">
        <div className="flex items-center gap-2 text-xs font-medium text-[#1c2b8c] dark:text-[#99acff] mb-2">
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>Síntesis y formulario</span>
        </div>

        <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-slate-100">
          Fórmulas esenciales
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-slate-300">
          {topic.summary}
        </p>

        <div className="mt-5 divide-y divide-stone-100 dark:divide-slate-800">
          {topic.formulas.map((f) => (
            <div key={f.label} className="py-3.5 first:pt-0 last:pb-0">
              <div className="text-xs font-medium text-stone-500 dark:text-slate-400 mb-1">
                {f.label}
              </div>
              <div className="text-stone-900 dark:text-slate-100">
                <MathFormula tex={f.tex} display />
              </div>
              {f.note && (
                <div className="mt-1 text-xs text-stone-500 dark:text-slate-400">
                  <MathFormula tex={f.note} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-stone-200/80 dark:border-slate-800 text-xs leading-relaxed text-stone-600 dark:text-slate-300">
          <span className="font-semibold text-[#1c2b8c] dark:text-[#99acff]">
            Clave práctica:{' '}
          </span>
          {topic.keyTip}
        </div>
      </div>

      {/* Step-by-step worked examples */}
      <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm transition-colors duration-300">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-slate-800">
          <div>
            <div className="text-xs font-medium text-stone-500 dark:text-slate-400">
              Resolución guiada
            </div>
            <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-slate-100 mt-0.5">
              Ejemplos paso a paso
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-100 dark:bg-slate-800/80">
            {topic.examples.map((ex, idx) => (
              <button
                key={ex.title}
                type="button"
                onClick={() => setActiveExampleIdx(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeExampleIdx === idx
                    ? 'bg-white dark:bg-slate-900 text-[#1c2b8c] dark:text-[#99acff] shadow-sm'
                    : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
                }`}
              >
                Ejemplo {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <h4 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
            {currentExample.title}
          </h4>
          {currentExample.statementText && (
            <p className="mt-1.5 text-sm text-stone-600 dark:text-slate-300">
              {currentExample.statementText}
            </p>
          )}
          <div className="mt-3 py-2.5 px-4 rounded-xl bg-[#faf7f2] dark:bg-slate-950/60 border border-stone-200/70 dark:border-slate-800 text-center">
            <MathFormula tex={currentExample.statementTex} display />
          </div>

          <ol className="mt-5 space-y-4">
            {currentExample.steps.map((step, i) => (
              <li key={i} className="flex gap-3.5 items-start">
                <span className="font-mono-math text-xs font-semibold text-[#1c2b8c] dark:text-[#99acff] pt-1 shrink-0">
                  0{i + 1}.
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-stone-700 dark:text-slate-300">
                    {step.explanation}
                  </p>
                  <div className="mt-1.5 text-stone-900 dark:text-slate-100">
                    <MathFormula tex={step.tex} display />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5 pt-4 border-t border-stone-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1c2b8c] dark:text-[#99acff]">
              <ChevronRight className="w-4 h-4" />
              <span>Resultado final</span>
            </div>
            <div className="text-stone-900 dark:text-slate-100">
              <MathFormula tex={currentExample.finalTex} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
