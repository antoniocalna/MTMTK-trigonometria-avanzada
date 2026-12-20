import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathFormula } from '../MathFormula';
import { DEG_TO_RAD, formatDecimal, normalizeAngle360, RAD_TO_DEG } from '../../utils/mathEval';

type EqType = 'sin' | 'cos' | 'tan' | 'sin2x';

interface EqOption {
  id: EqType;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultK: number;
  presets: { label: string; k: number }[];
}

const EQ_OPTIONS: EqOption[] = [
  {
    id: 'sin',
    label: 'sen x = k',
    min: -1,
    max: 1,
    step: 0.05,
    defaultK: 0.5,
    presets: [
      { label: '1/2', k: 0.5 },
      { label: '√2/2', k: Math.SQRT2 / 2 },
      { label: '√3/2', k: Math.sqrt(3) / 2 },
      { label: '−1/2', k: -0.5 },
    ],
  },
  {
    id: 'cos',
    label: 'cos x = k',
    min: -1,
    max: 1,
    step: 0.05,
    defaultK: 0.5,
    presets: [
      { label: '1/2', k: 0.5 },
      { label: '√2/2', k: Math.SQRT2 / 2 },
      { label: '−1/2', k: -0.5 },
      { label: '−√3/2', k: -Math.sqrt(3) / 2 },
    ],
  },
  {
    id: 'tan',
    label: 'tg x = k',
    min: -2.5,
    max: 2.5,
    step: 0.1,
    defaultK: 1,
    presets: [
      { label: '√3/3', k: Math.sqrt(3) / 3 },
      { label: '1', k: 1 },
      { label: '√3', k: Math.sqrt(3) },
      { label: '−1', k: -1 },
    ],
  },
  {
    id: 'sin2x',
    label: 'sen(2x) = k',
    min: -1,
    max: 1,
    step: 0.05,
    defaultK: Math.sqrt(3) / 2,
    presets: [
      { label: '1/2', k: 0.5 },
      { label: '√2/2', k: Math.SQRT2 / 2 },
      { label: '√3/2', k: Math.sqrt(3) / 2 },
      { label: '−1/2', k: -0.5 },
    ],
  },
];

function polarToSvg(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = angleDeg * DEG_TO_RAD;
  return {
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  };
}

