import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import {
  CROSS_DOMAIN_SCORECARD,
  getRegionForCountry,
  REGION_BENCHMARKS,
  RegionId,
} from '../data/climateBlindSpots';
import { COUNTRY_METRICS, CountryMetric } from '../data/countryMetrics';
import { diagnoseCountryFailure, FAILURE_MODE_META } from '../data/failureModes';

interface RegionalBenchmarksProps {
  selectedRegion: RegionId;
  onSelectRegion: (region: RegionId) => void;
  selectedCountryKey: string;
  onSelectCountryKey: (countryKey: string) => void;
}

const CHART_REGIONS: RegionId[] = [
  'north-america',
  'europe',
  'oceania',
  'asia',
  'south-america',
  'africa',
];

type CountrySortKey = 'name' | 'tmaxDensity' | 'prcpDensity' | 'tideRlr' | 'areaKm2';

const ALL_COUNTRIES: CountryMetric[] = Object.values(COUNTRY_METRICS);

export const RegionalBenchmarks: React.FC<RegionalBenchmarksProps> = ({
  selectedRegion,
  onSelectRegion,
  selectedCountryKey,
  onSelectCountryKey,
}) => {
  const [metric, setMetric] = useState<'tmax' | 'prcp'>('tmax');
  const [scaleMode, setScaleMode] = useState<'log' | 'linear'>('log');
  const [tableScope, setTableScope] = useState<'region' | 'country'>('country');
  const [countrySearch, setCountrySearch] = useState('');
  const [countryRegionFilter, setCountryRegionFilter] = useState<'all' | RegionId>('all');
  const [sortKey, setSortKey] = useState<CountrySortKey>('tmaxDensity');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const maxVal = metric === 'tmax' ? 55 : 130;

  const computePct = (val: number): number => {
    if (scaleMode === 'linear') {
      return Math.min(100, (val / maxVal) * 100);
    }
    const minLog = Math.log10(0.5);
    const maxLog = Math.log10(maxVal);
    const valLog = Math.log10(Math.max(0.5, val));
    return Math.max(2, Math.min(100, ((valLog - minLog) / (maxLog - minLog)) * 100));
  };

  const benchmarkLinePct = computePct(1.0);

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    const list = ALL_COUNTRIES.filter((c) => {
      if (countryRegionFilter !== 'all') {
        const reg = getRegionForCountry(c.key, c.name);
        if (reg !== countryRegionFilter) return false;
      }
      if (!q) return true;
      return c.name.toLowerCase().includes(q);
    });

    list.sort((a, b) => {
      let diff = 0;
      if (sortKey === 'name') {
        diff = a.name.localeCompare(b.name);
      } else if (sortKey === 'tmaxDensity') {
        diff = a.tmaxActive / a.gbonCells - b.tmaxActive / b.gbonCells;
      } else if (sortKey === 'prcpDensity') {
        diff = a.prcpActive / a.gbonCells - b.prcpActive / b.gbonCells;
      } else if (sortKey === 'tideRlr') {
        const va = a.isLandlocked ? -1 : a.tideRlr ?? 0;
        const vb = b.isLandlocked ? -1 : b.tideRlr ?? 0;
        diff = va - vb;
      } else if (sortKey === 'areaKm2') {
        diff = a.areaKm2 - b.areaKm2;
      }
      return sortAsc ? diff : -diff;
    });

    return list;
  }, [countrySearch, countryRegionFilter, sortKey, sortAsc]);

  const handleSort = (key: CountrySortKey) => {
    if (sortKey === key) {
      setSortAsc((v) => !v);
    } else {
      setSortKey(key);
      setSortAsc(key === 'name' || key === 'tmaxDensity' || key === 'prcpDensity');
    }
  };

  return (
    <section id="benchmarks" className="border-t border-[#DFD9CE] pt-12 pb-14">
      <div className="flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
              Figure 03 · Observation Benchmarks &amp; Country Audit
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-stone-900">
              Where Networks Meet—or Fail—WMO 200 × 200 km Thresholds
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">
              Archived station density by continent contrasted with a sortable 177-territory audit of live (2020–2026) failures and remedies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center p-1 bg-[#EFEAE0] border border-[#DFD9CE]">
              <button
                type="button"
                onClick={() => setMetric('tmax')}
                className={`px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  metric === 'tmax'
                    ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                    : 'text-stone-600 hover:text-stone-900 border border-transparent'
                }`}
              >
                Temperature (TMAX)
              </button>
              <button
                type="button"
                onClick={() => setMetric('prcp')}
                className={`px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  metric === 'prcp'
                    ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                    : 'text-stone-600 hover:text-stone-900 border border-transparent'
                }`}
              >
                Precipitation (PRCP)
              </button>
            </div>

            <div className="flex items-center p-1 bg-[#EFEAE0] border border-[#DFD9CE]">
              <button
                type="button"
                onClick={() => setScaleMode('log')}
                className={`px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  scaleMode === 'log'
                    ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                    : 'text-stone-600 hover:text-stone-900 border border-transparent'
                }`}
              >
                Log Scale
              </button>
              <button
                type="button"
                onClick={() => setScaleMode('linear')}
                className={`px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  scaleMode === 'linear'
                    ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                    : 'text-stone-600 hover:text-stone-900 border border-transparent'
                }`}
              >
                Linear Scale
              </button>
            </div>
          </div>
        </div>

        {/* Benchmark Bar Chart + Cross-Domain Scorecard Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 border border-[#DFD9CE] bg-[#FBF9F5] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 pb-4 border-b border-[#EFEAE0]">
                <span>
                  {metric === 'tmax'
                    ? 'GHCN-Daily TMAX stations per 40,000 km² cell (archived)'
                    : 'GHCN-Daily PRCP stations per 40,000 km² cell (archived)'}
                </span>
                <span className="font-mono text-[11px]">
                  {scaleMode === 'log' ? 'Log10 axis (0.5 – max)' : 'Linear axis'}
                </span>
              </div>

              <div className="relative mt-6 space-y-4">
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-0 bottom-0 border-l border-dashed border-[#B45309] pointer-events-none z-10"
                  style={{ left: `calc(140px + (100% - 220px) * ${benchmarkLinePct / 100})` }}
                >
                  <span className="absolute -top-5 -translate-x-1/2 bg-[#FBF9F5] px-1.5 font-mono text-[10px] text-[#B45309] whitespace-nowrap">
                    GBON Min = 1.0
                  </span>
                </div>

                {CHART_REGIONS.map((rId) => {
                  const region = REGION_BENCHMARKS[rId];
                  const val = metric === 'tmax' ? region.tmaxPerCell || 0 : region.prcpPerCell || 0;
                  const total = metric === 'tmax' ? region.tmaxStations || 0 : region.prcpStations || 0;
                  const widthPct = computePct(val);
                  const isBelowOne = val < 1.0;
                  const isSelected = selectedRegion === rId;

                  return (
                    <button
                      key={rId}
                      type="button"
                      onClick={() => onSelectRegion(rId)}
                      className={`w-full text-left group grid grid-cols-1 sm:grid-cols-[140px_1fr_80px] items-center gap-2 sm:gap-3 py-1.5 px-1.5 -mx-1.5 transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#EFEAE0]' : 'hover:bg-[#F4F0E8]'
                      }`}
                    >
                      <div className="text-xs font-medium text-stone-900 flex items-center justify-between sm:justify-start gap-2">
                        <span>{region.shortName}</span>
                        {isBelowOne && (
                          <span className="font-mono text-[10px] text-[#B45309] sm:hidden">
                            Below 1.0
                          </span>
                        )}
                      </div>

                      <div className="relative h-6 bg-[#EFEAE0] border border-[#DFD9CE] overflow-hidden">
                        <div
                          className="h-full transition-all duration-200"
                          style={{
                            width: `${widthPct}%`,
                            backgroundColor: isBelowOne
                              ? '#C2410C'
                              : region.id === 'asia'
                                ? '#4338CA'
                                : region.id === 'south-america'
                                  ? '#D97706'
                                  : '#1E3A8A',
                          }}
                        />
                      </div>

                      <div className="text-right font-mono text-xs tabular-nums text-stone-900">
                        <span className="font-semibold">{val}</span>
                        <span className="block text-[10px] text-stone-500">
                          {total.toLocaleString()} stn
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-[#EFEAE0] text-[11px] text-stone-500 leading-relaxed">
              Historical GHCN-Daily totals include inactive stations; in real time, only <strong className="text-stone-800">9%</strong> of WMO Members meet both surface and upper-air GBON compliance.
            </div>
          </div>

          <div className="lg:col-span-5 border border-[#DFD9CE] bg-[#FBF9F5] p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-stone-500 font-medium pb-4 border-b border-[#EFEAE0]">
                Cross-Domain Real-Time Scorecard
              </div>
              <div className="divide-y divide-[#EFEAE0]">
                {CROSS_DOMAIN_SCORECARD.map((item) => (
                  <div key={item.domain} className="py-3.5 first:pt-4 last:pb-0">
                    <div className="text-xs font-semibold text-stone-900">{item.domain}</div>
                    <div className="mt-1 font-mono text-xs text-[#9A3412] font-medium">
                      {item.finding}
                    </div>
                    <p className="mt-1 text-xs text-stone-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Matrix Table: Toggle between 177 Countries and 7 Regions */}
        <div className="border border-[#DFD9CE] bg-[#FBF9F5]">
          <div className="px-5 py-4 border-b border-[#DFD9CE] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-medium text-stone-900">
                {tableScope === 'country'
                  ? 'Country-by-Country Observation Audit (177 Territories)'
                  : 'Regional & Group Coverage Against Benchmarks'}
              </h3>
              <p className="text-xs text-stone-500">
                {tableScope === 'country'
                  ? 'Click any country row to inspect it on the Global Atlas above. Sorted by lowest active TMAX density by default.'
                  : 'Separating physical station deficits from commercial paywalls and geopolitical restrictions.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="flex items-center p-1 bg-[#EFEAE0] border border-[#DFD9CE]">
                <button
                  type="button"
                  onClick={() => setTableScope('country')}
                  className={`px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    tableScope === 'country'
                      ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                      : 'text-stone-600 hover:text-stone-900 border border-transparent'
                  }`}
                >
                  By Country (177)
                </button>
                <button
                  type="button"
                  onClick={() => setTableScope('region')}
                  className={`px-3 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    tableScope === 'region'
                      ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                      : 'text-stone-600 hover:text-stone-900 border border-transparent'
                  }`}
                >
                  By Region (7)
                </button>
              </div>
            </div>
          </div>

          {tableScope === 'country' ? (
            <>
              {/* Country Filter Bar */}
              <div className="px-5 py-3 border-b border-[#EFEAE0] bg-[#F7F4EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative w-56">
                    <Search
                      className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={countrySearch}
                      onChange={(e) => setCountrySearch(e.target.value)}
                      placeholder="Search country..."
                      aria-label="Search country table"
                      className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-[#FBF9F5] border border-[#D6CEBE] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900"
                    />
                  </div>

                  <select
                    aria-label="Filter table by region"
                    value={countryRegionFilter}
                    onChange={(e) => setCountryRegionFilter(e.target.value as 'all' | RegionId)}
                    className="px-2.5 py-1.5 text-xs bg-[#FBF9F5] border border-[#D6CEBE] text-stone-800 focus:outline-none focus:border-stone-900"
                  >
                    <option value="all">All Regions</option>
                    {CHART_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {REGION_BENCHMARKS[r].name}
                      </option>
                    ))}
                    <option value="antarctica">Antarctica</option>
                  </select>
                </div>

                <span className="font-mono text-[11px] text-stone-500 tabular-nums">
                  Showing {filteredCountries.length} of {ALL_COUNTRIES.length} territories
                </span>
              </div>

              <div className="overflow-x-auto max-h-[460px] overflow-y-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 z-10 bg-[#F4F0E8] border-b border-[#DFD9CE] text-stone-600">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('name')}
                          className="inline-flex items-center gap-1 cursor-pointer hover:text-stone-900"
                        >
                          <span>Country / Territory</span>
                          <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('areaKm2')}
                          className="inline-flex items-center gap-1 cursor-pointer hover:text-stone-900"
                        >
                          <span>GBON Cells</span>
                          <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('tmaxDensity')}
                          className="inline-flex items-center gap-1 cursor-pointer hover:text-stone-900"
                        >
                          <span>Active TMAX / Cell</span>
                          <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('prcpDensity')}
                          className="inline-flex items-center gap-1 cursor-pointer hover:text-stone-900"
                        >
                          <span>Active PRCP / Cell</span>
                          <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-2.5 px-4 font-semibold text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleSort('tideRlr')}
                          className="inline-flex items-center gap-1 cursor-pointer hover:text-stone-900"
                        >
                          <span>PSMSL Sea Level</span>
                          <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </th>
                      <th className="py-2.5 px-4 font-semibold whitespace-nowrap">
                        Failure Mode &amp; Primary Fix
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0]">
                    {filteredCountries.map((c) => {
                      const regId = getRegionForCountry(c.key, c.name);
                      const tmaxCell = c.tmaxActive / c.gbonCells;
                      const prcpCell = c.prcpActive / c.gbonCells;
                      const diag = diagnoseCountryFailure(c);
                      const modeMeta = FAILURE_MODE_META[diag.mode];
                      const isSelected = selectedCountryKey === c.key;

                      return (
                        <tr
                          key={c.key}
                          onClick={() => {
                            onSelectCountryKey(c.key);
                            onSelectRegion(regId);
                            document.getElementById('atlas')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-[#EFEAE0]' : 'hover:bg-[#F7F4EC]'
                          }`}
                        >
                          <td className="py-2.5 px-4 align-top">
                            <div className="font-semibold text-stone-900 whitespace-nowrap">{c.name}</div>
                            <div className="text-[11px] text-stone-500 whitespace-nowrap">
                              {REGION_BENCHMARKS[regId].shortName}
                            </div>
                          </td>
                          <td className="py-2.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap text-stone-700">
                            <div>{c.gbonCells}</div>
                            <div className="text-[10px] text-stone-400">
                              {(c.areaKm2 / 1000).toFixed(0)}k km²
                            </div>
                          </td>
                          <td className="py-2.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                            <div
                              className={
                                tmaxCell < 0.5
                                  ? 'text-[#C2410C] font-semibold'
                                  : tmaxCell < 1.0
                                    ? 'text-[#B45309] font-semibold'
                                    : 'text-[#0F766E] font-medium'
                              }
                            >
                              {tmaxCell.toFixed(2)}
                            </div>
                            <div className="text-[10px] text-stone-500">
                              {c.tmaxActive.toLocaleString()} / {c.tmaxTotal.toLocaleString()}
                            </div>
                          </td>
                          <td className="py-2.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                            <div
                              className={
                                prcpCell < 0.5
                                  ? 'text-[#C2410C] font-semibold'
                                  : prcpCell < 1.0
                                    ? 'text-[#B45309] font-semibold'
                                    : 'text-[#0F766E] font-medium'
                              }
                            >
                              {prcpCell.toFixed(2)}
                            </div>
                            <div className="text-[10px] text-stone-500">
                              {c.prcpActive.toLocaleString()} / {c.prcpTotal.toLocaleString()}
                            </div>
                          </td>
                          <td className="py-2.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap text-stone-700">
                            {c.isLandlocked ? (
                              <span className="text-stone-400">Landlocked</span>
                            ) : (
                              <>
                                <div className={(c.tideRlr ?? 0) === 0 ? 'text-[#9A3412]' : 'text-stone-900'}>
                                  {c.tideRlr ?? 0} RLR
                                </div>
                                <div className="text-[10px] text-stone-500">
                                  {c.tideRecent ?? 0} ≥2018 · {c.tideTotal ?? 0} tot
                                </div>
                              </>
                            )}
                          </td>
                          <td className="py-2.5 px-4 align-top text-stone-700 min-w-[230px]">
                            <div className="font-medium text-stone-900 whitespace-nowrap">
                              {modeMeta.shortTitle}
                              <span className="text-stone-400 mx-1.5">·</span>
                              <span className="font-normal text-[#0F766E]">{diag.remedyTitle}</span>
                            </div>
                            <div className="text-[11px] text-stone-500">
                              {[
                                c.caravanStations !== null ? `Caravan: ${c.caravanStations}` : c.inCaravan ? 'In Caravan' : null,
                                c.wrdRadars !== null ? `Radars: ${c.wrdRadars}` : null,
                                c.isSoff ? 'SOFF' : null,
                                c.isEw4All ? 'EW4All' : null,
                              ]
                                .filter(Boolean)
                                .join(' · ') || 'No extra index tags'}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#DFD9CE] bg-[#F4F0E8] text-stone-600">
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Region / Group</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">TMAX / Cell</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">PRCP / Cell</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">GRDC ≥40 yr</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Operational Status</th>
                    <th className="py-3 px-4 font-semibold">Missing vs. Paywalled / Restricted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {CHART_REGIONS.map((rId) => {
                    const row = REGION_BENCHMARKS[rId];
                    const isSelected = selectedRegion === rId;
                    return (
                      <tr
                        key={rId}
                        onClick={() => onSelectRegion(rId)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#EFEAE0]' : 'hover:bg-[#F7F4EC]'
                        }`}
                      >
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-semibold text-stone-900 whitespace-nowrap">{row.name}</div>
                          <div className="mt-0.5 text-[11px] text-stone-500 whitespace-nowrap">
                            {row.categoryLabel}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                          <div className={row.tmaxPerCell !== null && row.tmaxPerCell < 1 ? 'text-[#B45309] font-semibold' : 'text-stone-900'}>
                            {row.tmaxPerCell}
                          </div>
                          <div className="text-[11px] text-stone-500">
                            {row.tmaxStations?.toLocaleString()}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                          <div className="text-stone-900">{row.prcpPerCell}</div>
                          <div className="text-[11px] text-stone-500">
                            {row.prcpStations?.toLocaleString()}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap text-stone-900">
                          {row.grdcLongRecord}
                        </td>
                        <td className="py-3.5 px-4 align-top text-stone-700 min-w-[220px] leading-relaxed">
                          {row.operationalStatus}
                        </td>
                        <td className="py-3.5 px-4 align-top text-stone-700 min-w-[260px] leading-relaxed">
                          {row.missingVsPaywalled}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-[#F4F0E8]/70">
                    <td className="py-3.5 px-4 align-top">
                      <div className="font-semibold text-stone-900 whitespace-nowrap">Global LDCs &amp; SIDS</div>
                      <div className="mt-0.5 text-[11px] text-[#B45309] whitespace-nowrap">
                        Acute Compliance Gap
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums text-stone-500">—</td>
                    <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums text-stone-500">—</td>
                    <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums text-stone-500">Rare</td>
                    <td className="py-3.5 px-4 align-top text-stone-800 leading-relaxed">
                      <strong>0% of LDCs</strong> fully GBON-compliant (Q2 2025); &lt;10% mandated data available; 5% surface / 6% upper-air in 30 initial EW4All countries.
                    </td>
                    <td className="py-3.5 px-4 align-top text-stone-700 leading-relaxed">
                      Physically missing across hardware, power, and telemetry; globally only 9% of WMO Members meet both surface and upper-air GBON.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
