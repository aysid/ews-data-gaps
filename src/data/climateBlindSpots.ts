export type RegionId =
  | 'north-america'
  | 'europe'
  | 'oceania'
  | 'south-america'
  | 'asia'
  | 'africa'
  | 'antarctica';

export type ClimateDomain = 'rain' | 'temperature' | 'sea-level' | 'river-levels';

export type MapLayerId =
  | 'composite'
  | 'temperature'
  | 'rain'
  | 'river-levels'
  | 'sea-level';

export type BlindSpotCategory =
  | 'hardware-missing'
  | 'restricted-paywalled'
  | 'split-coverage'
  | 'commercial-layer'
  | 'transitioning-open';

export interface RegionBenchmark {
  id: RegionId;
  name: string;
  shortName: string;
  category: BlindSpotCategory;
  categoryLabel: string;
  tmaxStations: number | null;
  tmaxPerCell: number | null;
  prcpStations: number | null;
  prcpPerCell: number | null;
  grdcLongRecord: number | null;
  grdcModelGauges: number | null;
  caravanNote: string;
  operationalStatus: string;
  missingVsPaywalled: string;
  headlineStat: string;
  radarNote: string;
  seaLevelNote: string;
  layerScores: Record<
    MapLayerId,
    {
      severity: 'critical' | 'restricted' | 'split' | 'commercial' | 'adequate';
      label: string;
      summary: string;
    }
  >;
}

export interface DatasetInventoryItem {
  id: string;
  domain: ClimateDomain;
  domainLabel: string;
  datasets: string;
  accessType: 'open-public' | 'mixed-restricted' | 'commercial-paywalled';
  accessLabel: string;
  collectors: string;
  owners: string;
  buyersAndUsers: string;
  coverageGaps: string;
}

export interface MapHotspot {
  id: string;
  title: string;
  regionId: RegionId;
  coordinates: [number, number]; // [lon, lat]
  layer: MapLayerId | 'all';
  blindSpotType: 'Hardware Missing' | 'Geopolitically Restricted' | 'Commercial Layer';
  metric: string;
  detail: string;
}

export const GLOBAL_KPIS = [
  {
    value: '9%',
    label: 'Countries meeting global weather station minimum',
    context: 'WMO GBON full compliance (Q2 2025): sharing hourly ground readings every 200 km & twice-daily weather balloons every 500 km',
  },
  {
    value: '0%',
    label: 'Least Developed Countries meeting the standard',
    context: 'Zero LDCs meet full WMO GBON requirements; most share <10% of the required international weather observations',
  },
  {
    value: '37 vs. 636',
    label: 'Storm & rain radars: Africa vs. US + Europe',
    context: '37 weather radars covering 1.2B people in Africa compared with 636 radars for 1.1B people in the US + Europe',
  },
  {
    value: '~1,000',
    label: 'River gauges reporting globally in 2022',
    context: 'Active stations in the Global Runoff Data Centre (GRDC), down sharply from >10,000 historical gauges',
  },
];

export const CROSS_DOMAIN_SCORECARD = [
  {
    domain: 'Surface & Upper-Air (GBON Q2 2025)',
    benchmark: '1 surface / 40,000 km² hourly · 1 upper-air / 250,000 km² twice daily',
    finding: '9% full compliance · 29% surface-only · 12% upper-air-only · 0% LDCs',
    detail: 'In the 30 initial Early Warnings for All (EW4All) countries, compliance is 5% surface and 6% upper-air.',
  },
  {
    domain: 'Weather Radar Density',
    benchmark: 'US + Europe baseline: ~3.2 radars per 100,000 km² (636 total)',
    finding: 'Africa holds 37 weather radars for 1.2B people (>50% imprecise)',
    detail: 'Only 40% of African nations operate multi-hazard early warning systems (MHEWS).',
  },
  {
    domain: 'River Discharge (GRDC & Caravan)',
    benchmark: 'Continuous ≥40-year gauges & CC-BY-4.0 open catchment records',
    finding: '~1,000 active gauges in 2022 · 0 open Caravan stations in WMO Region II (Asia)',
    detail: 'GRDC lists >10,000 historical stations, yet reporting fell steeply post-2015 and transboundary basins remain withheld.',
  },
  {
    domain: 'Coastal Sea Level (PSMSL / GLOSS)',
    benchmark: '290 GLOSS Core Network gauges (≤500 km islands, ≤1,000 km coasts) + GNSS',
    finding: 'Sparse coverage in Africa, South/Central America, SE Asia, and polar coasts',
    detail: 'Missing co-located GNSS prevents separating absolute sea-level rise from local land subsidence.',
  },
];

