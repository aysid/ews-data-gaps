import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  ClimateDomain,
  DATASET_INVENTORY,
  DatasetInventoryItem,
} from '../data/climateBlindSpots';

const DOMAIN_FILTERS: { id: 'all' | ClimateDomain; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'rain', label: 'Rain' },
  { id: 'temperature', label: 'Temperature' },
  { id: 'sea-level', label: 'Sea Level' },
  { id: 'river-levels', label: 'River Levels' },
];

const ACCESS_FILTERS: {
  id: 'all' | DatasetInventoryItem['accessType'];
  label: string;
}[] = [
  { id: 'all', label: 'All Access Tiers' },
  { id: 'open-public', label: 'Open Public' },
  { id: 'mixed-restricted', label: 'Mixed / Restricted' },
  { id: 'commercial-paywalled', label: 'Commercial Paywall' },
];

const REMEDY_BY_DATASET: Record<string, { owner: string; action: string }> = {
  'rain-ghcn-gpcc': {
    owner: 'WMO WIS2.0 & NMHSs',
    action: 'Automate hourly gauge telemetry into WIS2.0 so silent stations reconnect to live global feeds.',
  },
  'rain-satellite-chirps': {
    owner: 'NASA / UCSB / Aid Donors',
    action: 'Protect drought-agency funding and pair satellite rainfall with dense ground rain-gauge calibration.',
  },
  'rain-commercial-radar': {
    owner: 'SOFF & Regional Met Agencies',
    action: 'Fund Doppler radar deployment in Africa and attach open-warning licensing clauses to commercial feeds.',
  },
  'temp-ghcn-hadcrut': {
    owner: 'SOFF & National Met Services',
    action: 'Use SOFF grant financing to deploy automated 200 × 200 km surface and 500 × 500 km balloon stations in LDCs.',
  },
  'temp-era5': {
    owner: 'ECMWF & WMO Members',
    action: 'Sustain ECMWF’s 2026 0.1° open-data release while closing upper-air radiosonde deficits.',
  },
  'temp-commercial-gnssro': {
    owner: 'NOAA / EUMETSAT / WMO',
    action: 'Require public-warning redistribution rights in commercial satellite data buyback contracts ($67.1M GNSS-RO).',
  },
  'sea-psmsl-gloss': {
    owner: 'IOC-UNESCO / Port Authorities',
    action: 'Co-locate continuous GNSS receivers with African, Latin American, and SE Asian tide gauges to track sinking land.',
  },
  'sea-altimetry-risk': {
    owner: 'Public Risk Labs & Regulators',
    action: 'Provide open parcel-level coastal flood and subsidence maps for municipal planners alongside Moody’s/Jupiter.',
  },
  'river-grdc-caravan': {
    owner: 'River Basin Commissions & NHSs',
    action: 'Restore expired transboundary flood-data MoUs (e.g., Brahmaputra/Meghna) under WMO Resolution 60 open sharing.',
  },
  'river-swot-glofas': {
    owner: 'NASA / CNES / Copernicus',
    action: 'Use SWOT wide-swath altimetry as an interim patch on unshared rivers >50 m wide while expanding local gauges.',
  },
};

export const DatasetInventory: React.FC = () => {
  const [domainFilter, setDomainFilter] = useState<'all' | ClimateDomain>('all');
  const [accessFilter, setAccessFilter] = useState<'all' | DatasetInventoryItem['accessType']>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DATASET_INVENTORY.filter((item) => {
      if (domainFilter !== 'all' && item.domain !== domainFilter) return false;
      if (accessFilter !== 'all' && item.accessType !== accessFilter) return false;
      if (!q) return true;
      const fix = REMEDY_BY_DATASET[item.id];
      return (
        item.datasets.toLowerCase().includes(q) ||
        item.collectors.toLowerCase().includes(q) ||
        item.owners.toLowerCase().includes(q) ||
        item.buyersAndUsers.toLowerCase().includes(q) ||
        item.coverageGaps.toLowerCase().includes(q) ||
        (fix?.owner.toLowerCase().includes(q) ?? false) ||
        (fix?.action.toLowerCase().includes(q) ?? false)
      );
    });
  }, [domainFilter, accessFilter, query]);

  return (
    <section id="remedies" className="border-t border-[#DFD9CE] pt-12 pb-14">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
              Table 01 · Who Collects, Owns, Buys—and Who Can Fix the Gap
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-stone-900">
              Dataset Governance &amp; Accountability Matrix
            </h2>
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">
              Tracing every early warning data stream from the agency that collects it to the bottleneck that breaks it—and the institution responsible for the fix.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter datasets, owners, fixes..."
              aria-label="Filter dataset governance matrix"
              className="w-full pl-8 pr-3 py-2 text-xs bg-[#FBF9F5] border border-[#D6CEBE] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] border border-[#DFD9CE]">
            {DOMAIN_FILTERS.map((tab) => {
              const active = domainFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDomainFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                      : 'text-stone-600 hover:text-stone-900 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEAE0] border border-[#DFD9CE]">
            {ACCESS_FILTERS.map((tab) => {
              const active = accessFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAccessFilter(tab.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                      : 'text-stone-600 hover:text-stone-900 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="border border-[#DFD9CE] bg-[#FBF9F5] p-8 text-center">
            <p className="text-sm text-stone-700">No datasets match your active filters.</p>
            <button
              type="button"
              onClick={() => {
                setDomainFilter('all');
                setAccessFilter('all');
                setQuery('');
              }}
              className="mt-3 px-4 py-2 text-xs font-medium bg-stone-900 text-[#FBF9F5] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="border border-[#DFD9CE] bg-[#FBF9F5] divide-y divide-[#DFD9CE]">
            {filteredItems.map((item) => {
              const fix = REMEDY_BY_DATASET[item.id];
              return (
                <article key={item.id} className="p-5 sm:p-6">
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-medium text-stone-700">{item.domainLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            item.accessType === 'commercial-paywalled'
                              ? 'text-[#1D4ED8] font-medium'
                              : item.accessType === 'mixed-restricted'
                                ? 'text-[#4338CA] font-medium'
                                : 'text-[#0F766E] font-medium'
                          }
                        >
                          {item.accessLabel}
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif text-lg sm:text-xl font-medium text-stone-900">
                        {item.datasets}
                      </h3>
                    </div>
                    {fix && (
                      <div className="text-xs font-mono text-[#0F766E] whitespace-nowrap shrink-0">
                        Fix Owner: {fix.owner}
                      </div>
                    )}
                  </div>

                  <dl className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 text-xs leading-relaxed">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                        Who Collects It
                      </dt>
                      <dd className="mt-1 text-stone-800">{item.collectors}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                        Who Owns / Custodies It
                      </dt>
                      <dd className="mt-1 text-stone-800">{item.owners}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">
                        Who Buys / Uses It
                      </dt>
                      <dd className="mt-1 text-stone-800">{item.buyersAndUsers}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#9A3412] font-medium">
                        Where the Pipeline Breaks
                      </dt>
                      <dd className="mt-1 text-stone-800">{item.coverageGaps}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#0F766E] font-medium">
                        Actionable Remedy
                      </dt>
                      <dd className="mt-1 text-stone-800">{fix ? fix.action : '—'}</dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
