import React, { useMemo, useState } from 'react';
import { COUNTRY_METRICS } from '../data/countryMetrics';
import { getRegionForCountry } from '../data/climateBlindSpots';
import { SIDS_TERRITORIES } from '../data/sidsData';
import { LAST_MILE_FUNNEL } from '../data/lastMileData';

export type InstrumentKey = 'ground' | 'balloon' | 'radar' | 'surge';

interface PenInkInstrumentProps {
  id: InstrumentKey;
  className?: string;
}

/**
 * Compact archival pen-and-ink SVG sketches with completely transparent backgrounds.
 * Uses fine ink linework (#1C1917) and subtle editorial crosshatching without boxes or backdrops.
 */
export const PenInkInstrument: React.FC<PenInkInstrumentProps> = ({
  id,
  className = 'w-12 h-12',
}) => {
  if (id === 'ground') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        {/* Ground baseline */}
        <path d="M5 55 H59" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M9 57.5 L13 55 M17 57.5 L21 55 M31 57.5 L35 55 M45 57.5 L49 55"
          stroke="#57534E"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        {/* Stevenson louver box */}
        <path d="M12 24 L25 18 L38 24" stroke="#1C1917" strokeWidth="1.3" strokeLinejoin="round" />
        <rect x="15" y="24" width="20" height="16" stroke="#1C1917" strokeWidth="1.2" />
        {/* Fine louver ink strokes */}
        <path
          d="M17.5 27.5 H32.5 M17.5 30.5 H32.5 M17.5 33.5 H32.5 M17.5 36.5 H32.5"
          stroke="#1C1917"
          strokeWidth="0.95"
        />
        {/* Crosshatch shading on right edge */}
        <path d="M31 24.5 L35 28.5 M31 29.5 L35 33.5 M31 34.5 L35 38.5" stroke="#57534E" strokeWidth="0.7" />
        {/* Stand legs */}
        <path d="M18 40 L16 55 M32 40 L34 55 M17 47 H33" stroke="#1C1917" strokeWidth="1.15" />
        {/* Anemometer mast + cups */}
        <path d="M25 18 V9 M19 11 H31" stroke="#1C1917" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="18.5" cy="11" r="1.8" stroke="#0F766E" strokeWidth="1.1" />
        <circle cx="31.5" cy="11" r="1.8" stroke="#0F766E" strokeWidth="1.1" />
        {/* Tipping rain gauge cylinder */}
        <rect x="44" y="34" width="9" height="21" stroke="#1C1917" strokeWidth="1.15" />
        <ellipse cx="48.5" cy="34" rx="4.5" ry="1.4" stroke="#1C1917" strokeWidth="1.1" />
        <path d="M50 37 L53 40 M50 42 L53 45 M50 47 L53 50" stroke="#57534E" strokeWidth="0.7" />
      </svg>
    );
  }

  if (id === 'balloon') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        {/* Sounding balloon envelope */}
        <path
          d="M32 6 C21 6, 15 14, 16 23 C17 30, 25 36, 30 39 H34 C39 36, 47 30, 48 23 C49 14, 43 6, 32 6 Z"
          stroke="#1C1917"
          strokeWidth="1.3"
        />
        {/* Pen-and-ink contour ribs */}
        <path
          d="M32 6 C25 12, 24 28, 30.5 39 M32 6 C39 12, 40 28, 33.5 39"
          stroke="#57534E"
          strokeWidth="0.8"
        />
        {/* Crosshatch shadow on right curve */}
        <path
          d="M41 12 L46 16 M42 18 L47.5 22 M40 24 L46.5 28 M38 30 L43 33"
          stroke="#57534E"
          strokeWidth="0.75"
          strokeLinecap="round"
        />
        {/* Suspension cord & parachute */}
        <path d="M32 39 V50" stroke="#1C1917" strokeWidth="1" />
        <path d="M27 45 Q32 41 37 45" stroke="#0F766E" strokeWidth="1.1" />
        <path d="M27.5 45 L32 50 L36.5 45" stroke="#57534E" strokeWidth="0.75" />
        {/* Radiosonde box + antenna */}
        <rect x="28" y="50" width="8" height="7" stroke="#1C1917" strokeWidth="1.15" />
        <path d="M30 57 V61 M34 57 V60" stroke="#1C1917" strokeWidth="0.9" strokeLinecap="round" />
        {/* Subtle altitude wind wisps */}
        <path d="M8 22 H13 M50 14 H56" stroke="#9A3412" strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'radar') {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        {/* Geodesic Doppler radome sphere */}
        <circle cx="30" cy="21" r="12" stroke="#1C1917" strokeWidth="1.3" />
        {/* Geodesic facets & ink shadow */}
        <path
          d="M21 14 L30 17 L39 14 M19 21 H41 M21 28 L30 25 L39 28 M30 9 V33 M23 11 L25 21 L23 31 M37 11 L35 21 L37 31"
          stroke="#57534E"
          strokeWidth="0.75"
        />
        <path d="M36 14 L41 18 M37 21 L41.5 25 M34 27 L38 30" stroke="#1C1917" strokeWidth="0.7" />
        {/* Pedestal & lattice tower */}
        <rect x="24" y="32" width="12" height="4" stroke="#1C1917" strokeWidth="1.1" />
        <path
          d="M25 36 L19 57 M35 36 L41 57 M23.5 42 H36.5 M21.5 49 H38.5 M23.5 42 L38 49 M36.5 42 L22 49 M21.5 49 L40.5 57 M38.5 49 L19.5 57"
          stroke="#1C1917"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path d="M13 57 H47" stroke="#1C1917" strokeWidth="1.2" strokeLinecap="round" />
        {/* Radar sweep arcs */}
        <path d="M46 15 A10 10 0 0 1 46 27" stroke="#0F766E" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M51 11 A15 15 0 0 1 51 31" stroke="#0F766E" strokeWidth="1.05" strokeLinecap="round" />
      </svg>
    );
  }

  // surge gauge
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Timber piling post */}
      <rect x="24" y="10" width="9" height="46" stroke="#1C1917" strokeWidth="1.25" />
      {/* Wood grain & crosshatching */}
      <path d="M27 14 V38 M30 18 V44 M30 13 L33 16 M30 22 L33 25 M30 31 L33 34" stroke="#57534E" strokeWidth="0.75" />
      {/* Graduated tide staff ticks */}
      <path
        d="M24 18 H28 M24 22 H27 M24 26 H28 M24 30 H27 M24 34 H28 M24 38 H27"
        stroke="#1C1917"
        strokeWidth="0.95"
      />
      {/* Acoustic sensor bracket & housing */}
      <path d="M33 17 H46 V23" stroke="#1C1917" strokeWidth="1.15" />
      <rect x="42" y="23" width="8" height="6" stroke="#0F766E" strokeWidth="1.15" />
      <path d="M46 29 V36" stroke="#0F766E" strokeWidth="1" strokeDasharray="2 2" />
      {/* Hatched sea surface & waves */}
      <path
        d="M7 42 Q14 39 21 42 T35 42 T49 42 T58 42"
        stroke="#1C1917"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M9 48 Q16 45 23 48 T37 48 T51 48 T57 48"
        stroke="#0F766E"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path d="M12 53 H22 M36 53 H48 M18 57 H34" stroke="#57534E" strokeWidth="0.85" strokeLinecap="round" />
    </svg>
  );
};

