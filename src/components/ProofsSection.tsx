import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROOFS, ProofId } from '../data/uzbekContent';
import { ProofDiagram } from './ProofDiagrams';

export function ProofsSection() {
  const [selectedProofId, setSelectedProofId] = useState<ProofId>('rearrangement');
  const [activeStep, setActiveStep] = useState<number>(4);
  const [rearrangedAlt, setRearrangedAlt] = useState<boolean>(false);

  const activeProof = PROOFS.find((p) => p.id === selectedProofId) ?? PROOFS[0];

  const handleSelectProof = (id: ProofId) => {
    setSelectedProofId(id);
    setActiveStep(4);
    setRearrangedAlt(false);
  };

  return (
    <section id="isbotlar" aria-label="Isbotlar oynasi" className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-400">
            Vizual va algebraik dalillar <span aria-hidden="true">·</span> 4 ta klassik usul
          </p>
          <h1 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Pifagor teoremasining isbotlari
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Teoremani tushunish uchun quyidagi to‘rtta mustaqil isbot usulidan birini tanlang va har
            bir bosqichda geometrik shakl qanday o‘zgarishini kuzating.
          </p>
        </div>

        {/* Segmented Tab Controls */}
        <div
          role="tablist"
          aria-label="Isbot usullari"
          className="mt-8 grid grid-cols-1 gap-1.5 rounded-xl border border-slate-800 bg-[#0B1020] p-1.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROOFS.map((proof) => {
            const isSelected = proof.id === selectedProofId;
            return (
              <button
                key={proof.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`proof-panel-${proof.id}`}
                id={`proof-tab-${proof.id}`}
                onClick={() => handleSelectProof(proof.id)}
                className={`rounded-lg px-3.5 py-2.5 text-left text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-center sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-fuchsia-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {proof.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Active Proof Stage & Steps */}
        <div
          id={`proof-panel-${activeProof.id}`}
          role="tabpanel"
          aria-labelledby={`proof-tab-${activeProof.id}`}
          className="mt-6 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-slate-800 bg-[#0B1020] p-4 sm:p-6 lg:grid-cols-12 lg:p-8"
        >
          {/* Left: Visual Diagram Stage */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-800 bg-[#070B16] p-4 sm:p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-300">
                Bosqich: <span className="font-mono-math font-semibold text-white">{activeStep} / 4</span>
              </span>

              {activeProof.id === 'rearrangement' && (
                <button
                  type="button"
                  onClick={() => setRearrangedAlt((prev) => !prev)}
                  aria-pressed={rearrangedAlt}
                  className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20 whitespace-nowrap shrink-0"
                >
                  {rearrangedAlt ? 'Dastlabki c² ko‘rinishi' : 'Qayta joylashtirilgan a² + b²'}
                </button>
              )}
            </div>

            <div className="my-4 flex flex-1 items-center justify-center">
              <ProofDiagram
                proofId={activeProof.id}
                activeStep={activeStep}
                rearrangedAlt={rearrangedAlt}
              />
            </div>

            {/* Step Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                disabled={activeStep === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#0B1020] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Oldingi
              </button>

              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((stepNum) => (
                  <button
                    key={stepNum}
                    type="button"
                    onClick={() => setActiveStep(stepNum)}
                    aria-label={`${stepNum}-qadamga o‘tish`}
                    className={`h-7 w-7 rounded-md font-mono-math text-xs font-semibold transition-colors ${
                      activeStep === stepNum
                        ? 'bg-cyan-400 text-slate-950'
                        : 'border border-slate-700 bg-[#0B1020] text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {stepNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveStep((s) => Math.min(4, s + 1))}
                disabled={activeStep === 4}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-[#0B1020] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                Keyingi
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Step-by-Step Academic Explanation */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
                {activeProof.title}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-cyan-300">{activeProof.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{activeProof.summary}</p>

              <ol className="mt-6 space-y-3">
                {activeProof.steps.map((step) => {
                  const isCurrent = step.number === activeStep;
                  return (
                    <li key={step.number}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(step.number)}
                        className={`w-full rounded-xl border p-4 text-left transition-colors ${
                          isCurrent
                            ? 'border-cyan-400/50 bg-cyan-500/10'
                            : 'border-slate-800 bg-[#070B16] hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-semibold text-white">
                            {step.number}-qadam. {step.title}
                          </span>
                          {isCurrent && (
                            <span className="font-mono-math text-[11px] font-semibold text-cyan-300 whitespace-nowrap shrink-0">
                              Faol bosqich
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                          {step.explanation}
                        </p>
                        <div className="mt-2.5 break-words font-mono-math text-xs font-semibold text-fuchsia-300 sm:text-sm">
                          {step.formula}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