export const REGION_BENCHMARKS: Record<RegionId, RegionBenchmark> = {
  'north-america': {
    id: 'north-america',
    name: 'North America',
    shortName: 'N. America',
    category: 'commercial-layer',
    categoryLabel: 'Commercialized Top Layer',
    tmaxStations: 30949,
    tmaxPerCell: 50.5,
    prcpStations: 74440,
    prcpPerCell: 121.6,
    grdcLongRecord: 70,
    grdcModelGauges: 1270,
    caravanNote: 'Dense USGS & Environment Canada open feeds; well represented in GRDC-Caravan.',
    operationalStatus: 'High surface & upper-air GBON compliance; dense radar and PSMSL/GLOSS sea-level coverage.',
    missingVsPaywalled:
      'Raw public data is free, but gap-filling X-band radar (Climavision) and parcel-level risk models (Moody’s RMS, DTN) sit behind commercial paywalls.',
    headlineStat: '50.5 archived TMAX stations / 40,000 km² cell',
    radarNote: 'Part of 636-radar US + Europe baseline (~3.2 radars per 100,000 km²).',
    seaLevelNote: 'Dense PSMSL Revised Local Reference (RLR) & co-located SONEL GNSS coverage.',
    layerScores: {
      composite: {
        severity: 'commercial',
        label: 'Commercial Top Layer',
        summary: 'Dense public backbone; NOAA CDP spends $67.1M (GNSS-RO) & $7.3M (Tomorrow.io) on private feeds.',
      },
      temperature: {
        severity: 'adequate',
        label: '50.5 TMAX / GBON cell',
        summary: '30,949 archived GHCN-D TMAX stations; high real-time GBON compliance.',
      },
      rain: {
        severity: 'adequate',
        label: '121.6 PRCP / GBON cell',
        summary: '74,440 archived GHCN-D precipitation stations; dense NEXRAD radar coverage.',
      },
      'river-levels': {
        severity: 'adequate',
        label: '70 ≥40-yr GRDC gauges',
        summary: '1,270 5-arcmin model gauges and open real-time USGS NWIS feeds.',
      },
      'sea-level': {
        severity: 'adequate',
        label: 'Dense GLOSS + GNSS',
        summary: 'Extensive datum-controlled tide gauges with vertical land motion tracking.',
      },
    },
  },
  europe: {
    id: 'europe',
    name: 'Europe',
    shortName: 'Europe',
    category: 'transitioning-open',
    categoryLabel: 'Transitioning to Open',
    tmaxStations: 4521,
    tmaxPerCell: 17.8,
    prcpStations: 6703,
    prcpPerCell: 26.3,
    grdcLongRecord: 70,
    grdcModelGauges: 746,
    caravanNote: 'Dense open EStreams & GRDC-Caravan river catchment records.',
    operationalStatus: 'High GBON compliance; US + Europe hold 636 weather radars; strong PSMSL coastal gauge reporting.',
    missingVsPaywalled:
      'Historically paywalled, now opening: ECMWF transitioned open data to 0.1° (~9 km) by 2026; some national sub-hourly or commercial radar products remain licensed.',
    headlineStat: '17.8 archived TMAX stations / 40,000 km² cell',
    radarNote: 'Part of 636-radar US + Europe baseline (~3.2 radars per 100,000 km²).',
    seaLevelNote: 'Strong PSMSL RLR reporting; ECB climate stress tests rely on commercial Moody’s coastal risk layers.',
    layerScores: {
      composite: {
        severity: 'adequate',
        label: 'Transitioning Open',
        summary: 'High station density; ECMWF open data reached 0.1° (~9 km) by 2026, though sub-hourly feeds vary.',
      },
      temperature: {
        severity: 'adequate',
        label: '17.8 TMAX / GBON cell',
        summary: '4,521 archived GHCN-D TMAX stations; high operational GBON compliance.',
      },
      rain: {
        severity: 'adequate',
        label: '26.3 PRCP / GBON cell',
        summary: '6,703 archived GHCN-D PRCP stations plus dense national radar composites.',
      },
      'river-levels': {
        severity: 'adequate',
        label: '70 ≥40-yr GRDC gauges',
        summary: '746 5-arcmin model gauges and broad EStreams / GRDC-Caravan coverage.',
      },
      'sea-level': {
        severity: 'adequate',
        label: 'Strong PSMSL / GLOSS',
        summary: 'Dense European tide gauges; parcel flood-risk models used in ECB stress tests remain commercial.',
      },
    },
  },
  oceania: {
    id: 'oceania',
    name: 'Oceania / SW Pacific',
    shortName: 'Oceania',
    category: 'split-coverage',
    categoryLabel: 'Split Coverage (SIDS Gap)',
    tmaxStations: 1801,
    tmaxPerCell: 8.5,
    prcpStations: 17263,
    prcpPerCell: 81.1,
    grdcLongRecord: 40,
    grdcModelGauges: null,
    caravanNote: 'Australia & New Zealand well covered in GRDC and GRDC-Caravan; Pacific islands absent.',
    operationalStatus: 'Split: Australia & NZ are well-observed; Pacific SIDS sit at ~10% surface GBON compliance with only 6 upper-air stations.',
    missingVsPaywalled:
      'Physically missing across Pacific Small Island Developing States due to ocean logistics, power stability, and satellite telemetry costs.',
    headlineStat: '~10% surface GBON compliance in Pacific SIDS',
    radarNote: 'Continental Australia covered; vast oceanic and Pacific island radar blind spots.',
    seaLevelNote: 'Critical front-line vulnerability across atoll SIDS lacking continuous GNSS co-location.',
    layerScores: {
      composite: {
        severity: 'split',
        label: 'Split: AU/NZ vs. SIDS',
        summary: 'Australia & NZ meet benchmarks while Pacific SIDS have ~10% surface GBON and 6 upper-air stations.',
      },
      temperature: {
        severity: 'split',
        label: '8.5 TMAX / GBON cell',
        summary: '1,801 archived TMAX stations skewed heavily to Australia/NZ; severe island deficits.',
      },
      rain: {
        severity: 'split',
        label: '81.1 PRCP / GBON cell',
        summary: '17,263 archived PRCP stations in AU/NZ; sparse oceanic and atoll rain-gauge reporting.',
      },
      'river-levels': {
        severity: 'split',
        label: '40 ≥40-yr GRDC gauges',
        summary: '40 long-record stations concentrated in Australia & New Zealand.',
      },
      'sea-level': {
        severity: 'critical',
        label: 'SIDS GNSS / Datum Gap',
        summary: 'High sea-level exposure across Pacific islands with uneven vertical land-motion monitoring.',
      },
    },
  },
  'south-america': {
    id: 'south-america',
    name: 'South America',
    shortName: 'S. America',
    category: 'hardware-missing',
    categoryLabel: 'Missing & Fragmented',
    tmaxStations: 463,
    tmaxPerCell: 1.04,
    prcpStations: 6500,
    prcpPerCell: 14.6,
    grdcLongRecord: 3,
    grdcModelGauges: null,
    caravanNote: 'Only 3 ≥40-yr GRDC benchmark stations; improved in GRDC-Caravan via Chile, Brazil, and Argentina.',
    operationalStatus: 'Large GHCN temperature holes (notably interior Amazon & Brazil); coastal tide-gauge gaps in PSMSL.',
    missingVsPaywalled:
      'Missing & fragmented: steep Andes topography degrades satellite rainfall estimates, and national networks (e.g., Brazil ANA) integrate unevenly into real-time global archives.',
    headlineStat: '1.04 archived TMAX stations / 40,000 km² cell',
    radarNote: 'Sparse interior radar coverage across Amazonia and Andean basins.',
    seaLevelNote: 'Notable coastal tide-gauge and co-located GNSS gaps along South & Central American coasts.',
    layerScores: {
      composite: {
        severity: 'critical',
        label: 'Missing & Fragmented',
        summary: 'Interior Amazon TMAX holes, only 3 GRDC ≥40-yr gauges, and Andes satellite rainfall errors.',
      },
      temperature: {
        severity: 'critical',
        label: '1.04 TMAX / GBON cell',
        summary: '463 archived TMAX stations total—barely above 1.0 historically and far lower in real time.',
      },
      rain: {
        severity: 'split',
        label: '14.6 PRCP / GBON cell',
        summary: '6,500 archived PRCP stations, but complex Andes terrain degrades satellite rainfall retrievals.',
      },
      'river-levels': {
        severity: 'critical',
        label: '3 ≥40-yr GRDC gauges',
        summary: 'Only 3 long-record GRDC gauges; GRDC-Caravan adds national series from Chile, Brazil, Argentina.',
      },
      'sea-level': {
        severity: 'critical',
        label: 'PSMSL Coastal Gaps',
        summary: 'Sparse long-term RLR tide gauges and co-located GNSS along Pacific & Atlantic coasts.',
      },
    },
  },
  asia: {
    id: 'asia',
    name: 'Asia',
    shortName: 'Asia',
    category: 'restricted-paywalled',
    categoryLabel: 'Geopolitically Restricted',
    tmaxStations: 1609,
    tmaxPerCell: 1.44,
    prcpStations: 5698,
    prcpPerCell: 5.1,
    grdcLongRecord: 8,
    grdcModelGauges: null,
    caravanNote: '0 open stations in GRDC-Caravan (WMO Region II); only 8 ≥40-yr GRDC benchmark stations.',
    operationalStatus: 'Dense coverage in Japan & East Asia; thin in Central, South, and SE Asia; major SE Asian tide-gauge gaps.',
    missingVsPaywalled:
      'Restricted & paywalled: transboundary river flows are treated as national-security assets (China sold seasonal Brahmaputra gauge data to India for CNY 850,000/yr; MoUs expired 2020/2023; Meghna basin data restricted).',
    headlineStat: '0 open GRDC-Caravan stations (WMO Region II)',
    radarNote: 'Dense in Japan, South Korea, and coastal China; thin across Central, South, and mainland SE Asia.',
    seaLevelNote: 'Severe tide-gauge and co-located GNSS blind spots across Southeast Asia despite huge coastal exposure.',
    layerScores: {
      composite: {
        severity: 'restricted',
        label: 'Restricted & Hoarded',
        summary: 'Gauges exist in many basins, but WMO RA-II has 0 open GRDC-Caravan river stations.',
      },
      temperature: {
        severity: 'split',
        label: '1.44 TMAX / GBON cell',
        summary: '1,609 archived TMAX stations; dense in East Asia, sparse across Central Asia and Siberia.',
      },
      rain: {
        severity: 'critical',
        label: '5.1 PRCP / GBON cell',
        summary: '5,698 archived PRCP stations; thin real-time GPCC feeds outside East Asia.',
      },
      'river-levels': {
        severity: 'restricted',
        label: '0 open Caravan (RA-II)',
        summary: '8 ≥40-yr GRDC stations; transboundary data restricted or traded bilaterally (CNY 850k/yr).',
      },
      'sea-level': {
        severity: 'critical',
        label: 'SE Asia Tide/GNSS Gap',
        summary: 'High delta subsidence risk in South & SE Asia paired with sparse open GNSS-colocated gauges.',
      },
    },
  },
  africa: {
    id: 'africa',
    name: 'Africa',
    shortName: 'Africa',
    category: 'hardware-missing',
    categoryLabel: 'Physically Missing',
    tmaxStations: 690,
    tmaxPerCell: 0.91,
    prcpStations: 2104,
    prcpPerCell: 2.8,
    grdcLongRecord: 4,
    grdcModelGauges: 441,
    caravanNote: 'Only 4 ≥40-yr GRDC gauges; 441 5-arcmin model gauges; Caravan gains limited mainly to South Africa, Namibia, and Liberia.',
    operationalStatus: '37 weather radars for 1.2B people (>50% imprecise); 40% of countries have MHEWS; major PSMSL coastal gaps.',
    missingVsPaywalled:
      'Physically missing: requires an 8× increase in surface observations and 10× increase in upper-air soundings to meet GBON; severe funding, maintenance, and telemetry gaps.',
    headlineStat: '0.91 TMAX stations / cell — below 1.0 GBON minimum',
    radarNote: '37 weather radars for 1.2B people (>50% unable to generate precise data).',
    seaLevelNote: 'Major PSMSL coastal gaps around the continent and lack of co-located GNSS vertical land motion.',
    layerScores: {
      composite: {
        severity: 'critical',
        label: 'Acute Hardware Poverty',
        summary: 'Needs 8× more surface obs and 10× more upper-air soundings; 37 radars for 1.2B people.',
      },
      temperature: {
        severity: 'critical',
        label: '0.91 TMAX / GBON cell',
        summary: '690 archived TMAX stations—below the 1.0 station/cell minimum even before real-time attrition.',
      },
      rain: {
        severity: 'critical',
        label: '2.8 PRCP / GBON cell',
        summary: '2,104 archived PRCP stations and only 37 weather radars continent-wide.',
      },
      'river-levels': {
        severity: 'critical',
        label: '4 ≥40-yr GRDC gauges',
        summary: '4 long-record gauges; Caravan open additions concentrated in South Africa, Namibia, Liberia.',
      },
      'sea-level': {
        severity: 'critical',
        label: 'Major PSMSL Coast Gap',
        summary: 'Long coastlines without datum-controlled RLR gauges or co-located GNSS stations.',
      },
    },
  },
  antarctica: {
    id: 'antarctica',
    name: 'Antarctica & Polar Coasts',
    shortName: 'Antarctica',
    category: 'hardware-missing',
    categoryLabel: 'Extreme Polar Gap',
    tmaxStations: null,
    tmaxPerCell: null,
    prcpStations: 55,
    prcpPerCell: null,
    grdcLongRecord: null,
    grdcModelGauges: null,
    caravanNote: 'Not applicable (ice-sheet runoff monitored via satellite gravimetry/altimetry).',
    operationalStatus: '55 archived GHCN-D precipitation stations; severe polar coastal tide-gauge gaps in PSMSL.',
    missingVsPaywalled: 'Physically sparse due to extreme polar logistics, sea-ice cover, and winter darkness.',
    headlineStat: '55 archived GHCN-D PRCP stations',
    radarNote: 'Research-base instrumentation only; virtually no operational radar network.',
    seaLevelNote: 'Major polar coastal blind spots in PSMSL tide-gauge records.',
    layerScores: {
      composite: {
        severity: 'critical',
        label: 'Polar Logistical Gap',
        summary: 'Sparse automated weather stations at research bases and polar tide-gauge blind spots.',
      },
      temperature: {
        severity: 'critical',
        label: 'Research Bases Only',
        summary: 'Interior ice sheet sparsely sampled by automated weather stations.',
      },
      rain: {
        severity: 'critical',
        label: '55 archived PRCP',
        summary: 'Blowing snow and harsh polar conditions degrade in-situ precipitation gauges.',
      },
      'river-levels': {
        severity: 'split',
        label: 'Ice Sheet Regime',
        summary: 'No conventional river gauging; melt monitored via satellite altimetry.',
      },
      'sea-level': {
        severity: 'critical',
        label: 'Polar Gauge Gap',
        summary: 'PSMSL notes major blind spots along Arctic and Antarctic coastlines.',
      },
    },
  },
};