type RegionBucketId = 'na-eu' | 'asia' | 'sa-oc' | 'africa';

interface RegionMeta {
  id: RegionBucketId;
  label: string;
  shortLabel: string;
  color: string;
  textColor: string;
}

const REGION_BUCKETS: RegionMeta[] = [
  { id: 'na-eu', label: 'N. America + Europe', shortLabel: 'N. Am + Europe', color: '#0F766E', textColor: '#0F766E' },
  { id: 'asia', label: 'Asia', shortLabel: 'Asia', color: '#C9BFA9', textColor: '#57534E' },
  { id: 'sa-oc', label: 'S. America + Oceania', shortLabel: 'S. Am + Oc.', color: '#D97706', textColor: '#92400E' },
  { id: 'africa', label: 'Africa', shortLabel: 'Africa', color: '#9A3412', textColor: '#9A3412' },
];

export const SensorDisparityChart: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<RegionBucketId | null>(null);

  const chartData = useMemo(() => {
    const totals: Record<
      RegionBucketId,
      { pop: number; tmax: number; prcp: number; igra: number; tide: number }
    > = {
      'na-eu': { pop: 0, tmax: 0, prcp: 0, igra: 0, tide: 0 },
      asia: { pop: 0, tmax: 0, prcp: 0, igra: 0, tide: 0 },
      'sa-oc': { pop: 0, tmax: 0, prcp: 0, igra: 0, tide: 0 },
      africa: { pop: 0, tmax: 0, prcp: 0, igra: 0, tide: 0 },
    };

    for (const c of Object.values(COUNTRY_METRICS)) {
      const reg = getRegionForCountry(c.key, c.name);
      if (reg === 'antarctica') continue;
      const bucket: RegionBucketId =
        reg === 'north-america' || reg === 'europe'
          ? 'na-eu'
          : reg === 'asia'
            ? 'asia'
            : reg === 'africa'
              ? 'africa'
              : 'sa-oc';

      totals[bucket].pop += c.population ?? 0;
      totals[bucket].tmax += c.tmaxActive;
      totals[bucket].prcp += c.prcpActive;
      totals[bucket].igra += c.igraActive;
      totals[bucket].tide += c.tideRecent ?? 0;
    }

    const sumKey = (k: keyof (typeof totals)['na-eu']) =>
      totals['na-eu'][k] + totals.asia[k] + totals['sa-oc'][k] + totals.africa[k];

    const popTotal = sumKey('pop');
    const tmaxTotal = sumKey('tmax');
    const prcpTotal = sumKey('prcp');
    const igraTotal = sumKey('igra');
    const tideTotal = sumKey('tide');

    const toShares = (k: keyof (typeof totals)['na-eu'], total: number) => ({
      'na-eu': { pct: (totals['na-eu'][k] / total) * 100, raw: totals['na-eu'][k] },
      asia: { pct: (totals.asia[k] / total) * 100, raw: totals.asia[k] },
      'sa-oc': { pct: (totals['sa-oc'][k] / total) * 100, raw: totals['sa-oc'][k] },
      africa: { pct: (totals.africa[k] / total) * 100, raw: totals.africa[k] },
    });

    const rows = [
      {
        id: 'pop',
        label: 'World Population (Baseline)',
        totalText: `${(popTotal / 1e9).toFixed(1)}B people`,
        isBaseline: true,
        shares: toShares('pop', popTotal),
        unit: 'people',
      },
      {
        id: 'tmax',
        label: 'Ground Thermometers',
        totalText: `${tmaxTotal.toLocaleString()} live`,
        isBaseline: false,
        shares: toShares('tmax', tmaxTotal),
        unit: 'stations',
      },
      {
        id: 'prcp',
        label: 'Rain Gauges',
        totalText: `${prcpTotal.toLocaleString()} live`,
        isBaseline: false,
        shares: toShares('prcp', prcpTotal),
        unit: 'gauges',
      },
      {
        id: 'igra',
        label: 'Weather Balloons',
        totalText: `${igraTotal.toLocaleString()} live`,
        isBaseline: false,
        shares: toShares('igra', igraTotal),
        unit: 'sites',
      },
      {
        id: 'radar',
        label: 'Storm Radars (US+EU vs. Africa)',
        totalText: '636 vs. 37',
        isBaseline: false,
        shares: {
          'na-eu': { pct: (636 / 673) * 100, raw: 636 },
          asia: { pct: 0, raw: 0 },
          'sa-oc': { pct: 0, raw: 0 },
          africa: { pct: (37 / 673) * 100, raw: 37 },
        },
        unit: 'radars',
      },
      {
        id: 'tide',
        label: 'Coastal Tide Gauges',
        totalText: `${tideTotal.toLocaleString()} live`,
        isBaseline: false,
        shares: toShares('tide', tideTotal),
        unit: 'gauges',
      },
    ];

    return { totals, popTotal, rows };
  }, []);

  const activeRegionMeta = selectedRegion
    ? REGION_BUCKETS.find((r) => r.id === selectedRegion) ?? null
    : null;

  return (
    <div className="mt-7 border border-[#DFD9CE] bg-[#FBF9F5]">
      <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-base font-medium text-stone-900">
            Sensor Disparity Across All Instruments: Share of Live Network vs. Population
          </h3>
          <p className="text-xs text-stone-600 mt-0.5">
            North America and Europe hold just{' '}
            <strong className="text-stone-900">14.8%</strong> of people, yet host{' '}
            <strong className="text-[#0F766E]">78%–87%</strong> of live ground gauges. Click any
            region to isolate its share.
          </p>
        </div>

        {/* Region Legend / Selector */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter region">
          {REGION_BUCKETS.map((reg) => {
            const active = selectedRegion === reg.id;
            return (
              <button
                key={reg.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedRegion(active ? null : reg.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-stone-900 bg-white text-stone-900'
                    : 'border-[#DFD9CE] bg-[#FBF9F5] text-stone-700 hover:bg-white'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 shrink-0 inline-block"
                  style={{ backgroundColor: reg.color }}
                  aria-hidden="true"
                />
                <span>{reg.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact 100% Stacked Comparison Rows */}
      <div className="p-5 space-y-3">
        {chartData.rows.map((row) => (
          <div
            key={row.id}
            className={`grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-3 items-center ${
              row.isBaseline ? 'pb-3 border-b border-dashed border-[#DFD9CE]' : ''
            }`}
          >
            <div className="md:col-span-4 flex items-baseline justify-between gap-2">
              <span
                className={`text-xs ${
                  row.isBaseline ? 'font-semibold text-stone-900' : 'font-medium text-stone-800'
                }`}
              >
                {row.label}
              </span>
              <span className="font-mono text-[11px] text-stone-500 tabular-nums shrink-0">
                {row.totalText}
              </span>
            </div>

            <div className="md:col-span-8 flex items-center gap-2">
              <div
                className="flex-1 h-5 bg-[#EFEAE0] flex overflow-hidden border border-[#DFD9CE]"
                role="img"
                aria-label={`${row.label}: N. America & Europe ${row.shares['na-eu'].pct.toFixed(1)}%, Asia ${row.shares.asia.pct.toFixed(1)}%, S. America & Oceania ${row.shares['sa-oc'].pct.toFixed(1)}%, Africa ${row.shares.africa.pct.toFixed(1)}%`}
              >
                {REGION_BUCKETS.map((reg) => {
                  const share = row.shares[reg.id];
                  if (share.pct <= 0) return null;
                  const dimmed = selectedRegion !== null && selectedRegion !== reg.id;
                  return (
                    <button
                      key={reg.id}
                      type="button"
                      onClick={() => setSelectedRegion(selectedRegion === reg.id ? null : reg.id)}
                      style={{
                        width: `${share.pct}%`,
                        backgroundColor: reg.color,
                        opacity: dimmed ? 0.22 : 1,
                      }}
                      title={`${reg.label} · ${row.label}: ${share.pct.toFixed(1)}%`}
                      className="h-full transition-opacity flex items-center justify-center text-[10px] font-mono font-semibold text-white overflow-hidden cursor-pointer border-r border-white/25 last:border-r-0"
                    >
                      {share.pct >= 11 ? `${Math.round(share.pct)}%` : ''}
                    </button>
                  );
                })}
              </div>

              {/* Right-side highlighted callout */}
              <div className="w-24 text-right font-mono text-[11px] tabular-nums shrink-0 whitespace-nowrap">
                {activeRegionMeta ? (
                  <span style={{ color: activeRegionMeta.textColor }} className="font-semibold">
                    {row.shares[activeRegionMeta.id].pct.toFixed(1)}%
                  </span>
                ) : row.id === 'radar' ? (
                  <span className="text-[#9A3412] font-semibold">5.5% Africa</span>
                ) : (
                  <span className="text-[#9A3412] font-semibold">
                    {row.shares.africa.pct.toFixed(1)}% Africa
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Bottom context note */}
        <div className="pt-2 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600">
          {activeRegionMeta ? (
            <span>
              <strong style={{ color: activeRegionMeta.textColor }}>
                {activeRegionMeta.label}:
              </strong>{' '}
              {chartData.rows[0].shares[activeRegionMeta.id].pct.toFixed(1)}% of world population (
              {(chartData.totals[activeRegionMeta.id].pop / 1e9).toFixed(2)}B),{' '}
              {chartData.rows[1].shares[activeRegionMeta.id].pct.toFixed(1)}% of live thermometers,{' '}
              {chartData.rows[2].shares[activeRegionMeta.id].pct.toFixed(1)}% of rain gauges,{' '}
              {chartData.rows[3].shares[activeRegionMeta.id].pct.toFixed(1)}% of balloons,{' '}
              {chartData.rows[5].shares[activeRegionMeta.id].pct.toFixed(1)}% of tide gauges.
            </span>
          ) : (
            <span>
              Notice Africa (18.9% of world population): only{' '}
              <strong className="text-[#9A3412]">2.7%</strong> of thermometers,{' '}
              <strong className="text-[#9A3412]">0.8%</strong> of rain gauges,{' '}
              <strong className="text-[#9A3412]">0.8%</strong> of recent tide gauges, and{' '}
              <strong className="text-[#9A3412]">37</strong> radars.
            </span>
          )}
          <span className="font-mono text-[10px] text-stone-500">
            Sources: NOAA GHCN-D, IGRA2, PSMSL, WMO WRD
          </span>
        </div>
      </div>
    </div>
  );
};

type ScopeId = 'global' | 'africa' | 'sids';

export const InstalledVsLiveChart: React.FC = () => {
  const [scope, setScope] = useState<ScopeId>('global');

  const scopeData = useMemo(() => {
    interface AggregatedSensors {
      tmaxTotal: number;
      tmaxActive: number;
      prcpTotal: number;
      prcpActive: number;
      igraTotal: number;
      igraActive: number;
      tideTotal: number;
      tideRecent: number;
    }

    const aggregate = (
      items: Array<{
        tmaxTotal: number;
        tmaxActive: number;
        prcpTotal: number;
        prcpActive: number;
        igraTotal: number;
        igraActive: number;
        tideTotal: number | null;
        tideRecent: number | null;
      }>
    ): AggregatedSensors =>
      items.reduce<AggregatedSensors>(
        (acc, c) => ({
          tmaxTotal: acc.tmaxTotal + c.tmaxTotal,
          tmaxActive: acc.tmaxActive + c.tmaxActive,
          prcpTotal: acc.prcpTotal + c.prcpTotal,
          prcpActive: acc.prcpActive + c.prcpActive,
          igraTotal: acc.igraTotal + c.igraTotal,
          igraActive: acc.igraActive + c.igraActive,
          tideTotal: acc.tideTotal + (c.tideTotal ?? 0),
          tideRecent: acc.tideRecent + (c.tideRecent ?? 0),
        }),
        {
          tmaxTotal: 0,
          tmaxActive: 0,
          prcpTotal: 0,
          prcpActive: 0,
          igraTotal: 0,
          igraActive: 0,
          tideTotal: 0,
          tideRecent: 0,
        }
      );

    const allCountries = Object.values(COUNTRY_METRICS);
    const africaCountries = allCountries.filter(
      (c) => getRegionForCountry(c.key, c.name) === 'africa'
    );

    const mapToRows = (
      s: ReturnType<typeof aggregate>,
      includeGlobalRivers: boolean
    ) => {
      const rows = [
        {
          id: 'prcp',
          label: 'Rain Gauges (GHCN-D)',
          live: s.prcpActive,
          installed: s.prcpTotal,
          pctLive: s.prcpTotal > 0 ? Math.round((s.prcpActive / s.prcpTotal) * 100) : 0,
          liveLabel: s.prcpActive.toLocaleString(),
          installedLabel: s.prcpTotal.toLocaleString(),
        },
        {
          id: 'tide',
          label: 'Coastal Tide Gauges (PSMSL)',
          live: s.tideRecent,
          installed: s.tideTotal,
          pctLive: s.tideTotal > 0 ? Math.round((s.tideRecent / s.tideTotal) * 100) : 0,
          liveLabel: s.tideRecent.toLocaleString(),
          installedLabel: s.tideTotal.toLocaleString(),
        },
        {
          id: 'tmax',
          label: 'Ground Thermometers (GHCN-D)',
          live: s.tmaxActive,
          installed: s.tmaxTotal,
          pctLive: s.tmaxTotal > 0 ? Math.round((s.tmaxActive / s.tmaxTotal) * 100) : 0,
          liveLabel: s.tmaxActive.toLocaleString(),
          installedLabel: s.tmaxTotal.toLocaleString(),
        },
        {
          id: 'igra',
          label: 'Weather Balloons (IGRA2)',
          live: s.igraActive,
          installed: s.igraTotal,
          pctLive: s.igraTotal > 0 ? Math.round((s.igraActive / s.igraTotal) * 100) : 0,
          liveLabel: s.igraActive.toLocaleString(),
          installedLabel: s.igraTotal.toLocaleString(),
        },
      ];

      if (includeGlobalRivers) {
        rows.push({
          id: 'grdc',
          label: 'River Discharge Gauges (GRDC)',
          live: 1000,
          installed: 10000,
          pctLive: 10,
          liveLabel: '~1,000',
          installedLabel: '>10,000',
        });
      }

      return rows;
    };

    return {
      global: {
        summary: 'Globally, 58%–90% of installed stations across networks no longer report live.',
        rows: mapToRows(aggregate(allCountries), true),
      },
      africa: {
        summary: 'Across Africa, 80% of rain gauges, 83% of balloon sites, and 91% of tide gauges went silent.',
        rows: mapToRows(aggregate(africaCountries), false),
      },
      sids: {
        summary: 'Across 40 island territories, 75% of upper-air balloon sites and 70% of tide gauges went quiet.',
        rows: mapToRows(aggregate(SIDS_TERRITORIES), false),
      },
    };
  }, []);

  const current = scopeData[scope];

  return (
    <div className="mt-8 border border-[#DFD9CE] bg-[#FBF9F5]">
      <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-base font-medium text-stone-900">
            Installed Historically vs. Still Reporting Live Across Instrument Networks
          </h3>
          <p className="text-xs text-stone-600 mt-0.5">{current.summary}</p>
        </div>

        <div className="inline-flex border border-[#D6CEBE] bg-[#FBF9F5]" role="tablist" aria-label="Geographic scope">
          {(
            [
              { id: 'global', label: 'Global (177)' },
              { id: 'africa', label: 'Africa' },
              { id: 'sids', label: 'Small Islands (40)' },
            ] as const
          ).map((tab) => {
            const active = scope === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScope(tab.id)}
                className={`px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-stone-900 text-[#FBF9F5]'
                    : 'text-stone-700 hover:bg-[#F4F0E8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 space-y-3">
        {/* Compact Key */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFEAE0] text-[11px] text-stone-600">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#0F766E] inline-block" aria-hidden="true" />
              <strong className="text-stone-900">Reporting Live</strong> (2020–26 / ≥2018)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#F2D5C9] border border-[#C2410C]/45 inline-block" aria-hidden="true" />
              <strong className="text-[#9A3412]">Silent / Grounded / Withheld</strong>
            </span>
          </div>
          <span className="font-mono text-[10px] text-stone-500">Live / Installed</span>
        </div>

        {current.rows.map((row) => {
          const silentPct = 100 - row.pctLive;
          return (
            <div key={row.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-3 items-center">
              <div className="md:col-span-4 text-xs font-medium text-stone-800">{row.label}</div>

              <div className="md:col-span-8 flex items-center gap-3">
                <div
                  className="flex-1 h-5 bg-[#F2D5C9]/70 border border-[#DFD9CE] flex overflow-hidden"
                  role="img"
                  aria-label={`${row.label}: ${row.pctLive}% reporting live (${row.liveLabel} of ${row.installedLabel}), ${silentPct}% silent`}
                >
                  <div
                    style={{ width: `${row.pctLive}%` }}
                    className="h-full bg-[#0F766E] flex items-center px-1.5 text-[10px] font-mono font-semibold text-white whitespace-nowrap"
                  >
                    {row.pctLive >= 14 ? `${row.pctLive}% live` : row.pctLive >= 8 ? `${row.pctLive}%` : ''}
                  </div>
                  <div
                    style={{ width: `${silentPct}%` }}
                    className="h-full flex items-center justify-end px-2 text-[10px] font-mono font-medium text-[#9A3412] whitespace-nowrap"
                  >
                    {silentPct >= 22 ? `${silentPct}% silent` : ''}
                  </div>
                </div>

                <div className="w-28 text-right font-mono text-[11px] tabular-nums shrink-0 text-stone-700">
                  <strong className="text-[#0F766E]">{row.liveLabel}</strong>
                  <span className="text-stone-400"> / </span>
                  <span>{row.installedLabel}</span>
                </div>
              </div>
            </div>
          );
        })}

        <div className="pt-2 border-t border-[#EFEAE0] flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500">
          <span>
            Each bar shows the full historically installed inventory (100%) split between stations
            still reporting today and stations that dropped offline or stopped sharing.
          </span>
          <span className="font-mono text-[10px]">
            Sources: NOAA GHCN-D, IGRA2, PSMSL, GRDC
          </span>
        </div>
      </div>
    </div>
  );
};

const FUNNEL_PLAIN_LABELS: Record<string, string> = {
  'mobile-signal': 'Live within mobile signal range',
  'cap-policy': 'Countries with standard alert rules on paper',
  'mhews-global': 'Countries reporting an active warning system',
  'mhews-sids': 'Small island states with an active warning system',
  'cap-operational': 'Weather offices sustaining 24/7 automated alerts',
  'cell-broadcast': 'Countries running live geo-fenced Cell Broadcast',
};

export const LastMileFunnelChart: React.FC = () => {
  const [selectedStepId, setSelectedStepId] = useState<string>('cell-broadcast');
  const activeStep =
    LAST_MILE_FUNNEL.find((s) => s.id === selectedStepId) ??
    LAST_MILE_FUNNEL[LAST_MILE_FUNNEL.length - 1];

  return (
    <div className="mt-8 border border-[#DFD9CE] bg-[#FBF9F5]">
      <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE]">
        <h3 className="font-serif text-base font-medium text-stone-900">
          The Last-Mile Funnel: Why Cell Signal Reach Does Not Equal a Delivered Alert
        </h3>
        <p className="text-xs text-stone-600 mt-0.5">
          Nearly everyone lives under a mobile tower, yet only ~21% of countries push live
          geo-fenced Cell Broadcast alerts. Select any tier for details.
        </p>
      </div>

      <div className="p-5">
        <div className="space-y-1">
          {LAST_MILE_FUNNEL.map((step, idx) => {
            const isSelected = step.id === activeStep.id;
            const barColor = idx <= 1 ? '#0F766E' : idx <= 3 ? '#B45309' : '#9A3412';
            const topPct = step.percentage;
            const bottomPct =
              idx < LAST_MILE_FUNNEL.length - 1
                ? LAST_MILE_FUNNEL[idx + 1].percentage
                : step.percentage;
            const topHalf = (topPct / 100) * 116;
            const botHalf = (bottomPct / 100) * 116;
            const cx = 120;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setSelectedStepId(step.id)}
                className={`w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center px-3 py-1 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-stone-900 bg-[#F4F0E8]'
                    : 'border-transparent hover:bg-[#F7F4EC]'
                }`}
              >
                <div className="md:col-span-5 text-xs font-medium text-stone-800">
                  {FUNNEL_PLAIN_LABELS[step.id] ?? step.stage}
                </div>

                <div className="md:col-span-5 flex items-center justify-center">
                  <svg
                    viewBox="0 0 240 28"
                    preserveAspectRatio="none"
                    className="w-full h-7 block"
                    role="img"
                    aria-label={`${FUNNEL_PLAIN_LABELS[step.id] ?? step.stage}: ${step.metricLabel}`}
                  >
                    <polygon
                      points={`${cx - topHalf},1 ${cx + topHalf},1 ${cx + botHalf},27 ${cx - botHalf},27`}
                      fill={barColor}
                      fillOpacity={isSelected ? 1 : 0.88}
                      stroke={isSelected ? '#1C1917' : '#FBF9F5'}
                      strokeWidth={isSelected ? '1.6' : '0.8'}
                    />
                  </svg>
                </div>

                <div
                  className="md:col-span-2 text-right font-mono text-xs font-semibold tabular-nums"
                  style={{ color: barColor }}
                >
                  {step.metricLabel}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-[#EFEAE0] flex flex-wrap items-baseline justify-between gap-2 text-xs text-stone-700">
          <span>
            <strong className="text-stone-900">
              {FUNNEL_PLAIN_LABELS[activeStep.id] ?? activeStep.stage} ({activeStep.metricLabel}):
            </strong>{' '}
            {activeStep.detail}
          </span>
          <span className="font-mono text-[10px] text-stone-500 shrink-0">
            Source: {activeStep.source}
          </span>
        </div>
      </div>
    </div>
  );
};
