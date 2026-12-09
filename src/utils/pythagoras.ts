export type UnknownSide = 'a' | 'b' | 'c';

export interface CalculatorInput {
  target: UnknownSide;
  a: string;
  b: string;
  c: string;
}

export interface CalculationStep {
  title: string;
  expression: string;
}

export interface SimplifiedRadical {
  coefficient: number;
  radicand: number;
  isExactInteger: boolean;
  formatted: string;
}

export interface CalculatorResult {
  ok: true;
  target: UnknownSide;
  a: number;
  b: number;
  c: number;
  missingValue: number;
  missingSquare: number;
  radical: SimplifiedRadical | null;
  isPythagoreanTriple: boolean;
  steps: CalculationStep[];
}

export interface CalculatorError {
  ok: false;
  message: string;
  field?: 'a' | 'b' | 'c';
}

export type CalculatorOutcome = CalculatorResult | CalculatorError;

export function formatNumber(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Number(value.toFixed(maxDecimals));
  if (Math.abs(rounded - Math.round(rounded)) < 1e-9) {
    return String(Math.round(rounded));
  }
  return String(rounded);
}

export function simplifySquareRoot(radicandInput: number): SimplifiedRadical | null {
  if (!Number.isFinite(radicandInput) || radicandInput <= 0) return null;
  const rounded = Math.round(radicandInput);
  if (Math.abs(radicandInput - rounded) > 1e-9) {
    return null;
  }

  const n = rounded;
  let outer = 1;
  let inner = n;

  for (let factor = 2; factor * factor <= inner; factor++) {
    while (inner % (factor * factor) === 0) {
      outer *= factor;
      inner /= factor * factor;
    }
  }

  if (inner === 1) {
    return {
      coefficient: outer,
      radicand: 1,
      isExactInteger: true,
      formatted: String(outer),
    };
  }

  const formatted = outer === 1 ? `√${inner}` : `${outer}√${inner}`;
  return {
    coefficient: outer,
    radicand: inner,
    isExactInteger: false,
    formatted,
  };
}

function parsePositiveNumber(raw: string): number | null {
  const normalized = raw.trim().replace(',', '.');
  if (normalized === '') return null;
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed) || parsed <= 0) return NaN;
  return parsed;
}

