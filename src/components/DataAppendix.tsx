import React, { useMemo, useState } from 'react';
import { ArrowLeft, Download, Search } from 'lucide-react';
import { RegionId } from '../data/climateBlindSpots';
import { SIDS_BENCHMARKS, SIDS_TERRITORIES, SidsRegion } from '../data/sidsData';
import { EarlyWarningPrimer } from './EarlyWarningPrimer';
import { MeasurementGuide } from './MeasurementGuide';
import { DatasetGlossary } from './DatasetGlossary';
import { DatasetInventory } from './DatasetInventory';
import { RegionalBenchmarks } from './RegionalBenchmarks';
import type { PageRoute } from './Story2Page';

interface DataAppendixProps {
  selectedRegion: RegionId;
  onSelectRegion: (region: RegionId) => void;
  selectedCountryKey: string;
  onSelectCountryKey: (countryKey: string) => void;
  onExportJson: () => void;
  onNavigate: (page: PageRoute, scrollId?: string) => void;
}

export const DataAppendix: React.FC<DataAppendixProps> = ({
  selectedRegion,
  onSelectRegion,
  selectedCountryKey,
  onSelectCountryKey,
  onExportJson,
  onNavigate,
}) => {
  const [sidsFilter, setSidsFilter] = useState<'all' | SidsRegion>('all');
  const [sidsSearch, setSidsSearch] = useState('');

  const filteredSids = useMemo(() => {
    const q = sidsSearch.trim().toLowerCase();
    return SIDS_TERRITORIES.filter((s) => {
      if (sidsFilter !== 'all' && s.region !== sidsFilter) return false;
      if (!q) return true;
      return s.name.toLowerCase().includes(q) || s.region.toLowerCase().includes(q);
    }).sort(
      (a, b) =>
        a.tmaxActive + a.igraActive - (b.tmaxActive + b.igraActive) ||
        (b.population ?? 0) - (a.population ?? 0)
    );
  }, [sidsFilter, sidsSearch]);

  const sidsRegionCounts = useMemo(
    () => ({
      all: SIDS_TERRITORIES.length,
      Caribbean: SIDS_TERRITORIES.filter((s) => s.region === 'Caribbean').length,
      Pacific: SIDS_TERRITORIES.filter((s) => s.region === 'Pacific').length,
      AIMS: SIDS_TERRITORIES.filter((s) => s.region === 'AIMS').length,
    }),
    []
  );

  return (
    <div className="pt-8 pb-16">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DFD9CE]">
        <button
          type="button"
          onClick={() => onNavigate('story')}
          className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 hover:text-stone-900 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Story</span>
        </button>

        <button
          type="button"
          onClick={onExportJson}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-stone-900 text-[#FBF9F5] hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Export Full Dataset (JSON)</span>
        </button>
      </div>

      {/* Methodology & Data Hero */}
      <section className="pt-8 pb-10 border-b border-[#DFD9CE]">
        <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Methodology &amp; Data · Rules, Sensors, Glossaries &amp; Full Spreadsheets
        </p>
        <h1
          className="mt-2 font-serif font-medium tracking-tight text-stone-900 leading-[1.08]"
          style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', textWrap: 'balance' }}
        >
          How Sensors Measure, Visual Scoring Rules &amp; Complete Country Data
        </h1>
        <p className="mt-4 text-base text-stone-700 leading-relaxed max-w-3xl">
          All non-narrative reference material lives here so the main story stays visual and direct. Jump to any section below:
        </p>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          <a
            href="#primer"
            className="px-3 py-1.5 border border-[#D6CEBE] bg-[#F4F0E8] hover:bg-[#EFEAE0] text-stone-900 font-medium"
          >
            Visual Reading Rules
          </a>
          <a
            href="#methodology-sensors"
            className="px-3 py-1.5 border border-[#D6CEBE] bg-[#F4F0E8] hover:bg-[#EFEAE0] text-stone-900 font-medium"
          >
            How Sensors Measure
          </a>
          <a
            href="#benchmarks"
            className="px-3 py-1.5 border border-[#D6CEBE] bg-[#F4F0E8] hover:bg-[#EFEAE0] text-stone-900 font-medium"
          >
            177-Territory Country Table
          </a>
          <a
            href="#appendix-sids-table"
            className="px-3 py-1.5 border border-[#D6CEBE] bg-[#F4F0E8] hover:bg-[#EFEAE0] text-stone-900 font-medium"
          >
            40 Small Island States Table
          </a>
          <a
            href="#glossary-ref"
            className="px-3 py-1.5 border border-[#D6CEBE] bg-[#F4F0E8] hover:bg-[#EFEAE0] text-stone-900 font-medium"
          >
            Datasets &amp; Acronyms Glossary
          </a>
          <a
            href="#remedies"
            className="px-3 py-1.5 border border-[#D6CEBE] bg-[#F4F0E8] hover:bg-[#EFEAE0] text-stone-900 font-medium"
          >
            Dataset Governance Matrix
          </a>
        </div>
      </section>

      {/* 1. Visual Reading Rules (Moved off main narrative) */}
      <EarlyWarningPrimer onNavigate={onNavigate} />

      {/* 2. Always-Visible Vertical Sensor Measurement Table */}
      <div id="methodology-sensors">
        <MeasurementGuide />
      </div>

      {/* 3. Complete 177-Country Audit + Regional Bar Benchmarks */}
      <RegionalBenchmarks
        selectedRegion={selectedRegion}
        onSelectRegion={onSelectRegion}
        selectedCountryKey={selectedCountryKey}
        onSelectCountryKey={onSelectCountryKey}
      />

      {/* 4. Complete 40-SIDS Searchable Audit Table */}
      <section id="appendix-sids-table" className="py-10 border-t border-b border-[#DFD9CE]">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
            Reference Table A2 · 40 Small Island Developing States (SIDS)
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-stone-900">
            Island-by-Island Sensor Records ({SIDS_BENCHMARKS.totalTerritories} Territories)
          </h2>
          <p className="mt-1.5 text-sm text-stone-600 max-w-3xl">
            Live (2020–2026) vs. historical station counts across surface thermometers, rain gauges, weather balloons, coastal surge gauges, and INFORM risk scores.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center p-1 bg-[#EFEAE0] border border-[#DFD9CE] w-fit">
            {(
              [
                { id: 'all', label: `All SIDS (${sidsRegionCounts.all})` },
                { id: 'Caribbean', label: `Caribbean (${sidsRegionCounts.Caribbean})` },
                { id: 'Pacific', label: `Pacific (${sidsRegionCounts.Pacific})` },
                { id: 'AIMS', label: `AIMS (${sidsRegionCounts.AIMS})` },
              ] as { id: 'all' | SidsRegion; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSidsFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  sidsFilter === tab.id
                    ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                    : 'text-stone-600 hover:text-stone-900 border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={sidsSearch}
              onChange={(e) => setSidsSearch(e.target.value)}
              placeholder="Search island state..."
              aria-label="Search SIDS territories"
              className="w-full bg-[#FBF9F5] border border-[#DFD9CE] pl-8 pr-3 py-1.5 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-700"
            />
          </div>
        </div>

        <div className="border border-[#DFD9CE] bg-[#FBF9F5] overflow-x-auto max-h-[460px] overflow-y-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#F4F0E8] border-b border-[#DFD9CE] text-[11px] uppercase tracking-wider text-stone-600 sticky top-0 z-10">
              <tr>
                <th className="py-3 px-4 font-semibold">Island / State</th>
                <th className="py-3 px-3 font-semibold">Sub-Region</th>
                <th className="py-3 px-3 font-semibold text-right">Population</th>
                <th className="py-3 px-3 font-semibold text-right">Thermometers</th>
                <th className="py-3 px-3 font-semibold text-right">Rain Gauges</th>
                <th className="py-3 px-3 font-semibold text-right">Balloons</th>
                <th className="py-3 px-3 font-semibold text-right">Surge Gauges</th>
                <th className="py-3 px-4 font-semibold text-right">INFORM Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0]">
              {filteredSids.map((s) => (
                <tr key={s.id} className="hover:bg-[#F7F4ED]">
                  <td className="py-2.5 px-4 font-medium text-stone-900 whitespace-nowrap">
                    {s.name}
                  </td>
                  <td className="py-2.5 px-3 text-stone-600 whitespace-nowrap">{s.region}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums text-stone-700">
                    {s.population ? s.population.toLocaleString() : '—'}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                      s.tmaxActive === 0 ? 'text-[#C2410C] font-semibold' : 'text-stone-900'
                    }`}
                  >
                    {s.tmaxActive} / {s.tmaxTotal}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                      s.prcpActive === 0 ? 'text-[#C2410C] font-semibold' : 'text-stone-900'
                    }`}
                  >
                    {s.prcpActive} / {s.prcpTotal}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                      s.igraActive === 0 ? 'text-[#9A3412] font-semibold' : 'text-[#0F766E]'
                    }`}
                  >
                    {s.igraActive} / {s.igraTotal}
                  </td>
                  <td
                    className={`py-2.5 px-3 text-right font-mono tabular-nums ${
                      s.tideRecent === 0 ? 'text-[#D97706]' : 'text-stone-900'
                    }`}
                  >
                    {s.tideRecent} / {s.tideRlr}
                  </td>
                  <td className="py-2.5 px-4 text-right font-mono tabular-nums text-stone-700">
                    {s.informRisk !== null ? `${s.informRisk.toFixed(1)}/10` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Datasets & Acronyms Glossary */}
      <div id="glossary-ref">
        <DatasetGlossary />
      </div>

      {/* 6. Dataset Governance Matrix */}
      <DatasetInventory />

      <div className="pt-8 border-t border-[#DFD9CE] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('story')}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-stone-900 text-[#FBF9F5] hover:bg-stone-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Story</span>
        </button>

        <button
          type="button"
          onClick={onExportJson}
          className="inline-flex items-center gap-2 text-xs font-semibold text-stone-900 hover:underline underline-offset-4 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Download Raw JSON Audit</span>
        </button>
      </div>
    </div>
  );
};
