import { useState } from 'react';
import {
  EXAMPLE_FILTERS,
  EXAMPLES,
  ExampleCategory,
  MathExample,
} from '../data/uzbekContent';
import { computeRightTriangleGeometry, UnknownSide } from '../utils/pythagoras';

interface ExamplesSectionProps {
  onLoadInCalculator?: (preset: { target: UnknownSide; a: string; b: string; c: string }) => void;
}

function ExampleMiniDiagram({ example }: { example: MathExample }) {
  const { diagramType, diagramData } = example;

  if (diagramType === 'coordinate') {
    return (
      <svg
        viewBox="0 0 240 150"
        className="h-36 w-full rounded-lg border border-slate-800 bg-[#070B16]"
        role="img"
        aria-label={`${diagramData.pointA} va ${diagramData.pointB} nuqtalar koordinata chizmasi`}
      >
        <defs>
          <pattern id="coord-grid-dark" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#162038" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="240" height="150" fill="url(#coord-grid-dark)" />

        <line x1="25" y1="130" x2="225" y2="130" stroke="#475569" strokeWidth="1.2" />
        <line x1="35" y1="15" x2="35" y2="140" stroke="#475569" strokeWidth="1.2" />

        <polygon points="65,110 185,110 185,30" fill="#22D3EE" fillOpacity="0.12" />
        <line x1="65" y1="110" x2="185" y2="110" stroke="#22D3EE" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="185" y1="110" x2="185" y2="30" stroke="#E879F9" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="65" y1="110" x2="185" y2="30" stroke="#F8FAFC" strokeWidth="2.2" />

        <path d="M 176 110 L 176 101 L 185 101" fill="none" stroke="#22D3EE" strokeWidth="1.2" />

        <circle cx="65" cy="110" r="3.5" fill="#22D3EE" />
        <circle cx="185" cy="30" r="3.5" fill="#F8FAFC" />

        <text x="65" y="126" textAnchor="middle" className="font-mono-math text-[10px] font-semibold fill-slate-200">
          {diagramData.pointA}
        </text>
        <text x="185" y="21" textAnchor="middle" className="font-mono-math text-[10px] font-semibold fill-white">
          {diagramData.pointB}
        </text>
        <text x="125" y="123" textAnchor="middle" className="font-mono-math text-[10px] font-semibold fill-cyan-300">
          {diagramData.aLabel}
        </text>
        <text x="191" y="74" className="font-mono-math text-[10px] font-semibold fill-fuchsia-300">
          {diagramData.bLabel}
        </text>
        <text x="115" y="64" textAnchor="middle" className="font-mono-math text-[11px] font-semibold fill-white">
          {diagramData.cLabel}
        </text>
      </svg>
    );
  }

  if (diagramType === 'ladder') {
    return (
      <svg
        viewBox="0 0 240 150"
        className="h-36 w-full rounded-lg border border-slate-800 bg-[#070B16]"
        role="img"
        aria-label="Devorga suyangan narvon sxemasi"
      >
        <line x1="35" y1="122" x2="215" y2="122" stroke="#64748B" strokeWidth="2" />
        <line x1="65" y1="18" x2="65" y2="122" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />

        <path d="M 65 110 L 77 110 L 77 122" fill="none" stroke="#22D3EE" strokeWidth="1.3" />

        <line x1="65" y1="28" x2="155" y2="122" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
        {[0.2, 0.4, 0.6, 0.8].map((t) => {
          const rx = 65 + (155 - 65) * t;
          const ry = 28 + (122 - 28) * t;
          return <circle key={t} cx={rx} cy={ry} r="2" fill="#22D3EE" />;
        })}

        <text x="40" y="76" textAnchor="middle" className="font-mono-math text-[10px] font-semibold fill-fuchsia-300">
          {diagramData.bLabel}
        </text>
        <text x="110" y="137" textAnchor="middle" className="font-mono-math text-[10px] font-semibold fill-cyan-300">
          {diagramData.aLabel}
        </text>
        <text x="132" y="68" className="font-mono-math text-[10px] font-semibold fill-white">
          {diagramData.cLabel}
        </text>
      </svg>
    );
  }

  const geom = computeRightTriangleGeometry(diagramData.aVal, diagramData.bVal, {
    originX: 64,
    originY: 118,
    maxWidth: 112,
    maxHeight: 82,
  });
  const { A, B, C } = geom;

  return (
    <svg
      viewBox="0 0 240 150"
      className="h-36 w-full rounded-lg border border-slate-800 bg-[#070B16]"
      role="img"
      aria-label={`${example.title} uchburchak chizmasi`}
    >
      <polygon points={`${C.x},${C.y} ${B.x},${B.y} ${A.x},${A.y}`} fill="#0F172A" />
      <path
        d={`M ${C.x} ${C.y - 10} L ${C.x + 10} ${C.y - 10} L ${C.x + 10} ${C.y}`}
        fill="#22D3EE"
        fillOpacity="0.18"
        stroke="#22D3EE"
        strokeWidth="1.2"
      />
      <line
        x1={C.x}
        y1={C.y}
        x2={B.x}
        y2={B.y}
        stroke={diagramData.highlightTarget === 'a' ? '#22D3EE' : '#38BDF8'}
        strokeWidth={diagramData.highlightTarget === 'a' ? 2.5 : 2}
      />
      <line
        x1={C.x}
        y1={C.y}
        x2={A.x}
        y2={A.y}
        stroke={diagramData.highlightTarget === 'b' ? '#E879F9' : '#C084FC'}
        strokeWidth={diagramData.highlightTarget === 'b' ? 2.5 : 2}
      />
      <line
        x1={A.x}
        y1={A.y}
        x2={B.x}
        y2={B.y}
        stroke={diagramData.highlightTarget === 'c' ? '#FFFFFF' : '#CBD5E1'}
        strokeWidth={diagramData.highlightTarget === 'c' ? 2.6 : 2}
      />

      <text
        x={(C.x + B.x) / 2}
        y={C.y + 16}
        textAnchor="middle"
        className="font-mono-math text-[10px] font-semibold fill-cyan-300"
      >
        {diagramData.aLabel}
      </text>
      <text
        x={C.x - 8}
        y={(C.y + A.y) / 2 + 3}
        textAnchor="end"
        className="font-mono-math text-[10px] font-semibold fill-fuchsia-300"
      >
        {diagramData.bLabel}
      </text>
      <text
        x={(A.x + B.x) / 2 + 12}
        y={(A.y + B.y) / 2 - 5}
        textAnchor="start"
        className="font-mono-math text-[10px] font-semibold fill-white"
      >
        {diagramData.cLabel}
      </text>
    </svg>
  );
}

