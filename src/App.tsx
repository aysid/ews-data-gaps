/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Database } from 'lucide-react';
import {
  CROSS_DOMAIN_SCORECARD,
  DATASET_INVENTORY,
  GLOBAL_KPIS,
  REGION_BENCHMARKS,
  RegionId,
} from './data/climateBlindSpots';
import { COUNTRY_METRICS } from './data/countryMetrics';
import { getFailureCounts } from './data/failureModes';
import { SIDS_BENCHMARKS, SIDS_TERRITORIES } from './data/sidsData';
import { LAST_MILE_FUNNEL, MORTALITY_EVIDENCE } from './data/lastMileData';
import { DataAppendix } from './components/DataAppendix';
import { PageRoute, Story2Page } from './components/Story2Page';

function routeFromHash(): PageRoute {
  const h = window.location.hash.replace(/^#\/?/, '');
  if (h.startsWith('methodology') || h.startsWith('appendix')) return 'appendix';
  return 'story';
}

const CHAPTER_NAV_LINKS = [
  { id: 'story2-dominos', label: 'Dominoes' },
  { id: 'story2-detection', label: '01 · Detection' },
  { id: 'story2-transmission', label: '02 · Transmission' },
  { id: 'story2-last-mile', label: '03 · Last Mile' },
  { id: 'story2-who-pays', label: '04 · Who Pays' },
  { id: 'story2-commentary', label: 'Solutions' },
];

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() => routeFromHash());
  const [selectedRegion, setSelectedRegion] = useState<RegionId>('south-america');
  const [selectedCountryKey, setSelectedCountryKey] = useState<string>('076');

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(routeFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute, scrollId?: string) => {
    setActivePage(page);
    if (page === 'story') {
      window.history.replaceState(null, '', scrollId ? `#${scrollId}` : '#top');
      if (scrollId) {
        setTimeout(() => {
          document.getElementById(scrollId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.location.hash = '#/methodology';
      if (scrollId) {
        setTimeout(() => {
          document.getElementById(scrollId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleExportData = () => {
    const payload = {
      title: 'Early Warning Blind Spots',
      exportedAt: new Date().toISOString(),
      globalKpis: GLOBAL_KPIS,
      failureModeCounts: getFailureCounts(),
      crossDomainScorecard: CROSS_DOMAIN_SCORECARD,
      regionalBenchmarks: Object.values(REGION_BENCHMARKS),
      countryMetrics: Object.values(COUNTRY_METRICS),
      sidsBenchmarks: SIDS_BENCHMARKS,
      sidsTerritories: SIDS_TERRITORIES,
      lastMileFunnel: LAST_MILE_FUNNEL,
      mortalityEvidence: MORTALITY_EVIDENCE,
      datasetInventory: DATASET_INVENTORY,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'early-warning-blind-spots-data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-900">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="border-b border-[#DFD9CE] bg-[#FBF9F5] sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateTo('story')}
            className="font-serif text-xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Early Warning Blind Spots
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            {CHAPTER_NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo('story', item.id)}
                className="hover:text-stone-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => navigateTo(activePage === 'appendix' ? 'story' : 'appendix')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                activePage === 'appendix'
                  ? 'bg-[#0F766E] text-[#FBF9F5]'
                  : 'bg-stone-900 text-[#FBF9F5] hover:bg-stone-800'
              }`}
            >
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{activePage === 'appendix' ? 'Back to Story' : 'Methodology & Data'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-[1280px] mx-auto px-6">
        {activePage === 'story' && <Story2Page onNavigate={navigateTo} />}

        {activePage === 'appendix' && (
          <DataAppendix
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
            selectedCountryKey={selectedCountryKey}
            onSelectCountryKey={setSelectedCountryKey}
            onExportJson={handleExportData}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <footer className="border-t border-[#DFD9CE] bg-[#F4F0E8]">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-600">
          <div className="space-y-1.5">
            <p className="text-stone-800">
              Designed and built by Aysha Siddique with Google AI Studio · Terra.do Climate
              Fellowship capstone, 2026.
            </p>
            <p>
              Early Warning Blind Spots · Sources: WMO GBON (Q2 2025), UNDRR MHEWS, ITU Pillar 3,
              NOAA GHCN-Daily &amp; IGRA2, World Bank (2025), INFORM Risk (2025), ND-GAIN,
              GRDC-Caravan, PSMSL, WMO WRD.
            </p>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('appendix')}
              className="font-medium text-stone-800 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Methodology &amp; Data
            </button>
            <button
              type="button"
              onClick={() => navigateTo('story')}
              className="font-medium text-stone-800 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Back to Story
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