export const DATASET_INVENTORY: DatasetInventoryItem[] = [
  {
    id: 'rain-ghcn-gpcc',
    domain: 'rain',
    domainLabel: 'Rain (Precipitation)',
    datasets: 'GHCN-Daily & GPCC (in-situ)',
    accessType: 'mixed-restricted',
    accessLabel: 'Open Archive · Declining Real-Time',
    collectors: 'National Meteorological & Hydrological Services (NMHSs)',
    owners: 'NOAA NCEI (US, GHCN-Daily) & DWD (Germany, GPCC for WMO)',
    buyersAndUsers: 'IPCC, climate researchers, humanitarian early-warning analysts (FEWS NET, WFP)',
    coverageGaps:
      'GPCC active station counts fell from >40,000 (1961–1991) to ~7,000–10,000 near-real-time. WMO Resolution 40 permits members to restrict commercial re-export.',
  },
  {
    id: 'rain-satellite-chirps',
    domain: 'rain',
    domainLabel: 'Rain (Precipitation)',
    datasets: 'CHIRPS v2/v3 & GPM IMERG (blended/satellite)',
    accessType: 'open-public',
    accessLabel: 'Open Public',
    collectors: 'NASA / JAXA (GPM constellation) & NOAA / USGS blended with local rain gauges',
    owners: 'UCSB Climate Hazards Center & USGS (CHIRPS); NASA / JAXA (IMERG)',
    buyersAndUsers: 'FEWS NET, World Food Programme, agricultural ministries, drought-index insurers',
    coverageGaps:
      'Complex Andes and East African topography degrades satellite rainfall accuracy without local calibration gauges; USAID-linked program cuts risk widening drought-monitoring gaps.',
  },
  {
    id: 'rain-commercial-radar',
    domain: 'rain',
    domainLabel: 'Rain (Precipitation)',
    datasets: 'Tomorrow.io, Climavision & National Weather Radars',
    accessType: 'commercial-paywalled',
    accessLabel: 'Commercial Paywall / Hardware Gap',
    collectors: 'Private radar/CubeSat constellations (Tomorrow.io, Climavision) & NMHS radar operators',
    owners: 'Private vendors retain proprietary IP over raw high-revisit X-band radar & microwave sounder streams',
    buyersAndUsers:
      'NOAA Commercial Data Program ($7.3M Tomorrow.io microwave sounder contract in 2026), parametric insurers, ag-traders, utilities, aviation (DTN)',
    coverageGaps:
      'Africa has just 37 weather radars for 1.2B people (>50% imprecise) compared with 636 radars across the US and Europe.',
  },
  {
    id: 'temp-ghcn-hadcrut',
    domain: 'temperature',
    domainLabel: 'Temperature',
    datasets: 'GHCN-Daily / GHCNm & HadCRUT5',
    accessType: 'open-public',
    accessLabel: 'Open Archive · Hardware Gaps',
    collectors: 'NMHS land stations, ships/buoys (for SST), and radiosonde weather balloons',
    owners: 'NOAA NCEI (GHCN); UK Met Office & UEA Climatic Research Unit (HadCRUT5)',
    buyersAndUsers: 'IPCC, national climate assessments, energy grid forecasters, sovereign agencies',
    coverageGaps:
      '0% of LDCs meet WMO GBON compliance; Africa (0.91) and South America (1.04) show stark GHCN-Daily TMAX deficits per 40,000 km² cell, plus interior Amazon holes.',
  },
  {
    id: 'temp-era5',
    domain: 'temperature',
    domainLabel: 'Temperature',
    datasets: 'ERA5 Reanalysis & ECMWF Open Data',
    accessType: 'open-public',
    accessLabel: 'Open Public (0.1° by 2026)',
    collectors: 'Assimilated global surface stations, buoys, aircraft, radiosondes, and satellites',
    owners: 'ECMWF / Copernicus Climate Change Service (C3S)',
    buyersAndUsers: 'Climate modelers, central banks, energy utilities, reinsurance modelers',
    coverageGaps:
      'Reanalysis accuracy degrades in regions lacking upper-air radiosondes (12% global upper-air GBON compliance; only 6 upper-air stations across Pacific SIDS).',
  },
  {
    id: 'temp-commercial-gnssro',
    domain: 'temperature',
    domainLabel: 'Temperature',
    datasets: 'Spire, PlanetiQ & Ethereal Space (GNSS-RO)',
    accessType: 'commercial-paywalled',
    accessLabel: 'Commercial Paywall',
    collectors: 'Commercial low-Earth-orbit radio-occultation satellite operators',
    owners: 'Spire Global, PlanetiQ, Ethereal Space; specialized vendor APIs (DTN, AccuWeather, Visual Crossing)',
    buyersAndUsers:
      'NOAA Commercial Data Program awarded $67.1M (Sept 2026) for 10,000 daily GNSS-RO atmospheric temperature and moisture profiles',
    coverageGaps:
      'Proprietary profiles are licensed rather than universally open, creating dual-tier forecasting capabilities between paying agencies and underfunded NMHSs.',
  },
  {
    id: 'sea-psmsl-gloss',
    domain: 'sea-level',
    domainLabel: 'Sea Level',
    datasets: 'PSMSL, GLOSS Core Network & SONEL (GNSS@TG)',
    accessType: 'open-public',
    accessLabel: 'Open Public · Coastal Gaps',
    collectors: 'Port authorities, hydrographic offices, oceanographic institutes (UHSLC, VLIZ)',
    owners: 'NOC Liverpool (PSMSL under IAG/IAPSO), IOC-UNESCO (GLOSS), BODC / UHSLC / VLIZ',
    buyersAndUsers: 'Coastal planners, IPCC, tsunami warning centers, port engineers',
    coverageGaps:
      'Severe tide-gauge gaps along Africa, South/Central America, SE Asia, and polar coasts. Many gauges lack co-located GNSS to separate absolute sea-level rise from land subsidence (Metric vs. RLR records).',
  },
  {
    id: 'sea-altimetry-risk',
    domain: 'sea-level',
    domainLabel: 'Sea Level',
    datasets: 'Sentinel-6 / SWOT Altimetry & Moody’s RMS / Jupiter',
    accessType: 'commercial-paywalled',
    accessLabel: 'Open Satellites · Paywalled Risk Models',
    collectors: 'NASA / ESA / CNES / EUMETSAT satellites; private catastrophe & climate risk analytics firms',
    owners: 'Public space agencies (raw altimetry); Moody’s RMS & Jupiter Intelligence (coastal flood risk scores)',
    buyersAndUsers:
      'Reinsurers, coastal real-estate investors, and banking regulators (e.g., European Central Bank climate stress tests using Moody’s flood data)',
    coverageGaps:
      'Parcel-level coastal flood, surge, and subsidence risk layers are paywalled, locking municipal planners in low-income deltas out of granular exposure models.',
  },
  {
    id: 'river-grdc-caravan',
    domain: 'river-levels',
    domainLabel: 'River Levels & Discharge',
    datasets: 'GRDC (Global Runoff Database) & GRDC-Caravan',
    accessType: 'mixed-restricted',
    accessLabel: 'Open Subset · Severe National Restrictions',
    collectors: 'National Hydrological Services (NHSs) & river basin authorities',
    owners: 'BfG (German Federal Institute of Hydrology, hosting GRDC for WMO); national ministries (USGS, Brazil ANA)',
    buyersAndUsers:
      'Flood warning agencies, dam operators, hydrologists; India paid China CNY 850,000/yr under a 2014 plan for seasonal Brahmaputra gauge data',
    coverageGaps:
      'Only ~1,000 GRDC stations provided discharge records for 2022. In GRDC-Caravan (2025), WMO Region II (Asia) has 0 open stations due to transboundary secrecy (expired China–India MoUs, restricted Meghna Basin).',
  },
  {
    id: 'river-swot-glofas',
    domain: 'river-levels',
    domainLabel: 'River Levels & Discharge',
    datasets: 'NASA/CNES SWOT, USGS NWIS & GloFAS',
    accessType: 'open-public',
    accessLabel: 'Open Public (Width ≥50 m Limit)',
    collectors: 'NASA/CNES SWOT wide-swath radar altimetry; USGS national gauges; Copernicus GloFAS',
    owners: 'NASA / CNES, USGS, ECMWF / Copernicus Emergency Management Service',
    buyersAndUsers: 'Flood forecasters, water resource agencies, agricultural & commodity analysts',
    coverageGaps:
      'SWOT measures water-surface elevation and discharge primarily on rivers >50 m wide, leaving smaller flash-flood tributaries unobserved where ground gauges are missing or restricted.',
  },
];

