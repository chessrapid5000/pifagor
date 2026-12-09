export type ProofId = 'rearrangement' | 'similarity' | 'trapezoid' | 'euclidean';

export interface ProofStep {
  number: number;
  title: string;
  explanation: string;
  formula: string;
}

export interface ProofDefinition {
  id: ProofId;
  shortLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  steps: ProofStep[];
}

export const PROOFS: ProofDefinition[] = [
  {
    id: 'rearrangement',
    shortLabel: '1. Qayta joylashtirish',
    title: 'Kvadratni bo‘lish va qayta joylashtirish usuli',
    subtitle: 'Yuzalarni taqqoslashga asoslangan eng ko‘rgazmali geometrik isbot',
    summary:
      'Tomoni (a + b) ga teng katta kvadrat ichiga 4 ta bir xil to‘g‘ri burchakli uchburchak joylashtiriladi. Qolgan bo‘sh qism yuzasi ikki xil usulda hisoblanadi.',
    steps: [
      {
        number: 1,
        title: 'Katta kvadrat qurish',
        explanation:
          'Tomonining uzunligi (a + b) ga teng bo‘lgan katta kvadrat olamiz. Uning umumiy yuzi tomonining kvadratiga teng.',
        formula: 'S_umumiy = (a + b)² = a² + 2ab + b²',
      },
      {
        number: 2,
        title: 'To‘rtta uchburchakni joylashtirish',
        explanation:
          'Kvadratning to‘rt burchagiga katetlari a va b, gipotenuzasi c bo‘lgan 4 ta teng to‘g‘ri burchakli uchburchakni joylashtiramiz.',
        formula: '4 · S_uchburchak = 4 · (ab / 2) = 2ab',
      },
      {
        number: 3,
        title: 'Markaziy c² kvadratini aniqlash',
        explanation:
          'Uchburchaklarning o‘tkir burchaklari yig‘indisi α + β = 90° bo‘lgani uchun markazdagi to‘rtburchakning har bir burchagi 180° − 90° = 90° bo‘ladi. Demak, u tomoni c bo‘lgan kvadratdir.',
        formula: 'S_markaz = c²',
      },
      {
        number: 4,
        title: 'Yuzalarni tenglashtirish',
        explanation:
          'Katta kvadrat yuzini qismlar yig‘indisiga tenglashtirib, har ikki tomondan 2ab hadini qisqartiramiz.',
        formula: '(a + b)² = 2ab + c²  ⇒  a² + b² = c²',
      },
    ],
  },
  {
    id: 'similarity',
    shortLabel: '2. O‘xshash uchburchaklar',
    title: 'Bxaskara va o‘xshash uchburchaklar usuli',
    subtitle: 'To‘g‘ri burchak uchidan gipotenuzaga tushirilgan balandlik yordamida isbot',
    summary:
      'To‘g‘ri burchakli uchburchakning to‘g‘ri burchagidan gipotenuzaga tushirilgan balandlik uni asl uchburchakka o‘xshash ikkita kichik uchburchakka ajratadi.',
    steps: [
      {
        number: 1,
        title: 'Gipotenuzaga balandlik tushirish',
        explanation:
          'C to‘g‘ri burchak uchidan AB gipotenuzaga CD = h balandlik tushiramiz. D nuqta gipotenuzani p va q kesmalarga ajratadi (p + q = c).',
        formula: 'CD ⊥ AB,   p + q = c',
      },
      {
        number: 2,
        title: 'Uchburchaklar o‘xshashligini ko‘rish',
        explanation:
          'Hosil bo‘lgan △CBD va △ACD uchburchaklarning burchaklari asosiy △ABC uchburchak burchaklariga teng (α + β = 90°). Shu sababli uchala uchburchak o‘zaro o‘xshash.',
        formula: '△ABC ~ △CBD ~ △ACD',
      },
      {
        number: 3,
        title: 'Tomonlar nisbatidan tengliklar olish',
        explanation:
          'O‘xshash uchburchaklarning mos tomonlari proporsional: △CBD ~ △ABC dan a / c = p / a, △ACD ~ △ABC dan esa b / c = q / b kelib chiqadi.',
        formula: 'a² = c · p   va   b² = c · q',
      },
      {
        number: 4,
        title: 'Tengliklarni hadlab qo‘shish',
        explanation:
          'Ikkala tenglikni qo‘shib, umumiy ko‘paytuvchi c ni qavsdan tashqariga chiqaramiz. p + q = c ekanidan teorema isbotlanadi.',
        formula: 'a² + b² = c · p + c · q = c(p + q) = c²',
      },
    ],
  },
  {
    id: 'trapezoid',
    shortLabel: '3. Trapetsiya usuli',
    title: 'Algebraik trapetsiya (Garfild) usuli',
    subtitle: 'To‘g‘ri burchakli trapetsiya yuzasini ikki xil usulda hisoblash',
    summary:
      'Ikkita bir xil to‘g‘ri burchakli uchburchak va bitta teng yonli to‘g‘ri burchakli uchburchakdan tashkil topgan trapetsiya yuzasi orqali algebraik isbot.',
    steps: [
      {
        number: 1,
        title: 'To‘g‘ri burchakli trapetsiya yasash',
        explanation:
          'Ikkita teng (a, b, c) to‘g‘ri burchakli uchburchakni bitta to‘g‘ri chiziq bo‘ylab ketma-ket joylashtiramiz. Ularning asoslari a va b, balandligi esa (a + b) bo‘lgan trapetsiya hosil bo‘ladi.',
        formula: 'Asoslar: a va b,   Balandlik: h = a + b',
      },
      {
        number: 2,
        title: 'Trapetsiya yuzini formula bilan topish',
        explanation:
          'Trapetsiyaning yuzi asoslar yig‘indisining yarmi bilan balandlik ko‘paytmasiga teng.',
        formula: 'S_trap = ((a + b) / 2) · (a + b) = (a + b)² / 2',
      },
      {
        number: 3,
        title: 'Uchta uchburchak yuzlari yig‘indisi',
        explanation:
          'Trapetsiya ikkita teng (a, b, c) uchburchak va o‘rtadagi katetlari c ga teng to‘g‘ri burchakli uchburchakdan (90° burchak α + β = 90° dan hosil bo‘ladi) iborat.',
        formula: 'S_qismlar = 2 · (ab / 2) + c² / 2 = ab + c² / 2',
      },
      {
        number: 4,
        title: 'Ikkala ifodani tenglashtirish',
        explanation:
          'Har ikkala yuzani tenglashtirib, ikkala tomonni 2 ga ko‘paytiramiz va 2ab hadini qisqartiramiz.',
        formula: '(a² + 2ab + b²) / 2 = ab + c² / 2  ⇒  a² + b² = c²',
      },
    ],
  },
  {
    id: 'euclidean',
    shortLabel: '4. Yevklid usuli',
    title: 'Tomonlarga qurilgan kvadratlar (Yevklid) usuli',
    subtitle: 'Har bir tomonga qurilgan kvadratlar yuzalarining geometrik tengligi',
    summary:
      'Uchburchak tomonlariga uchta kvadrat quriladi. To‘g‘ri burchak uchidan tushirilgan nur gipotenuza kvadratini mos katet kvadratlariga teng ikki to‘g‘ri to‘rtburchakka ajratadi.',
    steps: [
      {
        number: 1,
        title: 'Tomonlarga kvadratlar qurish',
        explanation:
          'To‘g‘ri burchakli △ABC uchburchakning BC = a, AC = b katetlariga va AB = c gipotenuzasiga tashqi tomondan uchta kvadrat quramiz.',
        formula: 'S₁ = a²,   S₂ = b²,   S₃ = c²',
      },
      {
        number: 2,
        title: 'Gipotenuza kvadratini ikkiga bo‘lish',
        explanation:
          'C uchidan AB gipotenuzaga perpendikulyar chiziq tushirib, uni katta kvadratning qarama-qarshi tomonigacha davom ettiramiz. Kvadrat c₁ · c va c₂ · c to‘g‘ri to‘rtburchaklarga bo‘linadi.',
        formula: 'S₃ = S_chap + S_o‘ng',
      },
      {
        number: 3,
        title: 'Kvadrat va to‘g‘ri to‘rtburchak tengligi',
        explanation:
          'Yordamchi uchburchaklar tengligi (TBT alomati) va bir xil asos-balandlikka ega shakllar xossasidan chap to‘g‘ri to‘rtburchak yuzi b² ga, o‘ng qism yuzi esa a² ga tengligi isbotlanadi.',
        formula: 'S_chap = b²,   S_o‘ng = a²',
      },
      {
        number: 4,
        title: 'Umumiy yuzalar xulosasi',
        explanation:
          'Gipotenuza kvadratining yuzi uni tashkil etuvchi ikki to‘g‘ri to‘rtburchak yuzlari yig‘indisiga teng bo‘lgani uchun Pifagor tengligi kelib chiqadi.',
        formula: 'c² = S_chap + S_o‘ng = b² + a²',
      },
    ],
  },
];

