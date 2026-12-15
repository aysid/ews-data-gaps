import React, { useMemo, useState } from 'react';

type GlossaryCategory = 'all' | 'dataset' | 'acronym' | 'metric';

interface GlossaryEntry {
  term: string;
  fullName: string;
  category: Exclude<GlossaryCategory, 'all'>;
  categoryLabel: string;
  plainMeaning: string;
}

const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'GHCN-Daily',
    fullName: 'Global Historical Climatology Network – Daily (NOAA)',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'The world’s main public archive of daily ground weather observations (>100,000 stations). Used here to compare historical records against stations still reporting in 2020–2026.',
  },
  {
    term: 'IGRA2',
    fullName: 'Integrated Global Radiosonde Archive v2 (NOAA)',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'The main global archive of weather balloon launches (~2,932 stations). Measures upper-air wind, temperature, and pressure up to ~30 km—crucial for tracking storms days ahead.',
  },
  {
    term: 'PSMSL & GLOSS',
    fullName: 'Permanent Service for Mean Sea Level / Global Sea Level Observing System',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'The global archive (>2,350 port tide gauges) and the 290-station core coastal network tracking sea-level rise and storm surge.',
  },
  {
    term: 'GRDC-Caravan',
    fullName: 'Global Runoff Data Centre – Caravan Open Extension (2025)',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'An open-license (CC-BY-4.0) benchmark of 5,356 river catchments across 25 countries. WMO Region II (Asia) currently has 0 open stations in it.',
  },
  {
    term: 'WMO WRD',
    fullName: 'WMO Weather Radar Database',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'The UN registry of operational storm-tracking weather radars by country (e.g., 220 in the US, 37 across all of Africa).',
  },
  {
    term: 'GPCC & ERA5',
    fullName: 'Global Precipitation Climatology Centre / ECMWF Reanalysis v5',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'GPCC blends rain gauges worldwide; ERA5 merges ground stations, weather balloons, and satellites into a gridded global weather replay.',
  },
  {
    term: 'SWOT',
    fullName: 'Surface Water and Ocean Topography (NASA / CNES)',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'A satellite radar mission that measures river elevation and flow from space on rivers wider than ~50 meters—helpful when countries withhold ground gauges.',
  },
  {
    term: 'WMO & GBON',
    fullName: 'World Meteorological Organization / Global Basic Observing Network',
    category: 'acronym',
    categoryLabel: 'Acronym / Rule',
    plainMeaning:
      'The UN weather agency (WMO) and its mandatory rulebook (GBON): every country should share ≥1 hourly ground station per 200 × 200 km and ≥1 weather balloon per 500 × 500 km twice a day.',
  },
  {
    term: 'WIS2.0 & GNSS',
    fullName: 'WMO Information System 2.0 / Global Navigation Satellite System',
    category: 'acronym',
    categoryLabel: 'Technology',
    plainMeaning:
      'WIS2.0 is the modern automated internet pipe that connects local stations globally; GNSS includes commercial atmospheric profiles (GNSS-RO) and port GPS receivers tracking sinking land.',
  },
  {
    term: 'SOFF & EW4All',
    fullName: 'Systematic Observations Financing Facility / Early Warnings for All',
    category: 'acronym',
    categoryLabel: 'Program',
    plainMeaning:
      'EW4All is the UN goal to protect everyone on Earth with early warnings; SOFF is the grant fund paying to build and run weather stations in poor and island nations.',
  },
  {
    term: 'LDCs & SIDS',
    fullName: 'Least Developed Countries & Small Island Developing States',
    category: 'acronym',
    categoryLabel: 'Group',
    plainMeaning:
      'Lower-income countries and remote island nations where hardware, power, and satellite-link costs create the steepest observation deficits (0% LDC GBON compliance; 43% SIDS MHEWS).',
  },
  {
    term: 'WMO RA-II',
    fullName: 'WMO Regional Association II (Asia)',
    category: 'acronym',
    categoryLabel: 'Region',
    plainMeaning:
      'The WMO regional grouping covering South, East, Central, and parts of West Asia—flagged in river audits for transboundary data restrictions.',
  },
  {
    term: 'CAP & MHEWS',
    fullName: 'Common Alerting Protocol / Multi-Hazard Early Warning System',
    category: 'acronym',
    categoryLabel: 'Last Mile',
    plainMeaning:
      'MHEWS is an end-to-end warning setup covering floods, storms, and heat. CAP is the universal XML alert format so sirens, TV, radio, and Cell Broadcast fire simultaneously.',
  },
  {
    term: 'Cell Broadcast',
    fullName: 'Tower-Level Emergency Alert Push (vs. SMS)',
    category: 'acronym',
    categoryLabel: 'Last Mile',
    plainMeaning:
      'Geo-fenced alerts pushed simultaneously to every mobile handset on a cell tower in seconds without network congestion. Only ~37–45 countries operate it live.',
  },
  {
    term: 'TMAX & PRCP',
    fullName: 'Daily Maximum Air Temperature & Daily Total Precipitation',
    category: 'metric',
    categoryLabel: 'Variable',
    plainMeaning:
      'The two core surface measurements checked in GHCN-Daily. One station may measure rain only (PRCP) without measuring temperature (TMAX).',
  },
  {
    term: 'GBON Cell (40,000 km²)',
    fullName: 'One 200 × 200 km Baseline Grid Square',
    category: 'metric',
    categoryLabel: 'Unit',
    plainMeaning:
      'A country’s area divided by 40,000 km² equals its required baseline grid cells. Below 1.0 station per cell means the country misses the GBON spacing minimum.',
  },
  {
    term: 'RLR vs. Metric',
    fullName: 'Revised Local Reference (Datum-Controlled Tide Gauge)',
    category: 'metric',
    categoryLabel: 'Unit',
    plainMeaning:
      'In sea-level records, RLR means the tide gauge has a verified, stable land benchmark so sea-level rise trends are scientifically reliable; Metric-only records do not.',
  },
  {
    term: 'INFORM Risk (2025)',
    fullName: 'Index for Risk Management (EU JRC / UN OCHA)',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'An open 0–10 composite risk score across 191 countries combining physical hazard exposure (cyclones, floods, droughts), socio-economic vulnerability, and lack of coping capacity.',
  },
  {
    term: 'ND-GAIN Vulnerability',
    fullName: 'Notre Dame Global Adaptation Initiative Country Index',
    category: 'dataset',
    categoryLabel: 'Dataset',
    plainMeaning:
      'A 0–1 score measuring how exposed and sensitive a country is to climate disruption across food, water, health, ecosystems, habitat, and coastal infrastructure.',
  },
];

