import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { MathFormula } from '../MathFormula';
import { DEG_TO_RAD, formatDecimal, formatRadiansTex } from '../../utils/mathEval';

interface IdentityDemo {
  id: string;
  label: string;
  lhsTex: string;
  rhsTex: string;
  lhsFn: (xRad: number) => number;
  rhsFn: (xRad: number) => number;
  yRange: [number, number];
  proofTex: string;
}

const IDENTITY_DEMOS: IdentityDemo[] = [
  {
    id: 'fundamental',
    label: 'Relación fundamental',
    lhsTex: '\\operatorname{sen}^2 x + \\cos^2 x',
    rhsTex: '1',
    lhsFn: (x) => Math.sin(x) ** 2 + Math.cos(x) ** 2,
    rhsFn: () => 1,
    yRange: [-1.5, 1.8],
    proofTex: '\\text{En la circunferencia unidad: } x^2 + y^2 = 1 \\implies \\cos^2 x + \\operatorname{sen}^2 x = 1',
  },
  {
    id: 'sen2x',
    label: 'Seno del ángulo doble',
    lhsTex: '\\dfrac{2\\operatorname{tg} x}{1 + \\operatorname{tg}^2 x}',
    rhsTex: '\\operatorname{sen}(2x)',
    lhsFn: (x) => {
      const c = Math.cos(x);
      if (Math.abs(c) < 1e-4) return 0;
      const t = Math.tan(x);
      return (2 * t) / (1 + t * t);
    },
    rhsFn: (x) => Math.sin(2 * x),
    yRange: [-1.4, 1.4],
    proofTex: '\\dfrac{2\\frac{\\operatorname{sen} x}{\\cos x}}{\\frac{1}{\\cos^2 x}} = 2\\operatorname{sen} x\\cos x = \\operatorname{sen}(2x)',
  },
  {
    id: 'cos4',
    label: 'Cuartas potencias',
    lhsTex: '\\cos^4 x - \\operatorname{sen}^4 x',
    rhsTex: '\\cos(2x)',
    lhsFn: (x) => Math.cos(x) ** 4 - Math.sin(x) ** 4,
    rhsFn: (x) => Math.cos(2 * x),
    yRange: [-1.4, 1.4],
    proofTex: '(\\cos^2 x + \\operatorname{sen}^2 x)(\\cos^2 x - \\operatorname{sen}^2 x) = 1\\cdot\\cos(2x)',
  },
  {
    id: 'power-red',
    label: 'Reducción de potencia',
    lhsTex: '\\dfrac{1 - \\cos(2x)}{2}',
    rhsTex: '\\operatorname{sen}^2 x',
    lhsFn: (x) => (1 - Math.cos(2 * x)) / 2,
    rhsFn: (x) => Math.sin(x) ** 2,
    yRange: [-0.4, 1.4],
    proofTex: '\\cos(2x) = 1 - 2\\operatorname{sen}^2 x \\implies \\operatorname{sen}^2 x = \\dfrac{1 - \\cos(2x)}{2}',
  },
  {
    id: 'binomio',
    label: 'Cuadrado de la suma',
    lhsTex: '(\\operatorname{sen} x + \\cos x)^2',
    rhsTex: '1 + \\operatorname{sen}(2x)',
    lhsFn: (x) => (Math.sin(x) + Math.cos(x)) ** 2,
    rhsFn: (x) => 1 + Math.sin(2 * x),
    yRange: [-0.4, 2.4],
    proofTex: '\\operatorname{sen}^2 x + 2\\operatorname{sen} x\\cos x + \\cos^2 x = 1 + \\operatorname{sen}(2x)',
  },
];

