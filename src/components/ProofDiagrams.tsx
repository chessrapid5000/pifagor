import { ProofId } from '../data/uzbekContent';

interface ProofDiagramProps {
  proofId: ProofId;
  activeStep: number; // 1..4
  rearrangedAlt?: boolean;
}

export function ProofDiagram({ proofId, activeStep, rearrangedAlt = false }: ProofDiagramProps) {
  if (proofId === 'rearrangement') {
    const x0 = 100;
    const y0 = 50;
    const a = 90;
    const b = 130;
    const S = a + b;

    return (
      <svg
        viewBox="0 0 420 330"
        className="h-auto w-full max-w-[440px]"
        role="img"
        aria-label="Kvadratni bo‘lish va qayta joylashtirish isboti diagrammasi"
      >
        <rect x="0" y="0" width="420" height="330" rx="8" fill="#070B16" />

        {/* Outer dimension markers */}
        <text
          x={x0 + S / 2}
          y={y0 - 16}
          textAnchor="middle"
          className="font-mono-math text-xs font-semibold fill-slate-200"
        >
          a + b
        </text>
        <line x1={x0} y1={y0 - 10} x2={x0 + S} y2={y0 - 10} stroke="#64748B" strokeWidth="1" />
        <line x1={x0} y1={y0 - 14} x2={x0} y2={y0 - 6} stroke="#64748B" strokeWidth="1" />
        <line x1={x0 + S} y1={y0 - 14} x2={x0 + S} y2={y0 - 6} stroke="#64748B" strokeWidth="1" />

        {!rearrangedAlt ? (
          <g>
            {/* Central c^2 square */}
            <polygon
              points={`${x0 + a},${y0} ${x0 + S},${y0 + a} ${x0 + b},${y0 + S} ${x0},${y0 + b}`}
              fill={activeStep >= 3 ? '#22D3EE' : '#0F172A'}
              fillOpacity={activeStep >= 3 ? 0.16 : 0.9}
              stroke={activeStep === 3 ? '#22D3EE' : '#94A3B8'}
              strokeWidth={activeStep === 3 ? 2.2 : 1.5}
            />

            {activeStep >= 3 && (
              <path
                d={`M ${x0 + a - 10} ${y0 + 14.4} L ${x0 + a + 4.4} ${y0 + 24.4} L ${x0 + a + 14.4} ${y0 + 10}`}
                fill="none"
                stroke="#22D3EE"
                strokeWidth="1.5"
              />
            )}

            {/* 4 congruent right triangles */}
            <polygon
              points={`${x0},${y0} ${x0 + a},${y0} ${x0},${y0 + b}`}
              fill={activeStep === 2 ? '#22D3EE' : '#1E293B'}
              fillOpacity={activeStep === 2 ? 0.28 : 0.8}
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <polygon
              points={`${x0 + a},${y0} ${x0 + S},${y0} ${x0 + S},${y0 + a}`}
              fill={activeStep === 2 ? '#E879F9' : '#1E293B'}
              fillOpacity={activeStep === 2 ? 0.25 : 0.8}
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <polygon
              points={`${x0 + S},${y0 + a} ${x0 + S},${y0 + S} ${x0 + b},${y0 + S}`}
              fill={activeStep === 2 ? '#22D3EE' : '#1E293B'}
              fillOpacity={activeStep === 2 ? 0.28 : 0.8}
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <polygon
              points={`${x0},${y0 + b} ${x0 + b},${y0 + S} ${x0},${y0 + S}`}
              fill={activeStep === 2 ? '#E879F9' : '#1E293B'}
              fillOpacity={activeStep === 2 ? 0.25 : 0.8}
              stroke="#64748B"
              strokeWidth="1.5"
            />

            {/* Side labels */}
            <text
              x={x0 + a / 2}
              y={y0 + 16}
              textAnchor="middle"
              className="font-mono-math text-xs font-semibold fill-cyan-300"
            >
              a
            </text>
            <text
              x={x0 + a + b / 2}
              y={y0 + 16}
              textAnchor="middle"
              className="font-mono-math text-xs font-semibold fill-fuchsia-300"
            >
              b
            </text>
            <text
              x={x0 - 14}
              y={y0 + b / 2 + 4}
              textAnchor="middle"
              className="font-mono-math text-xs font-semibold fill-fuchsia-300"
            >
              b
            </text>
            <text
              x={x0 - 14}
              y={y0 + b + a / 2 + 4}
              textAnchor="middle"
              className="font-mono-math text-xs font-semibold fill-cyan-300"
            >
              a
            </text>
            <text
              x={x0 + a / 2 + 12}
              y={y0 + b / 2 + 6}
              textAnchor="middle"
              className="font-mono-math text-xs font-semibold fill-white"
            >
              c
            </text>
            <text
              x={x0 + S / 2}
              y={y0 + S / 2 + 5}
              textAnchor="middle"
              className="font-mono-math text-lg font-semibold fill-cyan-300"
            >
              c²
            </text>
          </g>
        ) : (
          <g>
            {/* Top-left a^2 square */}
            <rect
              x={x0}
              y={y0}
              width={a}
              height={a}
              fill="#22D3EE"
              fillOpacity="0.18"
              stroke="#22D3EE"
              strokeWidth="2"
            />
            <text
              x={x0 + a / 2}
              y={y0 + a / 2 + 5}
              textAnchor="middle"
              className="font-mono-math text-base font-semibold fill-cyan-300"
            >
              a²
            </text>

            {/* Bottom-right b^2 square */}
            <rect
              x={x0 + a}
              y={y0 + a}
              width={b}
              height={b}
              fill="#E879F9"
              fillOpacity="0.18"
              stroke="#E879F9"
              strokeWidth="2"
            />
            <text
              x={x0 + a + b / 2}
              y={y0 + a + b / 2 + 5}
              textAnchor="middle"
              className="font-mono-math text-base font-semibold fill-fuchsia-300"
            >
              b²
            </text>

            {/* Top-right rectangle split into 2 right triangles */}
            <polygon
              points={`${x0 + a},${y0} ${x0 + S},${y0} ${x0 + a},${y0 + a}`}
              fill="#1E293B"
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <polygon
              points={`${x0 + S},${y0} ${x0 + S},${y0 + a} ${x0 + a},${y0 + a}`}
              fill="#0F172A"
              stroke="#64748B"
              strokeWidth="1.5"
            />

            {/* Bottom-left rectangle split into 2 right triangles */}
            <polygon
              points={`${x0},${y0 + a} ${x0 + a},${y0 + a} ${x0},${y0 + S}`}
              fill="#0F172A"
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <polygon
              points={`${x0 + a},${y0 + a} ${x0 + a},${y0 + S} ${x0},${y0 + S}`}
              fill="#1E293B"
              stroke="#64748B"
              strokeWidth="1.5"
            />

            <text
              x={x0 + a + b / 2}
              y={y0 + a / 2 + 4}
              textAnchor="middle"
              className="font-mono-math text-xs font-semibold fill-slate-200"
            >
              ab
            </text>
            <text
              x={x0 + a / 2}
              y={y0 + a + b / 2 + 4}
              textAnchor="middle"
              className="font-mono-math text-xs font-semibold fill-slate-200"
            >
              ab
            </text>
          </g>
        )}

        {/* Outer square outline */}
        <rect
          x={x0}
          y={y0}
          width={S}
          height={S}
          fill="none"
          stroke={activeStep === 1 ? '#22D3EE' : '#CBD5E1'}
          strokeWidth={activeStep === 1 ? 2.5 : 1.75}
        />

        <text
          x="210"
          y="305"
          textAnchor="middle"
          className="font-mono-math text-xs font-medium fill-slate-300"
        >
          {rearrangedAlt
            ? 'Qayta joylashganda: (a + b)² = 2ab + a² + b²'
            : 'Dastlabki holat: (a + b)² = 4 · (ab / 2) + c²'}
        </text>
      </svg>
    );
  }

  if (proofId === 'similarity') {
    const A = { x: 60, y: 235 };
    const B = { x: 360, y: 235 };
    const D = { x: 252, y: 235 };
    const C = { x: 252, y: 91 };

    const uCA = { x: -0.8 * 13, y: 0.6 * 13 };
    const uCB = { x: 0.6 * 13, y: 0.8 * 13 };

    return (
      <svg
        viewBox="0 0 420 330"
        className="h-auto w-full max-w-[440px]"
        role="img"
        aria-label="O‘xshash uchburchaklar va balandlik usuli diagrammasi"
      >
        <rect x="0" y="0" width="420" height="330" rx="8" fill="#070B16" />

        <polygon
          points={`${A.x},${A.y} ${D.x},${D.y} ${C.x},${C.y}`}
          fill={activeStep >= 2 ? '#E879F9' : '#0F172A'}
          fillOpacity={activeStep >= 2 ? 0.16 : 0.9}
        />
        <polygon
          points={`${D.x},${D.y} ${B.x},${B.y} ${C.x},${C.y}`}
          fill={activeStep >= 2 ? '#22D3EE' : '#0F172A'}
          fillOpacity={activeStep >= 2 ? 0.18 : 0.9}
        />

        {/* Right angle at C */}
        <path
          d={`M ${C.x + uCA.x} ${C.y + uCA.y} L ${C.x + uCA.x + uCB.x} ${C.y + uCA.y + uCB.y} L ${C.x + uCB.x} ${C.y + uCB.y}`}
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.5"
        />

        {/* Right angle at D */}
        <path
          d={`M ${D.x - 12} ${D.y} L ${D.x - 12} ${D.y - 12} L ${D.x} ${D.y - 12}`}
          fill="none"
          stroke="#E879F9"
          strokeWidth="1.5"
        />

        {/* Altitude CD */}
        <line
          x1={C.x}
          y1={C.y}
          x2={D.x}
          y2={D.y}
          stroke={activeStep === 1 ? '#22D3EE' : '#94A3B8'}
          strokeWidth={activeStep === 1 ? 2.5 : 1.75}
          strokeDasharray="5 4"
        />

        {/* Main Triangle sides */}
        <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#E879F9" strokeWidth="2.5" />
        <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke="#22D3EE" strokeWidth="2.5" />
        <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#F8FAFC" strokeWidth="2.5" />

        {/* Projection braces */}
        <line x1={A.x} y1={258} x2={D.x - 2} y2={258} stroke="#E879F9" strokeWidth="1.5" />
        <line x1={D.x + 2} y1={258} x2={B.x} y2={258} stroke="#22D3EE" strokeWidth="1.5" />
        <line x1={A.x} y1={282} x2={B.x} y2={282} stroke="#94A3B8" strokeWidth="1.5" />

        {/* Labels */}
        <text x={A.x - 12} y={A.y + 4} className="font-mono-math text-xs font-semibold fill-slate-200">
          A
        </text>
        <text x={B.x + 8} y={B.y + 4} className="font-mono-math text-xs font-semibold fill-slate-200">
          B
        </text>
        <text x={C.x} y={C.y - 12} textAnchor="middle" className="font-mono-math text-xs font-semibold fill-slate-200">
          C
        </text>
        <text x={D.x} y={D.y + 15} textAnchor="middle" className="font-mono-math text-xs font-semibold fill-slate-300">
          D
        </text>

        <text x={(A.x + C.x) / 2 - 14} y={(A.y + C.y) / 2 - 6} className="font-mono-math text-sm font-semibold fill-fuchsia-300">
          b
        </text>
        <text x={(B.x + C.x) / 2 + 12} y={(B.y + C.y) / 2 - 6} className="font-mono-math text-sm font-semibold fill-cyan-300">
          a
        </text>
        <text x={C.x + 8} y={(C.y + D.y) / 2 + 4} className="font-mono-math text-xs font-semibold fill-slate-300">
          h
        </text>
        <text x={(A.x + D.x) / 2} y={272} textAnchor="middle" className="font-mono-math text-xs font-semibold fill-fuchsia-300">
          q (b²/c)
        </text>
        <text x={(D.x + B.x) / 2} y={272} textAnchor="middle" className="font-mono-math text-xs font-semibold fill-cyan-300">
          p (a²/c)
        </text>
        <text x={(A.x + B.x) / 2} y={298} textAnchor="middle" className="font-mono-math text-xs font-semibold fill-white">
          c = p + q
        </text>

        <text x={A.x + 36} y={A.y - 8} className="font-mono-math text-[11px] fill-slate-300">
          α
        </text>
        <text x={B.x - 32} y={B.y - 8} className="font-mono-math text-[11px] fill-slate-300">
          β
        </text>
      </svg>
    );
  }

  if (proofId === 'trapezoid') {
    const P = { x: 90, y: 260 };
    const Q = { x: 185, y: 260 };
    const R = { x: 330, y: 260 };
    const S = { x: 90, y: 115 };
    const T = { x: 330, y: 165 };

    const lenC = Math.hypot(95, 145);
    const uQS = { x: (-95 / lenC) * 14, y: (-145 / lenC) * 14 };
    const uQT = { x: (145 / lenC) * 14, y: (-95 / lenC) * 14 };

    return (
      <svg
        viewBox="0 0 420 330"
        className="h-auto w-full max-w-[440px]"
        role="img"
        aria-label="To‘g‘ri burchakli trapetsiya yordamida Garfild isboti diagrammasi"
      >
        <rect x="0" y="0" width="420" height="330" rx="8" fill="#070B16" />

        <polygon
          points={`${P.x},${P.y} ${Q.x},${Q.y} ${S.x},${S.y}`}
          fill={activeStep >= 2 ? '#E879F9' : '#1E293B'}
          fillOpacity={activeStep >= 2 ? 0.16 : 0.7}
          stroke="#94A3B8"
          strokeWidth="1.75"
        />

        <polygon
          points={`${Q.x},${Q.y} ${R.x},${R.y} ${T.x},${T.y}`}
          fill={activeStep >= 2 ? '#E879F9' : '#1E293B'}
          fillOpacity={activeStep >= 2 ? 0.16 : 0.7}
          stroke="#94A3B8"
          strokeWidth="1.75"
        />

        <polygon
          points={`${Q.x},${Q.y} ${T.x},${T.y} ${S.x},${S.y}`}
          fill={activeStep >= 3 ? '#22D3EE' : '#0F172A'}
          fillOpacity={activeStep >= 3 ? 0.18 : 0.9}
          stroke={activeStep === 3 ? '#22D3EE' : '#CBD5E1'}
          strokeWidth={activeStep === 3 ? 2.2 : 1.75}
        />

        <path d={`M ${P.x} ${P.y - 12} L ${P.x + 12} ${P.y - 12} L ${P.x + 12} ${P.y}`} fill="none" stroke="#94A3B8" strokeWidth="1.4" />
        <path d={`M ${R.x - 12} ${R.y} L ${R.x - 12} ${R.y - 12} L ${R.x} ${R.y - 12}`} fill="none" stroke="#94A3B8" strokeWidth="1.4" />
        <path
          d={`M ${Q.x + uQS.x} ${Q.y + uQS.y} L ${Q.x + uQS.x + uQT.x} ${Q.y + uQS.y + uQT.y} L ${Q.x + uQT.x} ${Q.y + uQT.y}`}
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.6"
        />

        <text x={P.x - 16} y={(P.y + S.y) / 2 + 4} textAnchor="middle" className="font-mono-math text-sm font-semibold fill-fuchsia-300">
          b
        </text>
        <text x={R.x + 16} y={(R.y + T.y) / 2 + 4} textAnchor="middle" className="font-mono-math text-sm font-semibold fill-cyan-300">
          a
        </text>
        <text x={(P.x + Q.x) / 2} y={P.y + 18} textAnchor="middle" className="font-mono-math text-sm font-semibold fill-cyan-300">
          a
        </text>
        <text x={(Q.x + R.x) / 2} y={R.y + 18} textAnchor="middle" className="font-mono-math text-sm font-semibold fill-fuchsia-300">
          b
        </text>
        <text x={(Q.x + S.x) / 2 + 12} y={(Q.y + S.y) / 2 + 6} className="font-mono-math text-sm font-semibold fill-white">
          c
        </text>
        <text x={(Q.x + T.x) / 2 - 14} y={(Q.y + T.y) / 2 + 6} className="font-mono-math text-sm font-semibold fill-white">
          c
        </text>
        <text x={210} y={180} textAnchor="middle" className="font-mono-math text-sm font-semibold fill-cyan-300">
          c² / 2
        </text>
        <text x={125} y={222} textAnchor="middle" className="font-mono-math text-xs font-medium fill-slate-200">
          ab / 2
        </text>
        <text x={285} y={232} textAnchor="middle" className="font-mono-math text-xs font-medium fill-slate-200">
          ab / 2
        </text>

        <text x={210} y={302} textAnchor="middle" className="font-mono-math text-xs font-medium fill-slate-300">
          Balandlik h = a + b · S = (a + b)² / 2 = ab + c² / 2
        </text>
      </svg>
    );
  }

  // Proof 4: Euclidean squares on sides
  const A = { x: 140, y: 185 };
  const B = { x: 280, y: 185 };
  const D = { x: 229.6, y: 185 };
  const C = { x: 229.6, y: 117.8 };
  const E = { x: 229.6, y: 325 };

  const C_left = { x: 162.4, y: 28.2 };
  const A_left = { x: 72.8, y: 95.4 };
  const C_right = { x: 296.8, y: 67.4 };
  const B_right = { x: 347.2, y: 134.6 };

  return (
    <svg
      viewBox="0 0 420 350"
      className="h-auto w-full max-w-[440px]"
      role="img"
      aria-label="Yevklidning tomonlarga qurilgan kvadratlar isboti diagrammasi"
    >
      <rect x="0" y="0" width="420" height="350" rx="8" fill="#070B16" />

      {/* Square on AC (b^2) */}
      <polygon
        points={`${A.x},${A.y} ${C.x},${C.y} ${C_left.x},${C_left.y} ${A_left.x},${A_left.y}`}
        fill="#E879F9"
        fillOpacity={activeStep >= 3 ? 0.24 : 0.14}
        stroke="#E879F9"
        strokeWidth="1.75"
      />
      <text
        x={(A.x + C.x + C_left.x + A_left.x) / 4}
        y={(A.y + C.y + C_left.y + A_left.y) / 4 + 5}
        textAnchor="middle"
        className="font-mono-math text-sm font-semibold fill-fuchsia-300"
      >
        b²
      </text>

      {/* Square on BC (a^2) */}
      <polygon
        points={`${C.x},${C.y} ${B.x},${B.y} ${B_right.x},${B_right.y} ${C_right.x},${C_right.y}`}
        fill="#22D3EE"
        fillOpacity={activeStep >= 3 ? 0.24 : 0.14}
        stroke="#22D3EE"
        strokeWidth="1.75"
      />
      <text
        x={(C.x + B.x + B_right.x + C_right.x) / 4}
        y={(C.y + B.y + B_right.y + C_right.y) / 4 + 5}
        textAnchor="middle"
        className="font-mono-math text-sm font-semibold fill-cyan-300"
      >
        a²
      </text>

      {/* Square on AB (c^2) split into two rectangles */}
      <rect
        x={A.x}
        y={A.y}
        width={D.x - A.x}
        height={140}
        fill={activeStep >= 3 ? '#E879F9' : '#0F172A'}
        fillOpacity={activeStep >= 3 ? 0.18 : 0.9}
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      <rect
        x={D.x}
        y={D.y}
        width={B.x - D.x}
        height={140}
        fill={activeStep >= 3 ? '#22D3EE' : '#0F172A'}
        fillOpacity={activeStep >= 3 ? 0.18 : 0.9}
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />

      <text
        x={(A.x + D.x) / 2}
        y={258}
        textAnchor="middle"
        className="font-mono-math text-xs font-semibold fill-fuchsia-300"
      >
        {activeStep >= 3 ? 'S_chap = b²' : 'S_chap'}
      </text>
      <text
        x={(D.x + B.x) / 2}
        y={258}
        textAnchor="middle"
        className="font-mono-math text-xs font-semibold fill-cyan-300"
      >
        {activeStep >= 3 ? 'S_o‘ng = a²' : 'S_o‘ng'}
      </text>

      {activeStep >= 2 && (
        <line
          x1={C.x}
          y1={C.y}
          x2={E.x}
          y2={E.y}
          stroke="#F8FAFC"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      )}

      {activeStep === 3 && (
        <g opacity="0.75">
          <line x1={C.x} y1={C.y} x2={A.x} y2={325} stroke="#E879F9" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1={B.x} y1={B.y} x2={C_left.x} y2={C_left.y} stroke="#E879F9" strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      )}

      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="#0F172A"
        stroke="#F8FAFC"
        strokeWidth="2"
      />

      <text x={A.x - 13} y={A.y + 4} className="font-mono-math text-xs font-semibold fill-slate-200">
        A
      </text>
      <text x={B.x + 8} y={B.y + 4} className="font-mono-math text-xs font-semibold fill-slate-200">
        B
      </text>
      <text x={C.x + 4} y={C.y - 8} className="font-mono-math text-xs font-semibold fill-slate-200">
        C
      </text>
    </svg>
  );
}