export const MAP_HOTSPOTS: MapHotspot[] = [
  {
    id: 'hotspot-africa-radar',
    title: 'Sub-Saharan Radar & GBON Deficit',
    regionId: 'africa',
    coordinates: [18, 2],
    layer: 'all',
    blindSpotType: 'Hardware Missing',
    metric: '37 radars / 1.2B pop.',
    detail: '0.91 TMAX stations per 40,000 km² cell; needs 8× surface and 10× upper-air expansion.',
  },
  {
    id: 'hotspot-brahmaputra',
    title: 'Brahmaputra & Meghna Transboundary Basins',
    regionId: 'asia',
    coordinates: [91.5, 26.5],
    layer: 'river-levels',
    blindSpotType: 'Geopolitically Restricted',
    metric: '0 open Caravan (RA-II)',
    detail: 'India paid CNY 850,000/yr for seasonal flood data; MoUs expired 2020/2023; Meghna data restricted.',
  },
  {
    id: 'hotspot-pacific-sids',
    title: 'Pacific Small Island Developing States',
    regionId: 'oceania',
    coordinates: [172, -14],
    layer: 'temperature',
    blindSpotType: 'Hardware Missing',
    metric: '~10% GBON · 6 upper-air',
    detail: 'High ocean-climate exposure with acute upper-air radiosonde and co-located GNSS shortages.',
  },
  {
    id: 'hotspot-amazon',
    title: 'Interior Amazonia Temperature Hole',
    regionId: 'south-america',
    coordinates: [-62, -4],
    layer: 'temperature',
    blindSpotType: 'Hardware Missing',
    metric: '1.04 TMAX / GBON cell',
    detail: 'Only 3 ≥40-yr GRDC river gauges across South America; Andes terrain degrades satellite rain estimates.',
  },
  {
    id: 'hotspot-se-asia-coast',
    title: 'Southeast Asian Delta & Coastlines',
    regionId: 'asia',
    coordinates: [106, 11],
    layer: 'sea-level',
    blindSpotType: 'Hardware Missing',
    metric: 'Missing GNSS@TG',
    detail: 'Sparse PSMSL datum-controlled gauges & missing co-located GNSS mask local land subsidence.',
  },
  {
    id: 'hotspot-noaa-cdp',
    title: 'Commercial Data Buyback (NOAA CDP)',
    regionId: 'north-america',
    coordinates: [-98, 39],
    layer: 'composite',
    blindSpotType: 'Commercial Layer',
    metric: '$67.1M + $7.3M (2026)',
    detail: 'NOAA buys GNSS-RO profiles (Spire/PlanetiQ) & Tomorrow.io microwave sounders; Moody’s/DTN paywall risk.',
  },
];

