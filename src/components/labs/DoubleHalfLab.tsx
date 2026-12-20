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

interface DoubleHalfLabProps {
  mode: 'doble' | 'mitad';
}

function polarToSvg(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = angleDeg * DEG_TO_RAD;
  return {
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, endDeg: number): string {
  const norm = normalizeAngle360(endDeg);
  if (norm < 0.5) return '';
  const clamped = norm >= 360 ? 359.9 : norm;
  const start = polarToSvg(cx, cy, r, 0);
  const end = polarToSvg(cx, cy, r, clamped);
  const largeArc = clamped > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function quadrantLabel(deg: number): string {
  const n = normalizeAngle360(deg);
  if (n === 0 || n === 90 || n === 180 || n === 270) return 'Eje coordenado';
  if (n < 90) return 'I cuadrante';
  if (n < 180) return 'II cuadrante';
  if (n < 270) return 'III cuadrante';
  return 'IV cuadrante';
}

export function DoubleHalfLab({ mode }: DoubleHalfLabProps) {
  const isDouble = mode === 'doble';
  const defaultAlpha = isDouble ? 30 : 210;
  const [alpha, setAlpha] = useState(defaultAlpha);

  const targetDeg = isDouble ? alpha * 2 : alpha / 2;
  const normTarget = normalizeAngle360(targetDeg);

  const radAlpha = alpha * DEG_TO_RAD;
  const radTarget = targetDeg * DEG_TO_RAD;

  const sinTarget = Math.sin(radTarget);
  const cosTarget = Math.cos(radTarget);
  const tanTarget = Math.abs(cosTarget) < 1e-6 ? Infinity : Math.tan(radTarget);

  const exactSin = exactTrigTex('sin', targetDeg);
  const exactCos = exactTrigTex('cos', targetDeg);
  const exactTan = exactTrigTex('tan', targetDeg);

  const cx = 180;
  const cy = 180;
  const R = 128;

  const ptAlpha = polarToSvg(cx, cy, R, alpha);
  const ptTarget = polarToSvg(cx, cy, R, targetDeg);

  const arcAlpha = describeArc(cx, cy, 48, alpha);
  const arcTarget = describeArc(cx, cy, 28, targetDeg);

  const presets = isDouble ? [15, 30, 45, 60, 120, 150] : [45, 60, 120, 210, 240, 300];

  const signSin = sinTarget >= -1e-9 ? '+' : '-';
  const signCos = cosTarget >= -1e-9 ? '+' : '-';

  const liveFormulaTex = isDouble
    ? `\\operatorname{sen}(${targetDeg}^\\circ) = 2\\operatorname{sen}(${alpha}^\\circ)\\cos(${alpha}^\\circ) = ${formatDecimal(sinTarget)}`
    : `\\cos\\left(\\dfrac{${alpha}^\\circ}{2}\\right) = ${signCos}\\sqrt{\\dfrac{1 + (${formatDecimal(Math.cos(radAlpha), 3)})}{2}} = ${formatDecimal(cosTarget)}`;

  return (
    <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.14] p-5 sm:p-8 shadow-sm transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left column */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-stone-500 dark:text-slate-400">
              <span className="font-medium text-stone-700 dark:text-slate-200">
                {isDouble ? 'Comparativa geométrica α y 2α' : 'Bisección geométrica α y α/2'}
              </span>
              <div className="flex items-center gap-3 font-mono-math">
                <span className="text-amber-700 dark:text-amber-400">α = {alpha}°</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                  {isDouble ? '2α' : 'α/2'} = {targetDeg}°
                </span>
              </div>
            </div>

            <div className="w-full max-w-[360px] mx-auto">
              <svg
                viewBox="0 0 360 360"
                className="w-full h-auto select-none"
                role="img"
                aria-label={`Circunferencia goniométrica comparando ${alpha} grados y ${targetDeg} grados`}
              >
                {/* Quadrant shading for half-angle target */}
                {!isDouble && (
                  <path
                    d={`M ${cx} ${cy} L ${cx + R} ${cy} A ${R} ${R} 0 ${targetDeg > 180 ? 1 : 0} 0 ${ptTarget.x.toFixed(2)} ${ptTarget.y.toFixed(2)} Z`}
                    className="fill-[#1c2b8c]/[0.08] dark:fill-[#7c93ff]/[0.12]"
                  />
                )}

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

                {/* Quadrant labels */}
                <text x="275" y="75" className="fill-stone-400/70 dark:fill-slate-600 text-[11px] font-mono-math">I C</text>
                <text x="68" y="75" className="fill-stone-400/70 dark:fill-slate-600 text-[11px] font-mono-math">II C</text>
                <text x="64" y="295" className="fill-stone-400/70 dark:fill-slate-600 text-[11px] font-mono-math">III C</text>
                <text x="270" y="295" className="fill-stone-400/70 dark:fill-slate-600 text-[11px] font-mono-math">IV C</text>

                {arcAlpha && (
                  <path
                    d={arcAlpha}
                    fill="none"
                    className="stroke-amber-600 dark:stroke-amber-400"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                  />
                )}
                {arcTarget && (
                  <path
                    d={arcTarget}
                    fill="none"
                    className="stroke-[#1c2b8c] dark:stroke-[#7c93ff]"
                    strokeWidth="2.8"
                  />
                )}

                {/* Projections for target angle */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={ptTarget.x}
                  y2={cy}
                  className="stroke-sky-600 dark:stroke-sky-400"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <line
                  x1={ptTarget.x}
                  y1={cy}
                  x2={ptTarget.x}
                  y2={ptTarget.y}
                  className="stroke-rose-600 dark:stroke-rose-400"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* Original angle alpha ray */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={ptAlpha.x}
                  y2={ptAlpha.y}
                  className="stroke-amber-600/80 dark:stroke-amber-400/80"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                <circle
                  cx={ptAlpha.x}
                  cy={ptAlpha.y}
                  r="4.5"
                  className="fill-amber-600 dark:fill-amber-400"
                />

                {/* Target angle ray */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={ptTarget.x}
                  y2={ptTarget.y}
                  className="stroke-[#1c2b8c] dark:stroke-[#7c93ff]"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle
                  cx={ptTarget.x}
                  cy={ptTarget.y}
                  r="6"
                  className="fill-[#1c2b8c] dark:fill-[#7c93ff] stroke-white dark:stroke-slate-900"
                  strokeWidth="2"
                />

                <circle cx={cx} cy={cy} r="3.2" className="fill-stone-700 dark:fill-slate-200" />
              </svg>
            </div>

            <div className="mt-2 pt-3 border-t border-stone-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
              <span>
                Cuadrante de {isDouble ? '2α' : 'α/2'}:{' '}
                <strong className="text-stone-800 dark:text-slate-200">
                  {quadrantLabel(normTarget)}
                </strong>
              </span>
              <span className="font-mono-math">
                {isDouble ? '2α' : 'α/2'} = <MathFormula tex={formatRadiansTex(targetDeg)} /> rad
              </span>
            </div>
          </div>

          {/* 3 summary cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                sen({targetDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-rose-700 dark:text-rose-400">
                {formatDecimal(sinTarget)}
              </div>
              {exactSin && (
                <div className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
                  Exacto: <MathFormula tex={exactSin} />
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                cos({targetDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-sky-700 dark:text-sky-400">
                {formatDecimal(cosTarget)}
              </div>
              {exactCos && (
                <div className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
                  Exacto: <MathFormula tex={exactCos} />
                </div>
              )}
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                tg({targetDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                {Number.isFinite(tanTarget) ? formatDecimal(tanTarget) : 'No existe'}
              </div>
              {exactTan && (
                <div className="mt-0.5 text-xs text-stone-600 dark:text-slate-300">
                  Exacto: <MathFormula tex={exactTan} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right column: controls */}
        <div className="lg:col-span-5 rounded-xl bg-[#1c2b8c]/[0.05] dark:bg-[#1c2b8c]/[0.20] border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 p-5 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              {isDouble ? 'Ajuste de α → 2α' : 'Ajuste de α → α/2'}
            </h3>
            <button
              type="button"
              onClick={() => setAlpha(defaultAlpha)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-600 dark:text-slate-300 hover:text-[#1c2b8c] dark:hover:text-white rounded-lg hover:bg-white/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor={`slider-dh-${mode}`} className="font-medium text-stone-800 dark:text-slate-200">
                Ángulo original α
              </label>
              <span className="font-mono-math font-semibold text-amber-700 dark:text-amber-400">
                {alpha}° (<MathFormula tex={formatRadiansTex(alpha)} />)
              </span>
            </div>
            <input
              id={`slider-dh-${mode}`}
              type="range"
              min={0}
              max={360}
              step={5}
              value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))}
              className="trig-slider w-full"
            />
            <div className="mt-1 flex justify-between text-[11px] font-mono-math text-stone-500 dark:text-slate-400">
              <span>0°</span>
              <span>90°</span>
              <span>180°</span>
              <span>270°</span>
              <span>360°</span>
            </div>
          </div>

          {/* Preset angles */}
          <div>
            <div className="text-xs font-medium text-stone-600 dark:text-slate-300 mb-2">
              Ángulos notables de prueba
            </div>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setAlpha(deg)}
                  className={`py-2 text-xs font-mono-math font-medium rounded-lg border transition-colors cursor-pointer ${
                    alpha === deg
                      ? 'bg-[#1c2b8c] text-white border-[#1c2b8c] dark:bg-[#384dd1] dark:border-[#7c93ff]'
                      : 'bg-white/80 dark:bg-slate-900/70 text-stone-700 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                  }`}
                >
                  α = {deg}°
                </button>
              ))}
            </div>
          </div>

          {/* Original vs transformed readout */}
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-stone-600 dark:text-slate-300 font-mono-math">
              <span>sen({alpha}°) = {formatDecimal(Math.sin(radAlpha), 3)}</span>
              <span>cos({alpha}°) = {formatDecimal(Math.cos(radAlpha), 3)}</span>
            </div>
            <div className="pt-2 border-t border-stone-100 dark:border-slate-800 text-center">
              <MathFormula tex={liveFormulaTex} display />
            </div>
          </div>

          {/* Quadrant sign helper */}
          <div className="rounded-lg bg-white/75 dark:bg-slate-900/60 border border-stone-200/90 dark:border-slate-800 p-3 text-xs text-stone-600 dark:text-slate-300">
            {isDouble ? (
              <div className="space-y-1">
                <div className="font-semibold text-stone-800 dark:text-slate-100">
                  Verificación de las 3 formas de cos(2α)
                </div>
                <div className="font-mono-math text-[11px] flex flex-wrap justify-between gap-1">
                  <span>cos²α − sen²α = {formatDecimal(Math.cos(radAlpha) ** 2 - Math.sin(radAlpha) ** 2, 3)}</span>
                  <span>1 − 2sen²α = {formatDecimal(1 - 2 * Math.sin(radAlpha) ** 2, 3)}</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="font-semibold text-stone-800 dark:text-slate-100">
                  Elección del signo ± para α/2 = {targetDeg}°
                </div>
                <div>
                  Al caer en <strong>{quadrantLabel(normTarget)}</strong>, el seno toma signo{' '}
                  <strong className="font-mono-math">({signSin})</strong> y el coseno toma signo{' '}
                  <strong className="font-mono-math">({signCos})</strong>.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
