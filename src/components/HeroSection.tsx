import { useState } from 'react';
import { computeRightTriangleGeometry, formatNumber } from '../utils/pythagoras';

interface HeroSectionProps {
  onOpenProofs?: () => void;
  onOpenCalculator?: () => void;
}

export function HeroSection({ onOpenProofs, onOpenCalculator }: HeroSectionProps) {
  const [legA, setLegA] = useState<number>(4);
  const [legB, setLegB] = useState<number>(3);
  const [showSquares, setShowSquares] = useState<boolean>(true);

  const cSquared = legA * legA + legB * legB;
  const hypC = Math.sqrt(cSquared);

  const vw = 460;
  const vh = 360;
  const padX = 36;
  const padY = 26;

  let C: { x: number; y: number };
  let A: { x: number; y: number };
  let B: { x: number; y: number };
  let sideAPx: number;
  let sideBPx: number;

  if (showSquares) {
    const scale = Math.min(
      (vw - padX * 2) / (legA + 2 * legB),
      (vh - padY * 2) / (2 * legA + legB)
    );
    sideAPx = legA * scale;
    sideBPx = legB * scale;
    const totalW = sideAPx + 2 * sideBPx;
    const totalH = 2 * sideAPx + sideBPx;
    const leftOffset = (vw - totalW) / 2;
    const topOffset = (vh - totalH) / 2;

    C = { x: leftOffset + sideBPx, y: topOffset + sideAPx + sideBPx };
    B = { x: C.x + sideAPx, y: C.y };
    A = { x: C.x, y: C.y - sideBPx };
  } else {
    const geom = computeRightTriangleGeometry(legA, legB, {
      originX: 110,
      originY: 280,
      maxWidth: 250,
      maxHeight: 200,
    });
    C = geom.C;
    A = geom.A;
    B = geom.B;
    sideAPx = B.x - C.x;
    sideBPx = C.y - A.y;
  }

  const vx = B.x - A.x;
  const vy = B.y - A.y;
  const outX = vy;
  const outY = -vx;
  const A2 = { x: A.x + outX, y: A.y + outY };
  const B2 = { x: B.x + outX, y: B.y + outY };

  const hypLen = Math.hypot(vx, vy) || 1;
  const hypUnitNorm = { x: outX / hypLen, y: outY / hypLen };
  const sqSize = Math.min(14, Math.max(8, Math.min(sideAPx, sideBPx) * 0.22));

  return (
    <section
      id="formula"
      aria-label="Asosiy formula oynasi"
      className="py-8 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-slate-400">
                Evklid geometriyasi <span aria-hidden="true">·</span> To‘g‘ri burchakli uchburchak
              </p>

              <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
                Pifagor teoremasi va uning geometrik asoslari
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Har qanday to‘g‘ri burchakli uchburchakda gipotenuza (to‘g‘ri burchak qarshisidagi eng
                uzun tomon) kvadrati katetlar kvadratlari yig‘indisiga teng.
              </p>

              {/* Core Formula Display */}
              <div className="mt-6 rounded-xl border border-slate-800 bg-[#0B1020] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <span className="block text-xs font-medium text-slate-400">
                      Asosiy teorema formulasi
                    </span>
                    <div
                      className="font-mono-math mt-1 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
                      aria-label="a kvadrat qo‘shilgan b kvadrat teng c kvadrat"
                    >
                      <span className="text-cyan-400">a²</span> +{' '}
                      <span className="text-fuchsia-400">b²</span> ={' '}
                      <span className="text-white">c²</span>
                    </div>
                  </div>
                  <div className="text-xs leading-5 text-slate-300">
                    <div>
                      <span className="font-mono-math font-semibold text-cyan-400">a</span>,{' '}
                      <span className="font-mono-math font-semibold text-fuchsia-400">b</span> —
                      katetlar
                    </div>
                    <div>
                      <span className="font-mono-math font-semibold text-white">c</span> —
                      gipotenuza
                    </div>
                  </div>
                </div>

                {/* Live numeric readout */}
                <div className="mt-4 border-t border-slate-800 pt-3.5 font-mono-math text-sm text-slate-300">
                  <span className="font-semibold text-cyan-400">{legA}²</span> +{' '}
                  <span className="font-semibold text-fuchsia-400">{legB}²</span> ={' '}
                  {legA * legA} + {legB * legB} ={' '}
                  <span className="font-semibold text-white">{cSquared}</span>
                  <span className="mx-2 text-slate-500">⇒</span>
                  <span className="font-semibold text-white">
                    c = {formatNumber(hypC, 2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Sliders */}
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-800 bg-[#0B1020] p-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <label htmlFor="hero-leg-a" className="text-slate-300">
                      Gorizontal katet (<span className="font-mono-math text-cyan-400">a</span>)
                    </label>
                    <span className="font-mono-math font-semibold text-cyan-300">
                      a = {legA} birlik
                    </span>
                  </div>
                  <input
                    id="hero-leg-a"
                    type="range"
                    min={2}
                    max={8}
                    step={1}
                    value={legA}
                    onChange={(e) => setLegA(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-cyan-400"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <label htmlFor="hero-leg-b" className="text-slate-300">
                      Vertikal katet (<span className="font-mono-math text-fuchsia-400">b</span>)
                    </label>
                    <span className="font-mono-math font-semibold text-fuchsia-300">
                      b = {legB} birlik
                    </span>
                  </div>
                  <input
                    id="hero-leg-b"
                    type="range"
                    min={2}
                    max={8}
                    step={1}
                    value={legB}
                    onChange={(e) => setLegB(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-fuchsia-400"
                  />
                </div>
              </div>

              {(onOpenProofs || onOpenCalculator) && (
                <div className="flex flex-wrap gap-3">
                  {onOpenProofs && (
                    <button
                      type="button"
                      onClick={onOpenProofs}
                      className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20 whitespace-nowrap shrink-0"
                    >
                      Isbotlar oynasiga o‘tish
                    </button>
                  )}
                  {onOpenCalculator && (
                    <button
                      type="button"
                      onClick={onOpenCalculator}
                      className="rounded-lg border border-slate-700 bg-[#0B1020] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0"
                    >
                      Kalkulyatorni ochish
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right column: Dark Crisp SVG Diagram */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1020] p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-300">
                To‘g‘ri burchakli uchburchak sxemasi (<span className="font-mono-math">∠C = 90°</span>)
              </span>
              <button
                type="button"
                onClick={() => setShowSquares((prev) => !prev)}
                aria-pressed={showSquares}
                className="rounded-lg border border-slate-700 bg-[#070B16] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                {showSquares ? 'Kvadratlarni yashirish' : 'Kvadratlarni ko‘rsatish'}
              </button>
            </div>

            <div className="mt-3 flex flex-1 items-center justify-center">
              <svg
                viewBox="0 0 460 360"
                className="h-auto w-full max-w-[460px]"
                role="img"
                aria-label={`Katetlari a=${legA}, b=${legB} va gipotenuzasi c=${formatNumber(hypC, 2)} bo‘lgan to‘g‘ri burchakli uchburchak`}
              >
                <defs>
                  <pattern id="hero-grid-dark" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#162038"
                      strokeWidth="0.8"
                    />
                  </pattern>
                </defs>
                <rect x="0" y="0" width="460" height="360" rx="8" fill="#070B16" />
                <rect x="0" y="0" width="460" height="360" rx="8" fill="url(#hero-grid-dark)" />

                {showSquares && (
                  <g>
                    {/* Square on leg a */}
                    <rect
                      x={C.x}
                      y={C.y}
                      width={sideAPx}
                      height={sideAPx}
                      fill="#22D3EE"
                      fillOpacity="0.14"
                      stroke="#22D3EE"
                      strokeWidth="1.5"
                    />
                    <text
                      x={C.x + sideAPx / 2}
                      y={C.y + sideAPx / 2 + 4}
                      textAnchor="middle"
                      className="font-mono-math text-[12px] font-semibold fill-cyan-300"
                    >
                      a² = {legA * legA}
                    </text>

                    {/* Square on leg b */}
                    <rect
                      x={C.x - sideBPx}
                      y={A.y}
                      width={sideBPx}
                      height={sideBPx}
                      fill="#E879F9"
                      fillOpacity="0.14"
                      stroke="#E879F9"
                      strokeWidth="1.5"
                    />
                    <text
                      x={C.x - sideBPx / 2}
                      y={A.y + sideBPx / 2 + 4}
                      textAnchor="middle"
                      className="font-mono-math text-[12px] font-semibold fill-fuchsia-300"
                    >
                      b² = {legB * legB}
                    </text>

                    {/* Square on hypotenuse c */}
                    <polygon
                      points={`${A.x},${A.y} ${B.x},${B.y} ${B2.x},${B2.y} ${A2.x},${A2.y}`}
                      fill="#94A3B8"
                      fillOpacity="0.14"
                      stroke="#E2E8F0"
                      strokeWidth="1.5"
                    />
                    <text
                      x={(A.x + B.x + B2.x + A2.x) / 4}
                      y={(A.y + B.y + B2.y + A2.y) / 4 + 4}
                      textAnchor="middle"
                      className="font-mono-math text-[12px] font-semibold fill-white"
                    >
                      c² = {cSquared}
                    </text>
                  </g>
                )}

                {/* Main Right Triangle fill */}
                <polygon
                  points={`${C.x},${C.y} ${B.x},${B.y} ${A.x},${A.y}`}
                  fill="#0F172A"
                  fillOpacity="0.92"
                />

                {/* Right-angle square marker at C */}
                <path
                  d={`M ${C.x} ${C.y - sqSize} L ${C.x + sqSize} ${C.y - sqSize} L ${C.x + sqSize} ${C.y}`}
                  fill="#22D3EE"
                  fillOpacity="0.18"
                  stroke="#22D3EE"
                  strokeWidth="1.6"
                />
                <circle cx={C.x + sqSize / 2} cy={C.y - sqSize / 2} r="1.4" fill="#22D3EE" />

                {/* Triangle sides */}
                <line
                  x1={C.x}
                  y1={C.y}
                  x2={B.x}
                  y2={B.y}
                  stroke="#22D3EE"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <line
                  x1={C.x}
                  y1={C.y}
                  x2={A.x}
                  y2={A.y}
                  stroke="#E879F9"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <line
                  x1={A.x}
                  y1={A.y}
                  x2={B.x}
                  y2={B.y}
                  stroke="#F8FAFC"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />

                {/* Vertices */}
                {[A, B, C].map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.2"
                    fill="#070B16"
                    stroke="#F8FAFC"
                    strokeWidth="2"
                  />
                ))}

                {/* Vertex labels */}
                <text
                  x={A.x - 11}
                  y={A.y - 6}
                  className="font-mono-math text-[11px] font-semibold fill-slate-300"
                >
                  A
                </text>
                <text
                  x={B.x + 8}
                  y={B.y + 4}
                  className="font-mono-math text-[11px] font-semibold fill-slate-300"
                >
                  B
                </text>
                <text
                  x={C.x - 13}
                  y={C.y + 13}
                  className="font-mono-math text-[11px] font-semibold fill-slate-300"
                >
                  C
                </text>

                {/* Side labels */}
                <text
                  x={(C.x + B.x) / 2}
                  y={C.y + (showSquares ? -7 : 20)}
                  textAnchor="middle"
                  style={{ paintOrder: 'stroke' }}
                  stroke="#0F172A"
                  strokeWidth="3"
                  className="font-mono-math text-[11px] font-semibold fill-cyan-300"
                >
                  a = {legA}
                </text>
                <text
                  x={C.x + (showSquares ? 20 : -22)}
                  y={(C.y + A.y) / 2 + 4}
                  textAnchor="middle"
                  style={{ paintOrder: 'stroke' }}
                  stroke="#0F172A"
                  strokeWidth="3"
                  className="font-mono-math text-[11px] font-semibold fill-fuchsia-300"
                >
                  b = {legB}
                </text>
                <text
                  x={(A.x + B.x) / 2 + hypUnitNorm.x * (showSquares ? 16 : 18)}
                  y={(A.y + B.y) / 2 + hypUnitNorm.y * (showSquares ? 16 : 18) + 3}
                  textAnchor="middle"
                  style={{ paintOrder: 'stroke' }}
                  stroke="#070B16"
                  strokeWidth="4"
                  className="font-mono-math text-[11px] font-semibold fill-white"
                >
                  c = {formatNumber(hypC, 2)}
                </text>
              </svg>
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-slate-800 pt-3 text-xs text-slate-400">
              <span>To‘g‘ri burchak: ∠C = 90°</span>
              <span className="font-mono-math text-slate-300">a² + b² = c²</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
