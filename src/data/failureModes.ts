import { COUNTRY_METRICS, CountryMetric } from './countryMetrics';
import { getRegionForCountry } from './climateBlindSpots';

export type FailureModeId =
  | 'blind-detection'
  | 'silent-pipes'
  | 'borders-paywalls'
  | 'commercial-layer'
  | 'intact-pipeline';

export type HazardScenarioId =
  | 'all-hazards'
  | 'flash-flood'
  | 'cyclone-surge'
  | 'river-flood';

export interface FailureEvaluation {
  mode: FailureModeId;
  bucketKey: string;
  fill: string;
  solidColor: string;
  headline: string;
  diagnosis: string;
  remedyTitle: string;
  remedyDetail: string;
  decayPct: number | null;
}

const WMO_RA2_ASIA = new Set([
  'Afghanistan',
  'Bahrain',
  'Bangladesh',
  'Bhutan',
  'Cambodia',
  'China',
  'India',
  'Iran',
  'Iraq',
  'Japan',
  'Kazakhstan',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Mongolia',
  'Myanmar',
  'Nepal',
  'North Korea',
  'Oman',
  'Pakistan',
  'Qatar',
  'Russia',
  'Saudi Arabia',
  'South Korea',
  'Sri Lanka',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Thailand',
  'Turkmenistan',
  'United Arab Emirates',
  'Uzbekistan',
  'Vietnam',
  'Yemen',
]);

const NO_PERENNIAL_RIVERS = new Set([
  'Western Sahara',
  'W. Sahara',
  'Libya',
  'Djibouti',
  'Saudi Arabia',
  'Kuwait',
  'Qatar',
  'United Arab Emirates',
  'Oman',
  'Bahamas',
  'Antarctica',
  'Fr. S. Antarctic Lands',
]);

const COMMERCIAL_ECOSYSTEM = new Set([
  'United States of America',
  'Canada',
  'United Kingdom',
  'Germany',
  'France',
  'Japan',
  'Australia',
  'Italy',
  'Netherlands',
  'Switzerland',
  'Belgium',
]);

const RESTRICTED_BASELINE = new Set([
  'China',
  'India',
  'Russia',
  'Iran',
  'Pakistan',
  'Bangladesh',
  'Myanmar',
  'Thailand',
  'Vietnam',
  'Kazakhstan',
  'Uzbekistan',
  'Turkmenistan',
  'North Korea',
  'Saudi Arabia',
  'Iraq',
  'Syria',
]);

export const FAILURE_MODE_META: Record<
  FailureModeId,
  {
    id: FailureModeId;
    step: string;
    title: string;
    shortTitle: string;
    color: string;
    hatched?: boolean;
    subtitle: string;
  }
> = {
  'blind-detection': {
    id: 'blind-detection',
    step: '01',
    title: 'Blind Detection (Hardware Deficit)',
    shortTitle: 'Blind Detection',
    color: '#C2410C',
    subtitle: '<0.5 stations/cell even historically',
  },
  'silent-pipes': {
    id: 'silent-pipes',
    step: '02',
    title: 'Silent Pipes (Network Decay)',
    shortTitle: 'Silent Pipes',
    color: '#D97706',
    subtitle: 'Archived ≥0.5/cell, live feed collapsed',
  },
  'borders-paywalls': {
    id: 'borders-paywalls',
    step: '03',
    title: 'Borders & Paywalls (Gated Data)',
    shortTitle: 'Borders & Paywalls',
    color: '#4338CA',
    hatched: true,
    subtitle: '0 open RA-II rivers / restricted sharing',
  },
  'commercial-layer': {
    id: 'commercial-layer',
    step: '04',
    title: 'Commercialized Top Layer',
    shortTitle: 'Commercial Layer',
    color: '#1D4ED8',
    subtitle: 'Open base, paid radar & risk models',
  },
  'intact-pipeline': {
    id: 'intact-pipeline',
    step: '05',
    title: 'Intact Open Pipeline',
    shortTitle: 'Intact Pipeline',
    color: '#0F766E',
    subtitle: 'Active open ground, river & coast feeds',
  },
};