export function EquationsLab() {
  const [eqType, setEqType] = useState<EqType>('sin');
  const [k, setK] = useState<number>(0.5);

  const currentOpt = EQ_OPTIONS.find((o) => o.id === eqType) ?? EQ_OPTIONS[0];

  const { solutions, principalDeg, arcTex, generalTex } = useMemo(() => {
    const dedup = (arr: number[]) => {
      const sorted = arr.map(normalizeAngle360).sort((a, b) => a - b);
      const out: number[] = [];
      for (const a of sorted) {
        if (!out.some((b) => Math.abs(a - b) < 0.2 || Math.abs(a - b - 360) < 0.2)) {
          out.push(a);
        }
      }
      return out;
    };

    if (eqType === 'sin') {
      const clamped = Math.max(-1, Math.min(1, k));
      const p = Math.asin(clamped) * RAD_TO_DEG;
      const sols = dedup([p, 180 - p]);
      return {
        solutions: sols,
        principalDeg: p,
        arcTex: `\\operatorname{arcsen}(${formatDecimal(clamped, 2)}) = ${formatDecimal(p, 1)}^\\circ`,
        generalTex: `x_1 = ${formatDecimal(sols[0], 1)}^\\circ + 360^\\circ k, \\quad x_2 = ${formatDecimal(sols[sols.length - 1], 1)}^\\circ + 360^\\circ k`,
      };
    }

    if (eqType === 'cos') {
      const clamped = Math.max(-1, Math.min(1, k));
      const p = Math.acos(clamped) * RAD_TO_DEG;
      const sols = dedup([p, 360 - p]);
      return {
        solutions: sols,
        principalDeg: p,
        arcTex: `\\arccos(${formatDecimal(clamped, 2)}) = ${formatDecimal(p, 1)}^\\circ`,
        generalTex: `x_1 = ${formatDecimal(sols[0], 1)}^\\circ + 360^\\circ k, \\quad x_2 = ${formatDecimal(sols[sols.length - 1], 1)}^\\circ + 360^\\circ k`,
      };
    }

    if (eqType === 'tan') {
      const p = Math.atan(k) * RAD_TO_DEG;
      const sols = dedup([p, p + 180]);
      return {
        solutions: sols,
        principalDeg: p,
        arcTex: `\\operatorname{arctg}(${formatDecimal(k, 2)}) = ${formatDecimal(p, 1)}^\\circ`,
        generalTex: `x = ${formatDecimal(sols[0], 1)}^\\circ + 180^\\circ k \\quad (k \\in \\mathbb{Z})`,
      };
    }

    // sin(2x) = k
    const clamped = Math.max(-1, Math.min(1, k));
    const p2 = Math.asin(clamped) * RAD_TO_DEG;
    const sols = dedup([p2 / 2, (180 - p2) / 2, (p2 + 360) / 2, (540 - p2) / 2]);
    return {
      solutions: sols,
      principalDeg: p2 / 2,
      arcTex: `2x = \\operatorname{arcsen}(${formatDecimal(clamped, 2)}) = ${formatDecimal(p2, 1)}^\\circ`,
      generalTex: `x \\in \\{${sols.map((s) => `${formatDecimal(s, 1)}^\\circ`).join(',\\; ')}\\}`,
    };
  }, [eqType, k]);

  const cx = 180;
  const cy = 180;
  const R = 128;

  const handleSelectEq = (nextType: EqType) => {
    const opt = EQ_OPTIONS.find((o) => o.id === nextType)!;
    setEqType(nextType);
    setK(opt.defaultK);
  };

  return (
    <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.14] p-5 sm:p-8 shadow-sm transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left column: Unit circle equation solver */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-stone-500 dark:text-slate-400">
              <span className="font-medium text-stone-700 dark:text-slate-200">
                Soluciones geométricas en [0°, 360°)
              </span>
              <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                {solutions.length} {solutions.length === 1 ? 'solución' : 'soluciones'}
              </span>
            </div>

            <div className="w-full max-w-[360px] mx-auto">
              <svg
                viewBox="0 0 360 360"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Circunferencia goniométrica mostrando las soluciones de la ecuación trigonométrica"
              >
                <line
                  x1="20"
                  y1={cy}
                  x2="340"
                  y2={cy}
                  className="stroke-stone-300 dark:stroke-slate-700"
                  strokeWidth="1.2"
                />
                <line
                  x1={cx}
                  y1="20"
                  x2={cx}
                  y2="340"
                  className="stroke-stone-300 dark:stroke-slate-700"
                  strokeWidth="1.2"
                />

                <circle
                  cx={cx}
                  cy={cy}
                  r={R}
                  fill="none"
                  className="stroke-stone-300 dark:stroke-slate-600"
                  strokeWidth="1.8"
                />

                {/* Geometric constraint line */}
                {eqType === 'sin' && (
                  <line
                    x1="26"
                    y1={cy - k * R}
                    x2="334"
                    y2={cy - k * R}
                    className="stroke-rose-500/80 dark:stroke-rose-400/80"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                )}

                {eqType === 'cos' && (
                  <line
                    x1={cx + k * R}
                    y1="26"
                    x2={cx + k * R}
                    y2="334"
                    className="stroke-sky-500/80 dark:stroke-sky-400/80"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                  />
                )}

                {eqType === 'tan' && (
                  <>
                    {/* Tangent vertical line x = 1 */}
                    <line
                      x1={cx + R}
                      y1="24"
                      x2={cx + R}
                      y2="336"
                      className="stroke-stone-400/60 dark:stroke-slate-600"
                      strokeWidth="1.4"
                      strokeDasharray="3 3"
                    />
                    {/* Line through origin with slope k */}
                    <line
                      x1={polarToSvg(cx, cy, R + 22, Math.atan(k) * RAD_TO_DEG + 180).x}
                      y1={polarToSvg(cx, cy, R + 22, Math.atan(k) * RAD_TO_DEG + 180).y}
                      x2={polarToSvg(cx, cy, R + 22, Math.atan(k) * RAD_TO_DEG).x}
                      y2={polarToSvg(cx, cy, R + 22, Math.atan(k) * RAD_TO_DEG).y}
                      className="stroke-amber-600/80 dark:stroke-amber-400/80"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                  </>
                )}

                {/* Solution rays and points */}
                {solutions.map((deg, idx) => {
                  const pt = polarToSvg(cx, cy, R, deg);
                  const lbl = polarToSvg(cx, cy, R + 22, deg);
                  return (
                    <g key={`${deg}-${idx}`}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={pt.x}
                        y2={pt.y}
                        className="stroke-[#1c2b8c] dark:stroke-[#7c93ff]"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="6"
                        className="fill-[#1c2b8c] dark:fill-[#7c93ff] stroke-white dark:stroke-slate-900"
                        strokeWidth="2"
                      />
                      <text
                        x={lbl.x}
                        y={lbl.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="fill-[#1c2b8c] dark:fill-[#c7d2fe] text-[11px] font-semibold font-mono-math"
                      >
                        {Math.round(deg * 10) / 10}°
                      </text>
                    </g>
                  );
                })}

                <circle cx={cx} cy={cy} r="3.2" className="fill-stone-700 dark:fill-slate-200" />
              </svg>
            </div>
          </div>

          {/* 3 summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                Valor k
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-stone-900 dark:text-slate-100">
                {formatDecimal(k, 3)}
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                Ángulo principal
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                {formatDecimal(principalDeg, 1)}°
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                Soluciones en [0°, 360°)
              </div>
              <div className="mt-1 font-mono-math text-sm font-semibold text-emerald-700 dark:text-emerald-400 leading-snug">
                {solutions.map((s) => `${Math.round(s * 10) / 10}°`).join(', ')}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: controls */}
        <div className="lg:col-span-5 rounded-xl bg-[#1c2b8c]/[0.05] dark:bg-[#1c2b8c]/[0.20] border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 p-5 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Explorador de ecuaciones
            </h3>
            <button
              type="button"
              onClick={() => {
                setEqType('sin');
                setK(0.5);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-600 dark:text-slate-300 hover:text-[#1c2b8c] dark:hover:text-white rounded-lg hover:bg-white/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>

          {/* Equation family selector */}
          <div>
            <div className="text-xs font-medium text-stone-600 dark:text-slate-300 mb-2">
              Tipo de ecuación
            </div>
            <div className="grid grid-cols-2 gap-2">
              {EQ_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectEq(opt.id)}
                  className={`py-2 px-3 text-xs font-mono-math font-medium rounded-lg border transition-colors cursor-pointer ${
                    eqType === opt.id
                      ? 'bg-[#1c2b8c] text-white border-[#1c2b8c] dark:bg-[#384dd1] dark:border-[#7c93ff]'
                      : 'bg-white/80 dark:bg-slate-900/70 text-stone-700 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Parameter k slider */}
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="slider-eq-k" className="font-medium text-stone-800 dark:text-slate-200">
                Parámetro k
              </label>
              <span className="font-mono-math font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                k = {formatDecimal(k, 3)}
              </span>
            </div>
            <input
              id="slider-eq-k"
              type="range"
              min={currentOpt.min}
              max={currentOpt.max}
              step={currentOpt.step}
              value={k}
              onChange={(e) => setK(Number(e.target.value))}
              className="trig-slider w-full"
            />
          </div>

          {/* Exact k presets */}
          <div>
            <div className="text-xs font-medium text-stone-600 dark:text-slate-300 mb-2">
              Valores notables de k
            </div>
            <div className="grid grid-cols-4 gap-2">
              {currentOpt.presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setK(p.k)}
                  className={`py-1.5 text-xs font-mono-math font-medium rounded-lg border transition-colors cursor-pointer ${
                    Math.abs(k - p.k) < 0.015
                      ? 'bg-[#1c2b8c] text-white border-[#1c2b8c] dark:bg-[#384dd1] dark:border-[#7c93ff]'
                      : 'bg-white/80 dark:bg-slate-900/70 text-stone-700 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live arc function & general solution */}
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 text-center space-y-2 text-xs">
            <div className="text-stone-500 dark:text-slate-400">Despeje con función arco</div>
            <MathFormula tex={arcTex} display />
            <div className="pt-2 border-t border-stone-100 dark:border-slate-800 text-stone-500 dark:text-slate-400">
              Familia de soluciones
            </div>
            <MathFormula tex={generalTex} display />
          </div>
        </div>
      </div>
    </div>
  );
}
