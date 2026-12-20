import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathFormula } from '../MathFormula';
import {
  DEG_TO_RAD,
  exactTrigTex,
  formatDecimal,
  formatRadiansTex,
  normalizeAngle360,
} from '../../utils/mathEval';

interface SumDiffLabProps {
  mode: 'suma' | 'resta';
}

function polarToSvg(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = angleDeg * DEG_TO_RAD;
  return {
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const delta = endDeg - startDeg;
  if (Math.abs(delta) < 0.5) return '';
  const clampedDelta = Math.abs(delta) >= 360 ? 359.9 * Math.sign(delta) : delta;
  const start = polarToSvg(cx, cy, r, startDeg);
  const end = polarToSvg(cx, cy, r, startDeg + clampedDelta);
  const largeArc = Math.abs(clampedDelta) > 180 ? 1 : 0;
  // In SVG, y increases downward, so counter-clockwise math angle uses sweep=0
  const sweep = clampedDelta >= 0 ? 0 : 1;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

const PRESETS_SUMA = [
  { label: '45° + 30°', a: 45, b: 30 },
  { label: '60° + 45°', a: 60, b: 45 },
  { label: '90° + 30°', a: 90, b: 30 },
  { label: '120° + 45°', a: 120, b: 45 },
];

const PRESETS_RESTA = [
  { label: '45° − 30°', a: 45, b: 30 },
  { label: '60° − 45°', a: 60, b: 45 },
  { label: '120° − 45°', a: 120, b: 45 },
  { label: '135° − 60°', a: 135, b: 60 },
];

export function SumDiffLab({ mode }: SumDiffLabProps) {
  const isSum = mode === 'suma';
  const defaultA = isSum ? 45 : 45;
  const defaultB = isSum ? 30 : 30;

  const [alpha, setAlpha] = useState(defaultA);
  const [beta, setBeta] = useState(defaultB);
  const [focusRatio, setFocusRatio] = useState<'sin' | 'cos' | 'tan'>('sin');

  const resultDeg = isSum ? alpha + beta : alpha - beta;
  const normRes = normalizeAngle360(resultDeg);

  const radA = alpha * DEG_TO_RAD;
  const radB = beta * DEG_TO_RAD;
  const radRes = resultDeg * DEG_TO_RAD;

  const sinRes = Math.sin(radRes);
  const cosRes = Math.cos(radRes);
  const tanRes = Math.abs(cosRes) < 1e-6 ? Infinity : Math.tan(radRes);

  const naiveSin = isSum ? Math.sin(radA) + Math.sin(radB) : Math.sin(radA) - Math.sin(radB);

  const exactSin = exactTrigTex('sin', resultDeg);
  const exactCos = exactTrigTex('cos', resultDeg);
  const exactTan = exactTrigTex('tan', resultDeg);

  const cx = 180;
  const cy = 180;
  const R = 128;

  const ptAlpha = polarToSvg(cx, cy, R, alpha);
  const ptResult = polarToSvg(cx, cy, R, resultDeg);
  const ptResultCos = { x: ptResult.x, y: cy };

  const arcAlpha = describeArc(cx, cy, 42, 0, alpha);
  const arcBeta = describeArc(cx, cy, 58, alpha, resultDeg);
  const arcResult = describeArc(cx, cy, 26, 0, resultDeg);

  const labelAlpha = polarToSvg(cx, cy, 50, alpha / 2);
  const labelBeta = polarToSvg(cx, cy, 71, alpha + (isSum ? beta : -beta) / 2);

  const opSymbol = isSum ? '+' : '-';
  const signDisplay = isSum ? '+' : '−';

  const activeFormulaTex =
    focusRatio === 'sin'
      ? `\\operatorname{sen}(${alpha}^\\circ ${opSymbol} ${beta}^\\circ) = \\operatorname{sen}${alpha}^\\circ\\cos ${beta}^\\circ ${opSymbol} \\cos ${alpha}^\\circ\\operatorname{sen}${beta}^\\circ`
      : focusRatio === 'cos'
      ? `\\cos(${alpha}^\\circ ${opSymbol} ${beta}^\\circ) = \\cos ${alpha}^\\circ\\cos ${beta}^\\circ ${isSum ? '-' : '+'} \\operatorname{sen}${alpha}^\\circ\\operatorname{sen}${beta}^\\circ`
      : `\\operatorname{tg}(${alpha}^\\circ ${opSymbol} ${beta}^\\circ) = \\dfrac{\\operatorname{tg}${alpha}^\\circ ${opSymbol} \\operatorname{tg}${beta}^\\circ}{1 ${isSum ? '-' : '+'} \\operatorname{tg}${alpha}^\\circ\\operatorname{tg}${beta}^\\circ}`;

  const presets = isSum ? PRESETS_SUMA : PRESETS_RESTA;

  return (
    <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.14] p-5 sm:p-8 shadow-sm transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left column: SVG visualization + 3 summary cards */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm transition-colors duration-300">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-stone-500 dark:text-slate-400">
              <span className="font-medium text-stone-700 dark:text-slate-200">
                Circunferencia goniométrica interactiva
              </span>
              <div className="flex items-center gap-3 font-mono-math">
                <span className="text-amber-700 dark:text-amber-400">α = {alpha}°</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 dark:text-emerald-400">
                  {signDisplay}β = {isSum ? '+' : '−'}
                  {beta}°
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                  α {signDisplay} β = {resultDeg}°
                </span>
              </div>
            </div>

            <div className="w-full max-w-[360px] mx-auto">
              <svg
                viewBox="0 0 360 360"
                className="w-full h-auto select-none"
                role="img"
                aria-label={`Circunferencia goniométrica mostrando los ángulos ${alpha} grados, ${beta} grados y su resultado ${resultDeg} grados`}
              >
                {/* Subtle grid lines */}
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

                {/* Unit circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={R}
                  fill="none"
                  className="stroke-stone-300 dark:stroke-slate-600"
                  strokeWidth="1.8"
                />

                {/* Axis labels */}
                <text
                  x="332"
                  y={cy - 8}
                  textAnchor="end"
                  className="fill-stone-400 dark:fill-slate-500 text-[11px] font-mono-math"
                >
                  cos (1, 0)
                </text>
                <text
                  x={cx + 8}
                  y="32"
                  className="fill-stone-400 dark:fill-slate-500 text-[11px] font-mono-math"
                >
                  sen (0, 1)
                </text>

                {/* Arcs */}
                {arcAlpha && (
                  <path
                    d={arcAlpha}
                    fill="none"
                    className="stroke-amber-600 dark:stroke-amber-400"
                    strokeWidth="2.4"
                  />
                )}
                {arcBeta && (
                  <path
                    d={arcBeta}
                    fill="none"
                    className="stroke-emerald-600 dark:stroke-emerald-400"
                    strokeWidth="2.4"
                    strokeDasharray="4 3"
                  />
                )}
                {arcResult && (
                  <path
                    d={arcResult}
                    fill="none"
                    className="stroke-[#1c2b8c] dark:stroke-[#7c93ff]"
                    strokeWidth="2.6"
                  />
                )}

                {/* Cosine & Sine projections of result angle */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={ptResultCos.x}
                  y2={ptResultCos.y}
                  className="stroke-sky-600 dark:stroke-sky-400"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <line
                  x1={ptResult.x}
                  y1={cy}
                  x2={ptResult.x}
                  y2={ptResult.y}
                  className="stroke-rose-600 dark:stroke-rose-400"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* Dashed guide to Y axis */}
                <line
                  x1={cx}
                  y1={ptResult.y}
                  x2={ptResult.x}
                  y2={ptResult.y}
                  className="stroke-rose-400/50 dark:stroke-rose-400/40"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />

                {/* Ray for alpha */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={ptAlpha.x}
                  y2={ptAlpha.y}
                  className="stroke-amber-600/75 dark:stroke-amber-400/75"
                  strokeWidth="1.8"
                  strokeDasharray="5 3"
                />
                <circle
                  cx={ptAlpha.x}
                  cy={ptAlpha.y}
                  r="4.5"
                  className="fill-amber-600 dark:fill-amber-400"
                />

                {/* Ray for result alpha ± beta */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={ptResult.x}
                  y2={ptResult.y}
                  className="stroke-[#1c2b8c] dark:stroke-[#7c93ff]"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle
                  cx={ptResult.x}
                  cy={ptResult.y}
                  r="6"
                  className="fill-[#1c2b8c] dark:fill-[#7c93ff] stroke-white dark:stroke-slate-900"
                  strokeWidth="2"
                />

                {/* Origin */}
                <circle
                  cx={cx}
                  cy={cy}
                  r="3.2"
                  className="fill-stone-700 dark:fill-slate-200"
                />

                {/* Angle labels */}
                {alpha >= 12 && (
                  <text
                    x={labelAlpha.x}
                    y={labelAlpha.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-amber-700 dark:fill-amber-300 text-[12px] font-semibold font-mono-math"
                  >
                    α
                  </text>
                )}
                {beta >= 12 && (
                  <text
                    x={labelBeta.x}
                    y={labelBeta.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    className="fill-emerald-700 dark:fill-emerald-300 text-[12px] font-semibold font-mono-math"
                  >
                    {isSum ? '+β' : '−β'}
                  </text>
                )}
              </svg>
            </div>

            {/* Subtle legend */}
            <div className="mt-2 pt-3 border-t border-stone-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
              <div className="flex items-center gap-4">
                <span className="text-rose-600 dark:text-rose-400 font-medium">
                  Segmento vertical: sen(α {signDisplay} β)
                </span>
                <span className="text-sky-600 dark:text-sky-400 font-medium">
                  Horizontal: cos(α {signDisplay} β)
                </span>
              </div>
              <span className="font-mono-math">
                <MathFormula tex={formatRadiansTex(resultDeg)} /> rad
              </span>
            </div>
          </div>

          {/* 3 live summary boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                sen({resultDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-rose-700 dark:text-rose-400">
                {formatDecimal(sinRes)}
              </div>
              {exactSin && (
                <div className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
                  Exacto: <MathFormula tex={exactSin} />
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                cos({resultDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-sky-700 dark:text-sky-400">
                {formatDecimal(cosRes)}
              </div>
              {exactCos && (
                <div className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
                  Exacto: <MathFormula tex={exactCos} />
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                tg({resultDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                {Number.isFinite(tanRes) ? formatDecimal(tanRes) : 'No existe'}
              </div>
              {exactTan && (
                <div className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
                  Exacto: <MathFormula tex={exactTan} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: Control panel */}
        <div className="lg:col-span-5 rounded-xl bg-[#1c2b8c]/[0.05] dark:bg-[#1c2b8c]/[0.20] border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 p-5 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Controles del laboratorio
            </h3>
            <button
              type="button"
              onClick={() => {
                setAlpha(defaultA);
                setBeta(defaultB);
                setFocusRatio('sin');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-600 dark:text-slate-300 hover:text-[#1c2b8c] dark:hover:text-white rounded-lg hover:bg-white/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
              title="Reiniciar ángulos"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>

          {/* Sliders */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label htmlFor={`slider-alpha-${mode}`} className="font-medium text-stone-800 dark:text-slate-200">
                  Ángulo α
                </label>
                <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-400">
                  {alpha}° (<MathFormula tex={formatRadiansTex(alpha)} />)
                </span>
              </div>
              <input
                id={`slider-alpha-${mode}`}
                type="range"
                min={0}
                max={360}
                step={5}
                value={alpha}
                onChange={(e) => setAlpha(Number(e.target.value))}
                className="trig-slider w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-1.5">
                <label htmlFor={`slider-beta-${mode}`} className="font-medium text-stone-800 dark:text-slate-200">
                  Ángulo β
                </label>
                <span className="font-mono-math font-semibold text-emerald-700 dark:text-emerald-400">
                  {beta}° (<MathFormula tex={formatRadiansTex(beta)} />)
                </span>
              </div>
              <input
                id={`slider-beta-${mode}`}
                type="range"
                min={0}
                max={180}
                step={5}
                value={beta}
                onChange={(e) => setBeta(Number(e.target.value))}
                className="trig-slider w-full"
              />
            </div>
          </div>

          {/* Quick presets */}
          <div>
            <div className="text-xs font-medium text-stone-600 dark:text-slate-300 mb-2">
              Combinaciones notables
            </div>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((p) => {
                const active = alpha === p.a && beta === p.b;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setAlpha(p.a);
                      setBeta(p.b);
                    }}
                    className={`px-3 py-2 text-xs font-mono-math font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1c2b8c] text-white border-[#1c2b8c] dark:bg-[#384dd1] dark:border-[#7c93ff]'
                        : 'bg-white/80 dark:bg-slate-900/70 text-stone-700 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ratio formula selector */}
          <div>
            <div className="text-xs font-medium text-stone-600 dark:text-slate-300 mb-2">
              Fórmula desarrollada en tiempo real
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-slate-900/80 mb-3">
              {(['sin', 'cos', 'tan'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setFocusRatio(r)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    focusRatio === r
                      ? 'bg-white dark:bg-slate-800 text-[#1c2b8c] dark:text-[#99acff] shadow-sm'
                      : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
                  }`}
                >
                  {r === 'sin' ? 'Seno' : r === 'cos' ? 'Coseno' : 'Tangente'}
                </button>
              ))}
            </div>

            <div className="rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3 text-center text-sm">
              <MathFormula tex={activeFormulaTex} display />
              <div className="mt-1 font-mono-math text-xs text-stone-500 dark:text-slate-400">
                Ángulo equivalente en [0°, 360°): {normRes}°
              </div>
            </div>
          </div>

          {/* Live misconception checker */}
          <div className="rounded-lg bg-white/75 dark:bg-slate-900/60 border border-stone-200/90 dark:border-slate-800 p-3 text-xs text-stone-600 dark:text-slate-300">
            <div className="font-semibold text-stone-800 dark:text-slate-100 mb-1">
              Comprobación de no linealidad
            </div>
            <div className="flex items-center justify-between font-mono-math">
              <span>
                sen({alpha}° {signDisplay} {beta}°) = {formatDecimal(sinRes, 3)}
              </span>
              <span className="text-stone-400">vs</span>
              <span>
                sen {alpha}° {signDisplay} sen {beta}° = {formatDecimal(naiveSin, 3)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