export function diagnoseCountryFailure(m: CountryMetric): FailureEvaluation {
  const tmaxArchCell = m.tmaxTotal / m.gbonCells;
  const tmaxActCell = m.tmaxActive / m.gbonCells;
  const prcpArchCell = m.prcpTotal / m.gbonCells;
  const prcpActCell = m.prcpActive / m.gbonCells;

  const tmaxDecay =
    m.tmaxTotal > 0 ? Math.round(((m.tmaxTotal - m.tmaxActive) / m.tmaxTotal) * 100) : null;

  if (RESTRICTED_BASELINE.has(m.name)) {
    return {
      mode: 'borders-paywalls',
      bucketKey: 'borders-paywalls',
      fill: 'url(#pattern-restricted)',
      solidColor: '#4338CA',
      headline: 'Borders & Paywalls (Gated Sharing)',
      diagnosis: `Sensors exist domestically, yet WMO Region II lists 0 open GRDC-Caravan river catchments and international exchange is selective (${tmaxActCell.toFixed(2)} open TMAX/cell).`,
      remedyTitle: 'Open-Data Treaties & SWOT Interim',
      remedyDetail:
        'Restore cross-border hydrological MoUs (e.g., Brahmaputra/Meghna) and pair NASA/CNES SWOT satellite altimetry for rivers >50 m wide.',
      decayPct: tmaxDecay,
    };
  }

  if (COMMERCIAL_ECOSYSTEM.has(m.name)) {
    return {
      mode: 'commercial-layer',
      bucketKey: 'commercial-layer',
      fill: '#1D4ED8',
      solidColor: '#1D4ED8',
      headline: 'Commercial Top Layer',
      diagnosis: `Strong public baseline (${tmaxActCell.toFixed(1)} active TMAX/cell), while gap-filling radar, GNSS-RO soundings, and parcel flood-risk layers sit behind commercial contracts.`,
      remedyTitle: 'Public-Access Licensing Clauses',
      remedyDetail:
        'Preserve free raw public backbones and follow ECMWF’s 2026 0.1° open-data shift so municipal planners are not locked out of risk models.',
      decayPct: tmaxDecay,
    };
  }

  // Silent Pipes: had meaningful historical coverage (>=1.0 TMAX/cell OR >=2.0 PRCP/cell) that collapsed, OR coastal RLR gauges went silent (>=2018 == 0)
  const hadHistoricalBackbone = tmaxArchCell >= 1.0 || prcpArchCell >= 2.0;
  const liveFeedCollapsed =
    (tmaxActCell < 0.5 && prcpActCell < 0.5) ||
    (tmaxDecay !== null && tmaxDecay >= 85 && tmaxActCell < 2.0);
  const coastalWentSilent = !m.isLandlocked && (m.tideRlr ?? 0) >= 3 && (m.tideRecent ?? 0) === 0;

  if ((hadHistoricalBackbone && liveFeedCollapsed) || coastalWentSilent) {
    return {
      mode: 'silent-pipes',
      bucketKey: 'silent-pipes',
      fill: '#D97706',
      solidColor: '#D97706',
      headline: coastalWentSilent && !liveFeedCollapsed
        ? `Silent Pipes (0 recent tide gauges)`
        : `Silent Pipes (${tmaxDecay ?? 0}% TMAX decay)`,
      diagnosis: `Historical records look healthy (${m.tmaxTotal.toLocaleString()} archived TMAX, ${m.tideRlr ?? 0} RLR tide gauges), yet active 2020–2026 sharing dropped to ${m.tmaxActive} TMAX and ${m.tideRecent ?? 0} recent tide gauges.`,
      remedyTitle: 'WIS2.0 Telemetry & Maintenance',
      remedyDetail:
        'Reconnect existing national stations via automated WMO WIS2.0 data pipelines and fund power/telemetry upkeep before building new hardware.',
      decayPct: tmaxDecay,
    };
  }

  // Blind Detection: acute active deficit without historical density
  if (m.tmaxActive === 0 || tmaxActCell < 0.5) {
    return {
      mode: 'blind-detection',
      bucketKey: 'blind-detection',
      fill: '#C2410C',
      solidColor: '#C2410C',
      headline: m.tmaxActive === 0 ? 'Blind Detection (0 active stations)' : `Blind Detection (${tmaxActCell.toFixed(2)}/cell)`,
      diagnosis: `Insufficient physical sensors on the ground (${m.tmaxActive} active TMAX across ${m.gbonCells} GBON cells${m.wrdRadars === 0 ? ', 0 indexed radars' : ''}).`,
      remedyTitle: m.isSoff ? 'SOFF Grant + Radar Expansion' : 'Physical Sensor & Radar Buildout',
      remedyDetail:
        'Deploy automated GBON surface stations, upper-air radiosondes, and regional Doppler radar funded via SOFF grant financing.',
      decayPct: tmaxDecay,
    };
  }

  // Thin partial vs Intact
  if (tmaxActCell < 1.5 || (!m.isLandlocked && (m.tideRlr ?? 0) === 0) || m.isSoff) {
    return {
      mode: 'silent-pipes',
      bucketKey: 'silent-pipes',
      fill: '#D97706',
      solidColor: '#D97706',
      headline: `Partial Pipeline (${tmaxActCell.toFixed(2)} TMAX/cell)`,
      diagnosis: `Meets minimal surface density in spots (${tmaxActCell.toFixed(2)}/cell) but retains coastal RLR, river, or real-time telemetry gaps.`,
      remedyTitle: 'Close Coastal & Telemetry Gaps',
      remedyDetail:
        'Add co-located GNSS at tide gauges, automate WIS2.0 hourly reporting, and expand open GRDC-Caravan river sharing.',
      decayPct: tmaxDecay,
    };
  }

  return {
    mode: 'intact-pipeline',
    bucketKey: 'intact-pipeline',
    fill: '#0F766E',
    solidColor: '#0F766E',
    headline: `Intact Open Pipeline (${tmaxActCell.toFixed(1)}/cell)`,
    diagnosis: `Active open observations (${tmaxActCell.toFixed(1)} TMAX/cell) sustain real-time global forecast models and local hazard warnings.`,
    remedyTitle: 'Sustain Open Exchange',
    remedyDetail:
      'Maintain continuous upper-air soundings, GRDC-Caravan open river feeds, and datum-controlled PSMSL tide gauges.',
    decayPct: tmaxDecay,
  };
}