export type ExampleCategory = 'all' | 'triples' | 'radicals_coords' | 'practical';

export interface MathExample {
  id: string;
  index: string;
  category: Exclude<ExampleCategory, 'all'>;
  categoryLabel: string;
  topicLabel: string;
  title: string;
  problemText: string;
  given: string[];
  steps: string[];
  answer: string;
  diagramType: 'triangle' | 'coordinate' | 'ladder';
  diagramData: {
    aLabel: string;
    bLabel: string;
    cLabel: string;
    aVal: number;
    bVal: number;
    highlightTarget: 'a' | 'b' | 'c';
    pointA?: string;
    pointB?: string;
  };
}

export const EXAMPLE_FILTERS: { id: ExampleCategory; label: string }[] = [
  { id: 'all', label: 'Barchasi (6)' },
  { id: 'triples', label: 'Pifagor uchliklari' },
  { id: 'radicals_coords', label: 'Ildiz va koordinata' },
  { id: 'practical', label: 'Amaliy masala' },
];

export const EXAMPLES: MathExample[] = [
  {
    id: 'triple-345',
    index: '01',
    category: 'triples',
    categoryLabel: 'Pifagor uchligi',
    topicLabel: 'Gipotenuzani topish',
    title: 'Klassik 3–4–5 uchburchagi',
    problemText:
      'To‘g‘ri burchakli uchburchakning katetlari 3 sm va 4 sm ga teng. Uning gipotenuzasi uzunligini toping.',
    given: ['a = 3 sm', 'b = 4 sm', '∠C = 90°'],
    steps: [
      'Pifagor formulasini yozamiz: c² = a² + b²',
      'Qiymatlarni qo‘yamiz: c² = 3² + 4² = 9 + 16 = 25',
      'Ikkala tomondan kvadrat ildiz olamiz: c = √25 = 5',
    ],
    answer: 'c = 5 sm',
    diagramType: 'triangle',
    diagramData: {
      aLabel: 'a = 3 sm',
      bLabel: 'b = 4 sm',
      cLabel: 'c = 5 sm',
      aVal: 3,
      bVal: 4,
      highlightTarget: 'c',
    },
  },
  {
    id: 'triple-51213',
    index: '02',
    category: 'triples',
    categoryLabel: 'Pifagor uchligi',
    topicLabel: 'Katetni topish',
    title: '5–12–13 uchburchagida noma’lum katet',
    problemText:
      'Gipotenuzasi 13 sm va bir kateti 5 sm bo‘lgan to‘g‘ri burchakli uchburchakning ikkinchi katetini hisoblang.',
    given: ['a = 5 sm', 'c = 13 sm', '∠C = 90°'],
    steps: [
      'Formulada b katetni ajratamiz: b² = c² − a²',
      'Qiymatlarni qo‘yamiz: b² = 13² − 5² = 169 − 25 = 144',
      'Kvadrat ildiz chiqaramiz: b = √144 = 12',
    ],
    answer: 'b = 12 sm',
    diagramType: 'triangle',
    diagramData: {
      aLabel: 'a = 5 sm',
      bLabel: 'b = 12 sm',
      cLabel: 'c = 13 sm',
      aVal: 5,
      bVal: 12,
      highlightTarget: 'b',
    },
  },
  {
    id: 'triple-81517',
    index: '03',
    category: 'triples',
    categoryLabel: 'Pifagor uchligi',
    topicLabel: 'Gipotenuzani topish',
    title: '8–15–17 to‘g‘ri burchakli maydon diagonali',
    problemText:
      'To‘g‘ri to‘rtburchak shaklidagi bog‘ning eni 8 m va bo‘yi 15 m. Qarshisidagi ikki burchakni bog‘lovchi yo‘lak uzunligini toping.',
    given: ['a = 8 m', 'b = 15 m', '∠C = 90°'],
    steps: [
      'Diagonal to‘g‘ri burchakli uchburchak gipotenuzasidir: c² = a² + b²',
      'Hisoblaymiz: c² = 8² + 15² = 64 + 225 = 289',
      'Ildiz olamiz: c = √289 = 17',
    ],
    answer: 'c = 17 m',
    diagramType: 'triangle',
    diagramData: {
      aLabel: 'a = 8 m',
      bLabel: 'b = 15 m',
      cLabel: 'c = 17 m',
      aVal: 8,
      bVal: 15,
      highlightTarget: 'c',
    },
  },
  {
    id: 'radical-example',
    index: '04',
    category: 'radicals_coords',
    categoryLabel: 'Irratsional natija',
    topicLabel: 'Ildiz va o‘nli kasr',
    title: 'Aniq ildiz ko‘rinishidagi gipotenuza',
    problemText:
      'Katetlari 4 sm va 6 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasini aniq ildiz va taqribiy o‘nli kasr shaklida toping.',
    given: ['a = 4 sm', 'b = 6 sm', '∠C = 90°'],
    steps: [
      'Pifagor teoremasi: c² = 4² + 6² = 16 + 36 = 52',
      'Ildizni soddalashtiramiz: c = √52 = √(4 · 13) = 2√13',
      'Taqribiy qiymati: c ≈ 7.21 sm',
    ],
    answer: 'c = 2√13 ≈ 7.21 sm',
    diagramType: 'triangle',
    diagramData: {
      aLabel: 'a = 4 sm',
      bLabel: 'b = 6 sm',
      cLabel: 'c = 2√13',
      aVal: 4,
      bVal: 6,
      highlightTarget: 'c',
    },
  },
  {
    id: 'coord-distance',
    index: '05',
    category: 'radicals_coords',
    categoryLabel: 'Koordinata tekisligi',
    topicLabel: 'Ikki nuqta orasidagi masofa',
    title: 'A(1; 2) va B(7; 10) nuqtalar orasidagi masofa',
    problemText:
      'Dekart koordinatalar sistemasida berilgan A(1; 2) va B(7; 10) nuqtalar orasidagi eng qisqa masofani aniqlang.',
    given: ['A(1; 2)', 'B(7; 10)', 'Δx = 7 − 1 = 6,  Δy = 10 − 2 = 8'],
    steps: [
      'Gorizontal va vertikal siljishlar to‘g‘ri burchakli uchburchak katetlarini beradi: a = 6, b = 8',
      'Masofa formulasi (Pifagor): d² = (Δx)² + (Δy)² = 6² + 8² = 36 + 64 = 100',
      'Masofa: d = √100 = 10 birlik',
    ],
    answer: 'd = 10 birlik',
    diagramType: 'coordinate',
    diagramData: {
      aLabel: 'Δx = 6',
      bLabel: 'Δy = 8',
      cLabel: 'd = 10',
      aVal: 6,
      bVal: 8,
      highlightTarget: 'c',
      pointA: 'A(1; 2)',
      pointB: 'B(7; 10)',
    },
  },
  {
    id: 'practical-ladder',
    index: '06',
    category: 'practical',
    categoryLabel: 'Amaliy masala',
    topicLabel: 'Devor va narvon',
    title: 'Devorga suyangan narvon balandligi',
    problemText:
      'Uzunligi 10 m bo‘lgan narvonning pastki uchi tik devor asosidan 6 m uzoqlikda joylashgan. Narvonning yuqori uchi devorning necha metr balandligiga yetadi?',
    given: ['Narvon (gipotenuza) c = 10 m', 'Masofa (katet) a = 6 m', 'Devor yerga tik (90°)'],
    steps: [
      'Devor balandligi b noma’lum katetdir: b² = c² − a²',
      'Qiymatlarni qo‘yamiz: b² = 10² − 6² = 100 − 36 = 64',
      'Ildiz olamiz: b = √64 = 8',
    ],
    answer: 'h = 8 m',
    diagramType: 'ladder',
    diagramData: {
      aLabel: 'a = 6 m',
      bLabel: 'h = 8 m',
      cLabel: 'c = 10 m',
      aVal: 6,
      bVal: 8,
      highlightTarget: 'b',
    },
  },
];