// Country-level field notes for prominent countries clicked on the map
export const COUNTRY_FIELD_NOTES: Record<string, string> = {
  India:
    'Transboundary hydrological data in the Meghna Basin is restricted; India previously paid China CNY 850,000/yr under a 2014 plan for seasonal Brahmaputra gauge readings.',
  China:
    'Bilateral flood-season Brahmaputra gauge MoUs with India expired in 2020/2023; WMO Region II (Asia) lists 0 open stations in the 2025 GRDC-Caravan benchmark.',
  Bangladesh:
    'Downstream delta highly exposed to restricted upstream Himalayan river data and coastal subsidence lacking dense GNSS-colocated gauges.',
  Brazil:
    'National hydrological agency (ANA) contributes to GRDC-Caravan gains, but interior Amazonia remains a major GHCN-Daily temperature blind spot.',
  Chile: 'Contributes key open catchment records helping improve South America’s GRDC-Caravan representation.',
  Argentina: 'Contributes open catchment records to GRDC-Caravan despite only 3 continental ≥40-yr GRDC benchmark stations.',
  'South Africa':
    'One of the few African countries (alongside Namibia and Liberia) driving GRDC-Caravan open river catchment gains.',
  Namibia: 'Contributes open catchment records to GRDC-Caravan, standing out against severe continent-wide river data scarcity.',
  Liberia: 'Provides notable open catchment additions in GRDC-Caravan within West Africa.',
  'United States of America':
    'Dense public USGS/NOAA backbone supplemented by NOAA Commercial Data Program contracts ($67.1M GNSS-RO; $7.3M Tomorrow.io in 2026).',
  Germany:
    'Hosts DWD (GPCC custodian for WMO) and BfG (Global Runoff Data Centre custodian for WMO).',
  'United Kingdom':
    'Home to NOC Liverpool (PSMSL sea-level archive) and UK Met Office (HadCRUT5 co-custodian).',
  Australia:
    'Dense national station & GRDC coverage in stark contrast to nearby Pacific SIDS (~10% surface GBON compliance).',
  'New Zealand':
    'Well-observed national network paired with regional Pacific SIDS monitoring challenges.',
  Fiji: 'Representative of Pacific SIDS where surface GBON compliance sits near ~10% and the entire sub-region has only 6 upper-air stations.',
  'Papua New Guinea':
    'High convective rainfall and coastal topography paired with sparse upper-air and radar infrastructure.',
  Vanuatu: 'Pacific SIDS front-line state facing cyclone and sea-level monitoring gaps.',
  'Solomon Is.': 'Pacific SIDS facing acute telemetry, power, and upper-air observation constraints.',
};

