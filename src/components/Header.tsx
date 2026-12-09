export type SectionTab = 'formula' | 'isbotlar' | 'masalalar' | 'kalkulyator';

export const NAV_TABS: { id: SectionTab; label: string }[] = [
  { id: 'formula', label: 'Asosiy formula' },
  { id: 'isbotlar', label: 'Isbotlar' },
  { id: 'masalalar', label: 'Masalalar' },
  { id: 'kalkulyator', label: 'Kalkulyator' },
];

interface HeaderProps {
  activeTab: SectionTab;
  onSelectTab: (tab: SectionTab) => void;
}

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#05070E]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand with user logo */}
        <button
          type="button"
          onClick={() => onSelectTab('formula')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <img
            src="/assets/aistudio/image_519e39b5.png"
            alt="Leader Math logotipi"
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-full border border-cyan-400/40 object-cover"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Leader Math
          </span>
        </button>

        {/* Zone 2: Separate window navigation tabs (desktop) */}
        <nav
          aria-label="Asosiy bo‘limlar"
          role="tablist"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectTab(tab.id)}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'text-cyan-300 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('kalkulyator')}
            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-500 to-fuchsia-600 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            Tez hisoblash
          </button>
        </div>
      </div>
    </header>
  );
}
