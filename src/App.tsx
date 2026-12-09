import { useState } from 'react';
import { Header, NAV_TABS, SectionTab } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProofsSection } from './components/ProofsSection';
import { ExamplesSection } from './components/ExamplesSection';
import { CalculatorPreset, CalculatorSection } from './components/CalculatorSection';

export default function App() {
  const [activeTab, setActiveTab] = useState<SectionTab>('formula');
  const [calculatorPreset, setCalculatorPreset] = useState<CalculatorPreset | null>(null);

  const handleSelectTab = (tab: SectionTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadInCalculator = (preset: CalculatorPreset) => {
    setCalculatorPreset({ ...preset });
    setActiveTab('kalkulyator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#05070E] text-slate-100 [background-image:radial-gradient(ellipse_at_top,rgba(34,211,238,0.09),rgba(217,70,239,0.04)_45%,transparent_75%)]">
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />

      <main className="flex-1">
        {/* Mobile separate-window selector (non-sticky, clean 2x2 grid) */}
        <div className="border-b border-slate-800/80 bg-[#070B16] px-4 py-3 md:hidden">
          <div
            role="tablist"
            aria-label="Bo‘lim oynalari"
            className="mx-auto grid max-w-6xl grid-cols-2 gap-2"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white'
                      : 'border border-slate-800 bg-[#0B1020] text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Window View per Section */}
        <div role="tabpanel" aria-label={NAV_TABS.find((t) => t.id === activeTab)?.label}>
          {activeTab === 'formula' && (
            <HeroSection
              onOpenProofs={() => handleSelectTab('isbotlar')}
              onOpenCalculator={() => handleSelectTab('kalkulyator')}
            />
          )}
          {activeTab === 'isbotlar' && <ProofsSection />}
          {activeTab === 'masalalar' && (
            <ExamplesSection onLoadInCalculator={handleLoadInCalculator} />
          )}
          {activeTab === 'kalkulyator' && (
            <CalculatorSection externalPreset={calculatorPreset} />
          )}
        </div>
      </main>

      <footer className="border-t border-slate-800/90 bg-[#05070E] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-slate-300">
            <span>Leader Math · Pifagor teoremasi</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://t.me/Leader_Math_M"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-cyan-300 hover:text-cyan-200 hover:underline underline-offset-4"
            >
              Telegram kanal: @Leader_Math_M
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`transition-colors ${
                  activeTab === tab.id ? 'font-semibold text-cyan-300' : 'hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
