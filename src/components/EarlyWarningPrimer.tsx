import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COUNTRY_METRICS } from '../data/countryMetrics';
import type { PageRoute } from './Story2Page';

interface EarlyWarningPrimerProps {
  onNavigate?: (page: PageRoute, scrollId?: string) => void;
}

export const EarlyWarningPrimer: React.FC<EarlyWarningPrimerProps> = ({ onNavigate }) => {
  const [maskView, setMaskView] = useState<'coast' | 'rivers' | 'rain'>('coast');

  const nigeria = COUNTRY_METRICS['566'];
  const brazil = COUNTRY_METRICS['076'];

  // Dynamic visual dots for Nigeria (~23 grid boxes, 9 live thermometers)
  const nigeriaBoxes = Array.from({ length: 24 }, (_, idx) => idx);
  const nigeriaLiveBoxIndices = new Set([1, 4, 7, 10, 13, 15, 18, 20, 22]);

  // Dynamic visual dots for Brazil (170 archived represented as 68 dots [1 dot = ~2.5 stations] -> 11 live glowing)
  const brazilDotsTotal = 68;
  const brazilLiveDots = Math.max(
    1,
    Math.round(((brazil?.tmaxActive ?? 27) / Math.max(1, brazil?.tmaxTotal ?? 170)) * brazilDotsTotal)
  );

  const maskCards = {
    coast: {
      title: '41 Landlocked Nations Masked Out',
      badge: 'Coastal Surge Check',
      summary:
        'Countries with zero ocean coastline (like Ethiopia, Bolivia, Nepal, and Switzerland) never count as missing coastal tide gauges.',
      exampleRight: 'Shown as Neutral Grey (N/A) on Surge Map',
    },
    rivers: {
      title: '12 Riverless Deserts & Ice Regions Masked Out',
      badge: 'River Flood Check',
      summary:
        'Hyper-arid deserts without year-round rivers (like Libya or Kuwait) are marked N/A—while populated river basins that withhold data (like Asia) count as real gaps.',
      exampleRight: 'Only year-round river basins are scored',
    },
    rain: {
      title: 'Tropical Countries Never Penalized for Snow',
      badge: 'Weather Variables Check',
      summary:
        'Every map only scores air thermometers and rain gauges—two variables that apply across every inhabited region on Earth.',
      exampleRight: 'Air temp & rain only (snow excluded)',
    },
  }[maskView];

  return (
    <section id="primer" className="border-t border-[#DFD9CE] pt-10 pb-12">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
              Part 1B · Visual Reading Guide
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-stone-900">
              Three Visual Rules Before You Explore the Maps
            </h2>
            <p className="mt-1.5 text-sm text-stone-600">
              How we score every country fairly—without confusing deserts for missing rivers or old archives for live warnings.
            </p>
          </div>

          {onNavigate && (
            <div className="flex flex-wrap items-center gap-4 text-xs shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('story', 'story2-detection')}
                className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-stone-900 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <span>Read Domino 1: Detection</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href="#glossary-ref"
                className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-stone-900 hover:underline underline-offset-4 whitespace-nowrap"
              >
                <span>Glossary &amp; raw datasets</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* 3 Visual Rule Diagrams */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* VISUAL 1: What is a 200x200 km Grid Box? */}
          <div className="border border-[#DFD9CE] bg-[#FBF9F5] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                <span>Rule 01 · What Is a “Grid Box”?</span>
                <span className="font-mono text-[#9A3412]">Min 1 / box</span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-medium text-stone-900">
                1 Live Thermometer Every 200 × 200 km
              </h3>

              {/* Illustrated 200x200 km Grid Diagram */}
              <div className="mt-3 border border-[#DFD9CE] bg-[#F7F4EC] p-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-stone-600 mb-2">
                  <span>Nigeria (~{Math.round(nigeria?.gbonCells ?? 23)} grid boxes)</span>
                  <span className="text-[#C2410C] font-semibold">
                    {nigeria?.tmaxActive ?? 9} live sensors
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1">
                  {nigeriaBoxes.map((boxIdx) => {
                    const hasSensor = nigeriaLiveBoxIndices.has(boxIdx);
                    return (
                      <div
                        key={boxIdx}
                        title={hasSensor ? 'Grid box with 1 live thermometer' : 'Empty grid box (no live thermometer)'}
                        className={`h-6 border flex items-center justify-center ${
                          hasSensor
                            ? 'bg-[#0F766E]/15 border-[#0F766E]'
                            : 'bg-[#EFEAE0] border-[#D6CEBE]'
                        }`}
                      >
                        {hasSensor ? (
                          <span className="w-2 h-2 bg-[#0F766E]" />
                        ) : (
                          <span className="w-1 h-1 bg-stone-400/50" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-stone-500">
                  <span>■ Covered box (9)</span>
                  <span>□ Blank box (14) · 0.40/box</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Every country is sliced into <strong>200 × 200 km squares</strong> (roughly 3 hours’ drive across). Global safety rules expect at least <strong>1 live thermometer in every square</strong>. Nigeria spans ~23 squares yet has only 9 live thermometers.
            </p>
          </div>

          {/* VISUAL 2: Live vs. Dark Sensors */}
          <div className="border border-[#DFD9CE] bg-[#FBF9F5] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                <span>Rule 02 · Live vs. Dark Sensors</span>
                <span className="font-mono text-[#D97706]">-84% silent</span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-medium text-stone-900">
                Built Decades Ago ≠ Warning Today
              </h3>

              {/* Fading Dots Diagram */}
              <div className="mt-3 border border-[#DFD9CE] bg-[#F7F4EC] p-3">
                <div className="flex items-center justify-between text-[11px] font-mono text-stone-600 mb-2">
                  <span>Brazil: {brazil?.tmaxTotal ?? 170} built</span>
                  <span className="text-[#D97706] font-semibold">
                    {brazil?.tmaxActive ?? 27} live today
                  </span>
                </div>
                <div className="grid grid-cols-17 gap-1 py-1" style={{ gridTemplateColumns: 'repeat(17, minmax(0, 1fr))' }}>
                  {Array.from({ length: brazilDotsTotal }, (_, idx) => {
                    const isLive = idx < brazilLiveDots;
                    return (
                      <span
                        key={idx}
                        className={`h-2.5 w-full ${
                          isLive
                            ? 'bg-[#D97706]'
                            : 'bg-[#D6CEBE]/75'
                        }`}
                      />
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-stone-500">
                  <span>Amber = Live feed (2020–26)</span>
                  <span>Grey = Went silent (143)</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Old weather maps count every sensor built since 1900. Here, we check who actually sent readings in <strong>2020–2026</strong>. When 143 of Brazil’s 170 thermometers stop sending data, a “full” map goes silent.
            </p>
          </div>

          {/* VISUAL 3: Fair Comparison Masks */}
          <div className="border border-[#DFD9CE] bg-[#FBF9F5] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                <span>Rule 03 · Fair Geography Masks</span>
                <span className="font-mono text-[#0F766E]">No false gaps</span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-medium text-stone-900">
                Geography Is Never Counted as a Failure
              </h3>

              {/* Interactive Mask Switcher */}
              <div className="mt-3 border border-[#DFD9CE] bg-[#F7F4EC] p-3 space-y-3">
                <div className="grid grid-cols-3 gap-1 bg-[#EFEAE0] p-1 border border-[#D6CEBE]">
                  {(
                    [
                      { id: 'coast', label: 'No Coast' },
                      { id: 'rivers', label: 'No Rivers' },
                      { id: 'rain', label: 'No Snow' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setMaskView(t.id)}
                      className={`py-1 text-[11px] font-medium cursor-pointer transition-colors ${
                        maskView === t.id
                          ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Simple SVG Diagram per Mask */}
                <div className="h-14 flex items-center justify-between gap-3 bg-[#FBF9F5] border border-[#DFD9CE] px-3">
                  <svg viewBox="0 0 88 44" className="w-20 h-11 shrink-0" aria-hidden="true">
                    {maskView === 'coast' && (
                      <g>
                        <path d="M 8 36 L 26 14 L 40 28 L 56 10 L 80 36 Z" fill="#D6CEBE" />
                        <text x="44" y="34" textAnchor="middle" fontSize="8" fill="#44403C" fontFamily="monospace">
                          INLAND
                        </text>
                      </g>
                    )}
                    {maskView === 'rivers' && (
                      <g>
                        <path d="M 6 32 Q 44 26 82 32 L 82 38 L 6 38 Z" fill="#E5D39E" />
                        <line x1="12" y1="22" x2="76" y2="22" stroke="#D6CEBE" strokeWidth="2" strokeDasharray="3 3" />
                        <text x="44" y="15" textAnchor="middle" fontSize="8" fill="#78716C" fontFamily="monospace">
                          ARID / DRY
                        </text>
                      </g>
                    )}
                    {maskView === 'rain' && (
                      <g>
                        <circle cx="24" cy="18" r="8" fill="#D97706" fillOpacity="0.85" />
                        <line x1="50" y1="14" x2="46" y2="30" stroke="#2563EB" strokeWidth="2" />
                        <line x1="60" y1="14" x2="56" y2="30" stroke="#2563EB" strokeWidth="2" />
                        <line x1="70" y1="14" x2="66" y2="30" stroke="#2563EB" strokeWidth="2" />
                      </g>
                    )}
                  </svg>
                  <div className="text-[11px] leading-tight">
                    <div className="font-semibold text-stone-900">{maskCards.badge}</div>
                    <div className="text-stone-500 mt-0.5">{maskCards.exampleRight}</div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              <strong className="text-stone-900">{maskCards.title}:</strong> {maskCards.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