export function solvePythagoras(input: CalculatorInput): CalculatorOutcome {
  const { target } = input;

  if (target === 'c') {
    const a = parsePositiveNumber(input.a);
    const b = parsePositiveNumber(input.b);

    if (a === null) {
      return { ok: false, field: 'a', message: 'Iltimos, a katet qiymatini kiriting.' };
    }
    if (Number.isNaN(a)) {
      return { ok: false, field: 'a', message: 'a kateti musbat son bo‘lishi kerak (a > 0).' };
    }
    if (b === null) {
      return { ok: false, field: 'b', message: 'Iltimos, b katet qiymatini kiriting.' };
    }
    if (Number.isNaN(b)) {
      return { ok: false, field: 'b', message: 'b kateti musbat son bo‘lishi kerak (b > 0).' };
    }

    const cSquared = a * a + b * b;
    const c = Math.sqrt(cSquared);
    const radical = simplifySquareRoot(cSquared);
    const isTriple =
      Number.isInteger(a) && Number.isInteger(b) && radical?.isExactInteger === true;

    const aStr = formatNumber(a);
    const bStr = formatNumber(b);
    const aSqStr = formatNumber(a * a);
    const bSqStr = formatNumber(b * b);
    const cSqStr = formatNumber(cSquared);
    const cStr = formatNumber(c, 4);

    const finalExpr = radical && !radical.isExactInteger
      ? `c = √${cSqStr} = ${radical.formatted} ≈ ${cStr}`
      : `c = √${cSqStr} = ${cStr}`;

    return {
      ok: true,
      target,
      a,
      b,
      c,
      missingValue: c,
      missingSquare: cSquared,
      radical,
      isPythagoreanTriple: isTriple,
      steps: [
        { title: 'Asosiy formula', expression: 'c² = a² + b²' },
        { title: 'Qiymatlarni qo‘yish', expression: `c² = ${aStr}² + ${bStr}² = ${aSqStr} + ${bSqStr} = ${cSqStr}` },
        { title: 'Kvadrat ildiz chiqarish', expression: finalExpr },
      ],
    };
  }

  // Solving for leg a or leg b
  const legKey: 'a' | 'b' = target;
  const knownLegKey: 'a' | 'b' = target === 'a' ? 'b' : 'a';
  const knownLegRaw = target === 'a' ? input.b : input.a;

  const knownLeg = parsePositiveNumber(knownLegRaw);
  const c = parsePositiveNumber(input.c);

  if (knownLeg === null) {
    return {
      ok: false,
      field: knownLegKey,
      message: `Iltimos, ${knownLegKey} katet qiymatini kiriting.`,
    };
  }
  if (Number.isNaN(knownLeg)) {
    return {
      ok: false,
      field: knownLegKey,
      message: `${knownLegKey} kateti musbat son bo‘lishi kerak (${knownLegKey} > 0).`,
    };
  }
  if (c === null) {
    return { ok: false, field: 'c', message: 'Iltimos, c gipotenuza qiymatini kiriting.' };
  }
  if (Number.isNaN(c)) {
    return { ok: false, field: 'c', message: 'c gipotenuzasi musbat son bo‘lishi kerak (c > 0).' };
  }
  if (c <= knownLeg) {
    return {
      ok: false,
      field: 'c',
      message: `Gipotenuza c katet ${knownLegKey} dan qat’iy katta bo‘lishi shart (c > ${knownLegKey}).`,
    };
  }

  const missingSquared = c * c - knownLeg * knownLeg;
  const missingVal = Math.sqrt(missingSquared);
  const radical = simplifySquareRoot(missingSquared);
  const a = target === 'a' ? missingVal : knownLeg;
  const b = target === 'b' ? missingVal : knownLeg;
  const isTriple =
    Number.isInteger(knownLeg) && Number.isInteger(c) && radical?.isExactInteger === true;

  const knownStr = formatNumber(knownLeg);
  const cStr = formatNumber(c);
  const cSqStr = formatNumber(c * c);
  const knownSqStr = formatNumber(knownLeg * knownLeg);
  const missSqStr = formatNumber(missingSquared);
  const missStr = formatNumber(missingVal, 4);

  const finalExpr = radical && !radical.isExactInteger
    ? `${legKey} = √${missSqStr} = ${radical.formatted} ≈ ${missStr}`
    : `${legKey} = √${missSqStr} = ${missStr}`;

  return {
    ok: true,
    target,
    a,
    b,
    c,
    missingValue: missingVal,
    missingSquare: missingSquared,
    radical,
    isPythagoreanTriple: isTriple,
    steps: [
      { title: 'Formulada katetni ajratish', expression: `${legKey}² = c² − ${knownLegKey}²` },
      {
        title: 'Qiymatlarni qo‘yish',
        expression: `${legKey}² = ${cStr}² − ${knownStr}² = ${cSqStr} − ${knownSqStr} = ${missSqStr}`,
      },
      { title: 'Kvadrat ildiz chiqarish', expression: finalExpr },
    ],
  };
}

export interface TriangleGeometry {
  C: { x: number; y: number };
  A: { x: number; y: number };
  B: { x: number; y: number };
  altitudeFoot: { x: number; y: number };
  angleAdeg: number;
  angleBdeg: number;
}

/**
 * Computes scaled SVG coordinates for a right triangle inside a viewBox,
 * with right angle C at bottom-left, leg a along the bottom (C -> B),
 * and leg b going vertically up (C -> A).
 */
export function computeRightTriangleGeometry(
  a: number,
  b: number,
  bounds: { originX: number; originY: number; maxWidth: number; maxHeight: number }
): TriangleGeometry {
  const safeA = Math.max(0.1, a);
  const safeB = Math.max(0.1, b);
  const scale = Math.min(bounds.maxWidth / safeA, bounds.maxHeight / safeB);

  const widthPx = safeA * scale;
  const heightPx = safeB * scale;

  const C = { x: bounds.originX, y: bounds.originY };
  const B = { x: bounds.originX + widthPx, y: bounds.originY };
  const A = { x: bounds.originX, y: bounds.originY - heightPx };

  // Foot of altitude from C onto segment AB:
  // Vector AB = B - A, parameter t = ((C - A) . (B - A)) / |B - A|^2
  const abx = B.x - A.x;
  const aby = B.y - A.y;
  const abLenSq = abx * abx + aby * aby;
  const t = ((C.x - A.x) * abx + (C.y - A.y) * aby) / abLenSq;
  const altitudeFoot = {
    x: A.x + t * abx,
    y: A.y + t * aby,
  };

  const angleAdeg = (Math.atan2(safeA, safeB) * 180) / Math.PI;
  const angleBdeg = 90 - angleAdeg;

  return { C, A, B, altitudeFoot, angleAdeg, angleBdeg };
}