export function evaluateHazardScenario(
  m: CountryMetric,
  hazard: HazardScenarioId
): {
  bucketKey: string;
  fill: string;
  label: string;
  detail: string;
} {
  const regionId = getRegionForCountry(m.key, m.name);

  if (hazard === 'all-hazards') {
    const diag = diagnoseCountryFailure(m);
    return {
      bucketKey: diag.bucketKey,
      fill: diag.fill,
      label: diag.headline,
      detail: diag.diagnosis,
    };
  }

  if (hazard === 'flash-flood') {
    const prcpActCell = m.prcpActive / m.gbonCells;
    const prcpArchCell = m.prcpTotal / m.gbonCells;
    const hasRadar = m.wrdRadars !== null && m.wrdRadars >= 10;

    if (m.prcpActive === 0) {
      return {
        bucketKey: 'blind',
        fill: '#7F1D1D',
        label: 'Zero active rain gauges',
        detail: `0 active 2020–26 PRCP stations (${m.gbonCells} GBON cells) — blind to short-fuse flash floods.`,
      };
    }
    if (prcpActCell < 0.5 && prcpArchCell >= 1.0) {
      return {
        bucketKey: 'decay',
        fill: '#D97706',
        label: `Rain feed decayed (${prcpActCell.toFixed(2)}/cell)`,
        detail: `Had ${m.prcpTotal.toLocaleString()} archived rain gauges, now only ${m.prcpActive} active — live flash-flood warning broken.`,
      };
    }
    if (prcpActCell < 1.0) {
      return {
        bucketKey: 'deficit',
        fill: '#C2410C',
        label: `Sparse rain/radar (${prcpActCell.toFixed(2)}/cell)`,
        detail: `${m.prcpActive} active rain gauges across ${m.gbonCells} cells${m.wrdRadars !== null ? ` · ${m.wrdRadars} WRD radars` : ''}.`,
      };
    }
    if (hasRadar || prcpActCell >= 5.0) {
      return {
        bucketKey: 'ready',
        fill: '#0F766E',
        label: `Dense rain/radar (${prcpActCell.toFixed(1)}/cell)`,
        detail: `${m.prcpActive.toLocaleString()} active rain gauges${m.wrdRadars !== null ? ` + ${m.wrdRadars} WRD radars` : ''} support storm nowcasting.`,
      };
    }
    return {
      bucketKey: 'moderate',
      fill: '#2563EB',
      label: `Baseline rain (${prcpActCell.toFixed(2)}/cell)`,
      detail: `${m.prcpActive.toLocaleString()} active PRCP stations; convective storms still require local Doppler radar.`,
    };
  }

  if (hazard === 'cyclone-surge') {
    if (m.isLandlocked) {
      return {
        bucketKey: 'na',
        fill: '#DDD7CB',
        label: 'Landlocked (No Surge Coast)',
        detail: 'No marine coastline; coastal storm-surge tide-gauge benchmark does not apply.',
      };
    }
    const rlr = m.tideRlr ?? 0;
    const recent = m.tideRecent ?? 0;
    const tmaxActCell = m.tmaxActive / m.gbonCells;

    if (rlr === 0 || (recent === 0 && tmaxActCell < 0.5)) {
      return {
        bucketKey: 'blind',
        fill: '#7F1D1D',
        label: rlr === 0 ? '0 RLR coastal gauges' : 'Silent coastal & surface net',
        detail: `PSMSL: ${m.tideTotal ?? 0} total (${rlr} RLR, ${recent} ≥2018) · ${tmaxActCell.toFixed(2)} active surface TMAX/cell.`,
      };
    }
    if (recent === 0) {
      return {
        bucketKey: 'decay',
        fill: '#D97706',
        label: `${rlr} RLR · 0 reporting ≥2018`,
        detail: 'Historical tide gauges exist, but none reported updates since 2018.',
      };
    }
    if (rlr < 10 || tmaxActCell < 1.0) {
      return {
        bucketKey: 'deficit',
        fill: '#C2410C',
        label: `Thin surge coverage (${rlr} RLR)`,
        detail: `${rlr} RLR gauges (${recent} recent) and ${tmaxActCell.toFixed(2)} active surface stations/cell.`,
      };
    }
    return {
      bucketKey: 'ready',
      fill: '#0F766E',
      label: `Active surge network (${rlr} RLR)`,
      detail: `${rlr} datum-controlled RLR gauges (${recent} reporting ≥2018) plus active surface stations.`,
    };
  }

  // river-flood
  if (NO_PERENNIAL_RIVERS.has(m.name)) {
    return {
      bucketKey: 'na',
      fill: '#DDD7CB',
      label: 'No Perennial Rivers (N/A)',
      detail: 'Hyper-arid, ice-covered, or karst island territory without major perennial river basins.',
    };
  }
  if (m.caravanStations !== null && m.caravanStations >= 100) {
    return {
      bucketKey: 'ready',
      fill: '#0F766E',
      label: `${m.caravanStations.toLocaleString()} open Caravan gauges`,
      detail: 'Major CC-BY-4.0 open catchment dataset supporting flood modeling.',
    };
  }
  if (m.inCaravan) {
    return {
      bucketKey: 'moderate',
      fill: '#2563EB',
      label: 'Open Caravan contributor',
      detail: 'Included in the 25-country CC-BY-4.0 open GRDC-Caravan benchmark.',
    };
  }
  if (WMO_RA2_ASIA.has(m.name) || regionId === 'asia') {
    return {
      bucketKey: 'restricted',
      fill: 'url(#pattern-restricted)',
      label: '0 open Caravan (WMO RA-II)',
      detail: 'Transboundary river gauges exist, yet WMO Region II has zero open stations in GRDC-Caravan.',
    };
  }
  return {
    bucketKey: 'blind',
    fill: '#C2410C',
    label: 'No open Caravan river series',
    detail: 'Not included in the 25-country open GRDC-Caravan river benchmark.',
  };
}

export function getFailureCounts(): Record<FailureModeId, number> {
  const counts: Record<FailureModeId, number> = {
    'blind-detection': 0,
    'silent-pipes': 0,
    'borders-paywalls': 0,
    'commercial-layer': 0,
    'intact-pipeline': 0,
  };
  for (const m of Object.values(COUNTRY_METRICS)) {
    const d = diagnoseCountryFailure(m);
    counts[d.mode]++;
  }
  return counts;
}