export function IdentitiesLab() {
  const [selectedId, setSelectedId] = useState<string>(IDENTITY_DEMOS[1].id);
  const [angleDeg, setAngleDeg] = useState<number>(35);

  const demo = IDENTITY_DEMOS.find((d) => d.id === selectedId) ?? IDENTITY_DEMOS[0];

  const W = 440;
  const H = 250;
  const padL = 42;
  const padR = 18;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const [yMin, yMax] = demo.yRange;

  const toX = (deg: number) => padL + (deg / 360) * plotW;
  const toY = (val: number) => padT + ((yMax - val) / (yMax - yMin)) * plotH;

  const { lhsPath, rhsPath } = useMemo(() => {
    const ptsL: string[] = [];
    const ptsR: string[] = [];
    for (let d = 0; d <= 360; d += 3) {
      const r = d * DEG_TO_RAD;
      const x = toX(d);
      const yL = toY(demo.lhsFn(r));
      const yR = toY(demo.rhsFn(r));
      ptsL.push(`${d === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yL.toFixed(1)}`);
      ptsR.push(`${d === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yR.toFixed(1)}`);
    }
    return { lhsPath: ptsL.join(' '), rhsPath: ptsR.join(' ') };
  }, [demo]);

  const xRad = angleDeg * DEG_TO_RAD;
  const lhsVal = demo.lhsFn(xRad);
  const rhsVal = demo.rhsFn(xRad);
  const diffVal = Math.abs(lhsVal - rhsVal);

  const curX = toX(angleDeg);
  const curY = toY(lhsVal);
  const zeroY = toY(0);

  return (
    <div className="rounded-2xl border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 bg-[#1c2b8c]/[0.035] dark:bg-[#1c2b8c]/[0.14] p-5 sm:p-8 shadow-sm transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left column: Dual-curve SVG verifier */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-stone-500 dark:text-slate-400">
              <span className="font-medium text-stone-700 dark:text-slate-200">
                Superposición gráfica de ambos miembros en [0°, 360°]
              </span>
              <span className="font-mono-math text-[#1c2b8c] dark:text-[#99acff] font-semibold">
                x = {angleDeg}°
              </span>
            </div>

            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-auto select-none"
              role="img"
              aria-label={`Gráfica comparando ambos miembros de la identidad ${demo.label}`}
            >
              {/* Horizontal reference lines */}
              {[-1, 0, 1, 2]
                .filter((v) => v >= yMin && v <= yMax)
                .map((v) => (
                  <g key={v}>
                    <line
                      x1={padL}
                      y1={toY(v)}
                      x2={W - padR}
                      y2={toY(v)}
                      className={
                        v === 0
                          ? 'stroke-stone-400 dark:stroke-slate-600'
                          : 'stroke-stone-200 dark:stroke-slate-800'
                      }
                      strokeWidth={v === 0 ? 1.4 : 1}
                      strokeDasharray={v === 0 ? undefined : '3 3'}
                    />
                    <text
                      x={padL - 8}
                      y={toY(v)}
                      textAnchor="end"
                      dominantBaseline="central"
                      className="fill-stone-400 dark:fill-slate-500 text-[10px] font-mono-math"
                    >
                      {v}
                    </text>
                  </g>
                ))}

              {/* Vertical angle ticks */}
              {[0, 90, 180, 270, 360].map((deg) => (
                <g key={deg}>
                  <line
                    x1={toX(deg)}
                    y1={padT}
                    x2={toX(deg)}
                    y2={H - padB}
                    className="stroke-stone-200/80 dark:stroke-slate-800"
                    strokeWidth="1"
                  />
                  <text
                    x={toX(deg)}
                    y={H - padB + 16}
                    textAnchor="middle"
                    className="fill-stone-400 dark:fill-slate-500 text-[10px] font-mono-math"
                  >
                    {deg}°
                  </text>
                </g>
              ))}

              {/* LHS solid thick stroke */}
              <path
                d={lhsPath}
                fill="none"
                className="stroke-[#1c2b8c]/35 dark:stroke-[#7c93ff]/40"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* RHS dashed contrasting stroke directly on top showing exact equivalence */}
              <path
                d={rhsPath}
                fill="none"
                className="stroke-[#1c2b8c] dark:stroke-[#99acff]"
                strokeWidth="2.4"
                strokeDasharray="6 4"
                strokeLinecap="round"
              />

              {/* Vertical cursor for x */}
              <line
                x1={curX}
                y1={zeroY}
                x2={curX}
                y2={curY}
                className="stroke-emerald-600 dark:stroke-emerald-400"
                strokeWidth="1.8"
                strokeDasharray="3 3"
              />

              {/* Interactive synchronized marker */}
              <circle
                cx={curX}
                cy={curY}
                r="6.5"
                className="fill-emerald-600 dark:fill-emerald-400 stroke-white dark:stroke-slate-900"
                strokeWidth="2.2"
              />
            </svg>

            <div className="mt-2 pt-3 border-t border-stone-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-slate-400">
              <span>Ambas curvas coinciden punto a punto en todo su dominio</span>
              <span className="font-mono-math">
                x = <MathFormula tex={formatRadiansTex(angleDeg)} /> rad
              </span>
            </div>
          </div>

          {/* 3 live numerical cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                1.º miembro f({angleDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                {formatDecimal(lhsVal)}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                2.º miembro g({angleDeg}°)
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-[#1c2b8c] dark:text-[#99acff]">
                {formatDecimal(rhsVal)}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 px-4 py-3 shadow-sm">
              <div className="text-xs text-stone-500 dark:text-slate-400">
                Diferencia |f − g|
              </div>
              <div className="mt-1 font-mono-math text-lg font-semibold text-emerald-700 dark:text-emerald-400">
                {formatDecimal(diffVal)}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: controls */}
        <div className="lg:col-span-5 rounded-xl bg-[#1c2b8c]/[0.05] dark:bg-[#1c2b8c]/[0.20] border border-[#1c2b8c]/15 dark:border-[#7c93ff]/20 p-5 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-stone-900 dark:text-slate-100">
              Verificador de identidades
            </h3>
            <button
              type="button"
              onClick={() => {
                setSelectedId(IDENTITY_DEMOS[1].id);
                setAngleDeg(35);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-stone-600 dark:text-slate-300 hover:text-[#1c2b8c] dark:hover:text-white rounded-lg hover:bg-white/70 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
          </div>

          {/* Identity selector */}
          <div>
            <div className="text-xs font-medium text-stone-600 dark:text-slate-300 mb-2">
              Selecciona una identidad
            </div>
            <div className="flex flex-col gap-1.5">
              {IDENTITY_DEMOS.map((item) => {
                const active = item.id === demo.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-[#1c2b8c] text-white border-[#1c2b8c] dark:bg-[#384dd1] dark:border-[#7c93ff]'
                        : 'bg-white/80 dark:bg-slate-900/70 text-stone-700 dark:text-slate-200 border-stone-200 dark:border-slate-700 hover:border-[#1c2b8c]/50'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Angle slider */}
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <label htmlFor="slider-ident-x" className="font-medium text-stone-800 dark:text-slate-200">
                Ángulo de prueba x
              </label>
              <span className="font-mono-math font-semibold text-emerald-700 dark:text-emerald-400">
                {angleDeg}°
              </span>
            </div>
            <input
              id="slider-ident-x"
              type="range"
              min={0}
              max={360}
              step={5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="trig-slider w-full"
            />
          </div>

          {/* Active identity & proof */}
          <div className="rounded-lg bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-3.5 text-center space-y-2">
            <MathFormula tex={`${demo.lhsTex} \\;\\equiv\\; ${demo.rhsTex}`} display />
            <div className="pt-2 border-t border-stone-100 dark:border-slate-800 text-xs text-stone-600 dark:text-slate-300">
              <MathFormula tex={demo.proofTex} display />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
