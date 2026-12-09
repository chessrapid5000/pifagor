import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  computeRightTriangleGeometry,
  formatNumber,
  solvePythagoras,
  UnknownSide,
} from '../utils/pythagoras';

export interface CalculatorPreset {
  target: UnknownSide;
  a: string;
  b: string;
  c: string;
}

interface CalculatorSectionProps {
  externalPreset?: CalculatorPreset | null;
}

const QUICK_PRESETS: { label: string; preset: CalculatorPreset }[] = [
  { label: '3, 4 → c = ?', preset: { target: 'c', a: '3', b: '4', c: '' } },
  { label: 'b = 12, c = 13 → a = ?', preset: { target: 'a', a: '', b: '12', c: '13' } },
  { label: 'a = 8, c = 17 → b = ?', preset: { target: 'b', a: '8', b: '', c: '17' } },
  { label: '4, 6 → ildizli javob', preset: { target: 'c', a: '4', b: '6', c: '' } },
];

export function CalculatorSection({ externalPreset }: CalculatorSectionProps) {
  const [target, setTarget] = useState<UnknownSide>('c');
  const [aVal, setAVal] = useState<string>('3');
  const [bVal, setBVal] = useState<string>('4');
  const [cVal, setCVal] = useState<string>('');

  useEffect(() => {
    if (externalPreset) {
      setTarget(externalPreset.target);
      setAVal(externalPreset.a);
      setBVal(externalPreset.b);
      setCVal(externalPreset.c);
    }
  }, [externalPreset]);

  const outcome = solvePythagoras({
    target,
    a: aVal,
    b: bVal,
    c: cVal,
  });

  const handleSelectTarget = (nextTarget: UnknownSide) => {
    setTarget(nextTarget);
    if (nextTarget === 'c') {
      if (!aVal) setAVal('3');
      if (!bVal) setBVal('4');
      setCVal('');
    } else if (nextTarget === 'a') {
      setAVal('');
      if (!bVal) setBVal('12');
      if (!cVal) setCVal('13');
    } else {
      if (!aVal) setAVal('8');
      setBVal('');
      if (!cVal) setCVal('17');
    }
  };

  const handleReset = () => {
    setTarget('c');
    setAVal('3');
    setBVal('4');
    setCVal('');
  };

  const applyPreset = (p: CalculatorPreset) => {
    setTarget(p.target);
    setAVal(p.a);
    setBVal(p.b);
    setCVal(p.c);
  };

  const previewA = outcome.ok ? outcome.a : 4;
  const previewB = outcome.ok ? outcome.b : 3;
  const geom = computeRightTriangleGeometry(previewA, previewB, {
    originX: 65,
    originY: 205,
    maxWidth: 210,
    maxHeight: 145,
  });

  return (
    <section id="kalkulyator" aria-label="Kalkulyator oynasi" className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-400">
            Interaktiv hisoblagich <span aria-hidden="true">·</span> Ixtiyoriy ikki tomon bo‘yicha
          </p>
          <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Tez Pifagor kalkulyatori
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Topilishi kerak bo‘lgan tomonni tanlang va qolgan ikkita tomon uzunligini kiriting.
            Kalkulyator shartlarni tekshiradi hamda yechish bosqichlarini chiqaradi.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-slate-800 bg-[#0B1020] p-4 sm:p-6 lg:grid-cols-12 lg:p-8">
          {/* Left column: Controls & Inputs */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
            <div>
              <div>
                <span className="block text-xs font-semibold text-slate-300">
                  1. Qaysi tomonni topmoqchisiz?
                </span>
                <div
                  role="radiogroup"
                  aria-label="Topiladigan tomon"
                  className="mt-2 grid grid-cols-1 gap-1.5 rounded-xl border border-slate-800 bg-[#070B16] p-1 sm:grid-cols-3"
                >
                  {(
                    [
                      { id: 'c', label: 'c (gipotenuza)' },
                      { id: 'a', label: 'a (1-katet)' },
                      { id: 'b', label: 'b (2-katet)' },
                    ] as const
                  ).map((opt) => {
                    const active = target === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => handleSelectTarget(opt.id)}
                        className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                          active
                            ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white'
                            : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300">
                    2. Ma’lum tomonlar qiymatlarini kiriting
                  </span>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Tozalash
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="calc-input-a"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Katet <span className="font-mono-math font-semibold text-cyan-400">a</span>
                    </label>
                    <input
                      id="calc-input-a"
                      type="text"
                      inputMode="decimal"
                      disabled={target === 'a'}
                      value={target === 'a' ? (outcome.ok ? formatNumber(outcome.a, 4) : '—') : aVal}
                      onChange={(e) => setAVal(e.target.value)}
                      placeholder="Masalan: 3"
                      className={`mt-1.5 w-full rounded-lg border px-3 py-2.5 font-mono-math text-sm transition-colors focus:outline-none focus:ring-2 ${
                        target === 'a'
                          ? 'border-cyan-500/40 bg-cyan-500/10 font-semibold text-cyan-200'
                          : !outcome.ok && outcome.field === 'a'
                            ? 'border-rose-500 bg-rose-950/30 text-white focus:ring-rose-500/40'
                            : 'border-slate-700 bg-[#070B16] text-white focus:border-cyan-400 focus:ring-cyan-400/20'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="calc-input-b"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Katet <span className="font-mono-math font-semibold text-fuchsia-400">b</span>
                    </label>
                    <input
                      id="calc-input-b"
                      type="text"
                      inputMode="decimal"
                      disabled={target === 'b'}
                      value={target === 'b' ? (outcome.ok ? formatNumber(outcome.b, 4) : '—') : bVal}
                      onChange={(e) => setBVal(e.target.value)}
                      placeholder="Masalan: 4"
                      className={`mt-1.5 w-full rounded-lg border px-3 py-2.5 font-mono-math text-sm transition-colors focus:outline-none focus:ring-2 ${
                        target === 'b'
                          ? 'border-fuchsia-500/40 bg-fuchsia-500/10 font-semibold text-fuchsia-200'
                          : !outcome.ok && outcome.field === 'b'
                            ? 'border-rose-500 bg-rose-950/30 text-white focus:ring-rose-500/40'
                            : 'border-slate-700 bg-[#070B16] text-white focus:border-cyan-400 focus:ring-cyan-400/20'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="calc-input-c"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Gipotenuza <span className="font-mono-math font-semibold text-white">c</span>
                    </label>
                    <input
                      id="calc-input-c"
                      type="text"
                      inputMode="decimal"
                      disabled={target === 'c'}
                      value={target === 'c' ? (outcome.ok ? formatNumber(outcome.c, 4) : '—') : cVal}
                      onChange={(e) => setCVal(e.target.value)}
                      placeholder="Masalan: 5"
                      className={`mt-1.5 w-full rounded-lg border px-3 py-2.5 font-mono-math text-sm transition-colors focus:outline-none focus:ring-2 ${
                        target === 'c'
                          ? 'border-slate-600 bg-slate-800/70 font-semibold text-white'
                          : !outcome.ok && outcome.field === 'c'
                            ? 'border-rose-500 bg-rose-950/30 text-white focus:ring-rose-500/40'
                            : 'border-slate-700 bg-[#070B16] text-white focus:border-cyan-400 focus:ring-cyan-400/20'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                {!outcome.ok ? (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/35 p-4 text-sm text-rose-100"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-rose-200">Qiymatlarni tekshiring</div>
                      <p className="mt-0.5 text-rose-100/90">{outcome.message}</p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-slate-800 bg-[#070B16] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <span>Hisoblash natijasi</span>
                      </div>
                      {outcome.isPythagoreanTriple && (
                        <span className="font-mono-math text-xs font-medium text-cyan-300">
                          Butun Pifagor uchligi ({formatNumber(outcome.a)}, {formatNumber(outcome.b)},{' '}
                          {formatNumber(outcome.c)})
                        </span>
                      )}
                    </div>

                    <div className="mt-3 font-mono-math text-2xl font-semibold text-white">
                      {outcome.target} ={' '}
                      {outcome.radical && !outcome.radical.isExactInteger
                        ? `${outcome.radical.formatted} ≈ ${formatNumber(outcome.missingValue, 4)}`
                        : formatNumber(outcome.missingValue, 4)}
                    </div>

                    <ol className="mt-4 space-y-2.5 border-t border-slate-800 pt-4">
                      {outcome.steps.map((step, i) => (
                        <li key={i} className="text-sm">
                          <span className="text-xs font-medium text-slate-400">
                            {i + 1}-qadam · {step.title}
                          </span>
                          <div className="mt-0.5 font-mono-math text-sm font-medium text-slate-100">
                            {step.expression}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-4">
              <span className="block text-xs font-medium text-slate-400">
                Tezkor namunalar:
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_PRESETS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => applyPreset(item.preset)}
                    className="rounded-lg border border-slate-700 bg-[#070B16] px-2.5 py-1.5 font-mono-math text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white whitespace-nowrap shrink-0"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Live SVG Diagram */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-800 bg-[#070B16] p-5 lg:col-span-6">
            <div className="flex items-center justify-between text-xs font-medium text-slate-300">
              <span>Proporsional uchburchak chizmasi</span>
              <span className="font-mono-math text-slate-200">
                {outcome.ok ? '∠C = 90°' : 'Kutilmoqda'}
              </span>
            </div>

            <div className="my-4 flex flex-1 items-center justify-center">
              <svg
                viewBox="0 0 340 250"
                className="h-auto w-full max-w-[380px]"
                role="img"
                aria-label="Kalkulyator natijasi bo‘yicha to‘g‘ri burchakli uchburchak chizmasi"
              >
                <rect x="0" y="0" width="340" height="250" rx="8" fill="#070B16" />

                <polygon
                  points={`${geom.C.x},${geom.C.y} ${geom.B.x},${geom.B.y} ${geom.A.x},${geom.A.y}`}
                  fill="#0F172A"
                  opacity={outcome.ok ? 1 : 0.45}
                />

                <path
                  d={`M ${geom.C.x} ${geom.C.y - 12} L ${geom.C.x + 12} ${geom.C.y - 12} L ${geom.C.x + 12} ${geom.C.y}`}
                  fill="#22D3EE"
                  fillOpacity="0.18"
                  stroke="#22D3EE"
                  strokeWidth="1.4"
                />

                <line
                  x1={geom.C.x}
                  y1={geom.C.y}
                  x2={geom.B.x}
                  y2={geom.B.y}
                  stroke="#22D3EE"
                  strokeWidth={target === 'a' ? 3.2 : 2.2}
                  strokeDasharray={!outcome.ok && target === 'a' ? '5 4' : undefined}
                />
                <line
                  x1={geom.C.x}
                  y1={geom.C.y}
                  x2={geom.A.x}
                  y2={geom.A.y}
                  stroke="#E879F9"
                  strokeWidth={target === 'b' ? 3.2 : 2.2}
                  strokeDasharray={!outcome.ok && target === 'b' ? '5 4' : undefined}
                />
                <line
                  x1={geom.A.x}
                  y1={geom.A.y}
                  x2={geom.B.x}
                  y2={geom.B.y}
                  stroke="#F8FAFC"
                  strokeWidth={target === 'c' ? 3.4 : 2.4}
                  strokeDasharray={!outcome.ok && target === 'c' ? '5 4' : undefined}
                />

                <text
                  x={(geom.C.x + geom.B.x) / 2}
                  y={geom.C.y + 22}
                  textAnchor="middle"
                  className="font-mono-math text-xs font-semibold fill-cyan-300"
                >
                  a = {outcome.ok ? formatNumber(outcome.a, 2) : '?'}
                </text>
                <text
                  x={geom.C.x - 10}
                  y={(geom.C.y + geom.A.y) / 2 + 4}
                  textAnchor="end"
                  className="font-mono-math text-xs font-semibold fill-fuchsia-300"
                >
                  b = {outcome.ok ? formatNumber(outcome.b, 2) : '?'}
                </text>
                <text
                  x={(geom.A.x + geom.B.x) / 2 + 14}
                  y={(geom.A.y + geom.B.y) / 2 - 8}
                  textAnchor="start"
                  className="font-mono-math text-xs font-semibold fill-white"
                >
                  c = {outcome.ok ? formatNumber(outcome.c, 2) : '?'}
                </text>
              </svg>
            </div>

            {outcome.ok ? (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3 font-mono-math text-xs text-slate-300">
                <span>Yuza S = {formatNumber((outcome.a * outcome.b) / 2, 2)}</span>
                <span>Perimetr P = {formatNumber(outcome.a + outcome.b + outcome.c, 2)}</span>
              </div>
            ) : (
              <div className="border-t border-slate-800 pt-3 text-xs text-rose-300">
                Xatolik: chizma uchun to‘g‘ri musbat qiymatlar kiriting.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