export const DatasetGlossary: React.FC = () => {
  const [glossaryFilter, setGlossaryFilter] = useState<GlossaryCategory>('all');

  const filteredGlossary = useMemo(() => {
    if (glossaryFilter === 'all') return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter((entry) => entry.category === glossaryFilter);
  }, [glossaryFilter]);

  return (
    <section className="py-10 border-b border-[#DFD9CE]">
      <div className="border border-[#DFD9CE] bg-[#FBF9F5] p-6 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EFEAE0]">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
              Field Guide 2.0 · Datasets &amp; Acronyms Decoded
            </p>
            <h2 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-stone-900">
              Every Archive, Data Pipe, Agency &amp; Measurement Unit Explained
            </h2>
            <p className="text-xs text-stone-600 mt-1">
              Plain-English explanations of the archives and technical terms behind the transmission audit below.
            </p>
          </div>

          <div className="flex items-center p-1 bg-[#EFEAE0] border border-[#DFD9CE] w-fit shrink-0">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'dataset', label: 'Datasets' },
                { id: 'acronym', label: 'Acronyms' },
                { id: 'metric', label: 'Units' },
              ] as { id: GlossaryCategory; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGlossaryFilter(tab.id)}
                className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  glossaryFilter === tab.id
                    ? 'bg-[#FBF9F5] text-stone-900 border border-[#D6CEBE]'
                    : 'text-stone-600 hover:text-stone-900 border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-xs">
          {filteredGlossary.map((item) => (
            <div key={item.term} className="border-b border-[#EFEAE0] pb-3">
              <dt className="flex items-baseline justify-between gap-2">
                <span className="font-mono font-semibold text-stone-900">{item.term}</span>
                <span className="text-[11px] text-stone-500 shrink-0">{item.categoryLabel}</span>
              </dt>
              <dd className="mt-0.5 text-[11px] font-medium text-stone-700">{item.fullName}</dd>
              <dd className="mt-1 text-stone-600 leading-relaxed">{item.plainMeaning}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