export function ExamplesSection({ onLoadInCalculator }: ExamplesSectionProps) {
  const [filter, setFilter] = useState<ExampleCategory>('all');

  const visibleExamples =
    filter === 'all' ? EXAMPLES : EXAMPLES.filter((item) => item.category === filter);

  const handleUseInCalc = (ex: MathExample) => {
    if (!onLoadInCalculator) return;
    const { aVal, bVal, highlightTarget } = ex.diagramData;
    const cVal = Math.hypot(aVal, bVal);

    onLoadInCalculator({
      target: highlightTarget,
      a: highlightTarget === 'a' ? '' : String(aVal),
      b: highlightTarget === 'b' ? '' : String(bVal),
      c: highlightTarget === 'c' ? '' : String(Math.round(cVal * 1000) / 1000),
    });
  };

  return (
    <section id="masalalar" aria-label="Masalalar oynasi" className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-400">
              Amaliy mashqlar <span aria-hidden="true">·</span> Pifagor uchliklari va real hayotiy masalalar
            </p>
            <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Masalalar va bosqichma-bosqich yechimlar
            </h1>
          </div>

          <div
            role="group"
            aria-label="Masalalarni turkum bo‘yicha filtrlash"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#0B1020] p-1"
          >
            {EXAMPLE_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleExamples.map((example) => (
            <article
              key={example.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-800 bg-[#0B1020] p-6"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="font-mono-math text-cyan-300">{example.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{example.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{example.topicLabel}</span>
                </div>

                <h2 className="mt-2 font-display text-lg font-semibold text-white">
                  {example.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {example.problemText}
                </p>

                <div className="mt-4">
                  <ExampleMiniDiagram example={example} />
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <div>
                    <span className="text-xs font-semibold text-slate-300">Berilgan:</span>
                    <div className="mt-1 font-mono-math text-xs text-slate-200 sm:text-sm">
                      {example.given.join('  ·  ')}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-semibold text-slate-300">Yechish:</span>
                    <ol className="mt-1 space-y-1 text-slate-300">
                      {example.steps.map((stepText, idx) => (
                        <li key={idx} className="flex gap-2 text-xs leading-relaxed sm:text-sm">
                          <span className="font-mono-math font-semibold text-slate-500">
                            {idx + 1}.
                          </span>
                          <span>{stepText}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <div className="text-sm">
                  <span className="text-xs font-medium text-slate-400">Javob: </span>
                  <span className="font-mono-math font-semibold text-cyan-300">
                    {example.answer}
                  </span>
                </div>

                {onLoadInCalculator && (
                  <button
                    type="button"
                    onClick={() => handleUseInCalc(example)}
                    className="rounded-lg border border-slate-700 bg-[#070B16] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white whitespace-nowrap shrink-0"
                  >
                    Kalkulyatorda ochish
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