// Exhaustive mapping of all 177 world-atlas/countries-110m.json IDs & fallback names
const COUNTRY_ID_TO_REGION: Record<string, RegionId> = {
  // North & Central America + Caribbean
  '124': 'north-america',
  '840': 'north-america',
  '484': 'north-america',
  '304': 'north-america',
  '332': 'north-america',
  '214': 'north-america',
  '044': 'north-america',
  '591': 'north-america',
  '188': 'north-america',
  '558': 'north-america',
  '340': 'north-america',
  '222': 'north-america',
  '320': 'north-america',
  '084': 'north-america',
  '630': 'north-america',
  '388': 'north-america',
  '192': 'north-america',
  '780': 'north-america',

  // South America
  '238': 'south-america',
  '032': 'south-america',
  '152': 'south-america',
  '858': 'south-america',
  '076': 'south-america',
  '068': 'south-america',
  '604': 'south-america',
  '170': 'south-america',
  '862': 'south-america',
  '328': 'south-america',
  '740': 'south-america',
  '218': 'south-america',
  '600': 'south-america',

  // Europe
  '578': 'europe',
  '250': 'europe',
  '752': 'europe',
  '112': 'europe',
  '804': 'europe',
  '616': 'europe',
  '040': 'europe',
  '348': 'europe',
  '498': 'europe',
  '642': 'europe',
  '440': 'europe',
  '428': 'europe',
  '233': 'europe',
  '276': 'europe',
  '100': 'europe',
  '300': 'europe',
  '008': 'europe',
  '191': 'europe',
  '756': 'europe',
  '442': 'europe',
  '056': 'europe',
  '528': 'europe',
  '620': 'europe',
  '724': 'europe',
  '372': 'europe',
  '380': 'europe',
  '208': 'europe',
  '826': 'europe',
  '352': 'europe',
  '705': 'europe',
  '246': 'europe',
  '703': 'europe',
  '203': 'europe',
  '070': 'europe',
  '807': 'europe',
  '688': 'europe',
  '499': 'europe',

  // Oceania / SW Pacific
  '242': 'oceania',
  '598': 'oceania',
  '548': 'oceania',
  '540': 'oceania',
  '090': 'oceania',
  '554': 'oceania',
  '036': 'oceania',

  // Africa
  '834': 'africa',
  '732': 'africa',
  '180': 'africa',
  '706': 'africa',
  '404': 'africa',
  '729': 'africa',
  '148': 'africa',
  '710': 'africa',
  '426': 'africa',
  '716': 'africa',
  '072': 'africa',
  '516': 'africa',
  '686': 'africa',
  '466': 'africa',
  '478': 'africa',
  '204': 'africa',
  '562': 'africa',
  '566': 'africa',
  '120': 'africa',
  '768': 'africa',
  '288': 'africa',
  '384': 'africa',
  '324': 'africa',
  '624': 'africa',
  '430': 'africa',
  '694': 'africa',
  '854': 'africa',
  '140': 'africa',
  '178': 'africa',
  '266': 'africa',
  '226': 'africa',
  '894': 'africa',
  '454': 'africa',
  '508': 'africa',
  '748': 'africa',
  '024': 'africa',
  '108': 'africa',
  '450': 'africa',
  '270': 'africa',
  '788': 'africa',
  '012': 'africa',
  '232': 'africa',
  '504': 'africa',
  '818': 'africa',
  '434': 'africa',
  '231': 'africa',
  '262': 'africa',
  '800': 'africa',
  '646': 'africa',
  '728': 'africa',

  // Asia (including Eurasia/Siberia & Middle East)
  '643': 'asia',
  '398': 'asia',
  '860': 'asia',
  '360': 'asia',
  '626': 'asia',
  '376': 'asia',
  '422': 'asia',
  '275': 'asia',
  '400': 'asia',
  '784': 'asia',
  '634': 'asia',
  '414': 'asia',
  '368': 'asia',
  '512': 'asia',
  '116': 'asia',
  '764': 'asia',
  '418': 'asia',
  '104': 'asia',
  '704': 'asia',
  '408': 'asia',
  '410': 'asia',
  '496': 'asia',
  '356': 'asia',
  '050': 'asia',
  '064': 'asia',
  '524': 'asia',
  '586': 'asia',
  '004': 'asia',
  '762': 'asia',
  '417': 'asia',
  '795': 'asia',
  '364': 'asia',
  '760': 'asia',
  '051': 'asia',
  '792': 'asia',
  '144': 'asia',
  '156': 'asia',
  '158': 'asia',
  '031': 'asia',
  '268': 'asia',
  '608': 'asia',
  '458': 'asia',
  '096': 'asia',
  '392': 'asia',
  '887': 'asia',
  '682': 'asia',
  '196': 'asia',

  // Antarctica & Southern Ocean
  '010': 'antarctica',
  '260': 'antarctica',
};

const COUNTRY_NAME_FALLBACK: Record<string, RegionId> = {
  'N. Cyprus': 'asia',
  Somaliland: 'africa',
  Kosovo: 'europe',
};

export const PACIFIC_SIDS_IDS = new Set(['242', '598', '548', '540', '090']);
export const EAST_ASIA_DENSE_IDS = new Set(['392', '410', '158']);
export const CARAVAN_AFRICA_GAINS = new Set(['710', '516', '430']);

export function getRegionForCountry(id: string | number | null | undefined, name?: string): RegionId {
  if (id !== null && id !== undefined) {
    const key = String(id).padStart(3, '0');
    if (COUNTRY_ID_TO_REGION[key]) {
      return COUNTRY_ID_TO_REGION[key];
    }
  }
  if (name && COUNTRY_NAME_FALLBACK[name]) {
    return COUNTRY_NAME_FALLBACK[name];
  }
  return 'asia';
}
