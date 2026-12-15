export interface LastMileFunnelStep {
  id: string;
  stage: string;
  metricLabel: string;
  percentage: number;
  source: string;
  detail: string;
}

export interface DisseminationChannel {
  id: string;
  channel: string;
  speed: string;
  congestionRisk: string;
  offlineReach: string;
  adoptionStatus: string;
  failurePoint: string;
}

export interface VulnerabilityComparison {
  id: string;
  group: string;
  mhewsPct: number;
  surfaceGbonPct: number;
  upperAirGbonPct: number;
  note: string;
}

export const LAST_MILE_FUNNEL: LastMileFunnelStep[] = [
  {
    id: 'mobile-signal',
    stage: 'Population within mobile broadband coverage',
    metricLabel: '94–98%',
    percentage: 96,
    source: 'ITU Global Connectivity',
    detail: 'Nearly all inhabited regions sit within cellular signal range—meaning telecom reach rarely explains why alerts fail.',
  },
  {
    id: 'cap-policy',
    stage: 'Population in countries introducing CAP standard',
    metricLabel: '91%',
    percentage: 91,
    source: 'UNDRR / WMO CAP Tracking',
    detail: 'Nominal legislative or policy adoption of the Common Alerting Protocol (CAP) covers most people on paper.',
  },
  {
    id: 'mhews-global',
    stage: 'Countries reporting an active MHEWS (2025–26)',
    metricLabel: '60–70%',
    percentage: 65,
    source: 'UNDRR / WMO Target G (119–136 countries)',
    detail: 'System coverage more than doubled since 2015, yet self-reported existence masks major gaps in 24/7 reach.',
  },
  {
    id: 'mhews-sids',
    stage: 'Small Island Developing States (SIDS) with MHEWS',
    metricLabel: '43%',
    percentage: 43,
    source: 'UNDRR / WMO SIDS Report',
    detail: 'Lowest reported multi-hazard warning coverage of any country grouping globally, despite acute cyclone and surge exposure.',
  },
  {
    id: 'cap-operational',
    stage: 'WMO Members consistently issuing 24/7 CAP alerts',
    metricLabel: '~33%',
    percentage: 33,
    source: 'WMO / ITU EW4All Pillar 3',
    detail: 'While ~127 NMHSs have technical capacity to draft alerts, only roughly one-third sustain automated, multi-channel CAP feeds.',
  },
  {
    id: 'cell-broadcast',
    stage: 'Countries with live Cell Broadcast emergency alerting',
    metricLabel: '~21%',
    percentage: 21,
    source: 'ITU / UNDRR (37–45 countries)',
    detail: 'Only ~37–45 nations have deployed automated Cell Broadcast geo-fenced pushes that bypass network congestion.',
  },
];

export const LAST_MILE_ACTORS = [
  {
    step: '01',
    actor: 'National Meteorological & Hydrological Service (NMHS)',
    role: 'Generates the Hazard Warning',
    howItWorks:
      'Forecasters interpret satellite, radar, river, and weather-model outputs against flood or wind thresholds to declare an alert.',
    commonFailure:
      'Thin Link 1 sensors force overly wide warning zones (false-alarm fatigue), or staff lack 24/7 night/weekend shift coverage.',
  },
  {
    step: '02',
    actor: 'National Disaster Management Office (NDMO) / CAP Hub',
    role: 'Authorizes & Formats the Message (CAP)',
    howItWorks:
      'Translates raw forecast numbers into impact-based guidance (“1.5 m surge in coastal Zone B — evacuate before 18:00”) using XML Common Alerting Protocol (CAP) tools like WMO CAP Composer.',
    commonFailure:
      'Split authority: weather agencies must wait hours for political sign-off from civil defense or interior ministries before pushing public alerts.',
  },
  {
    step: '03',
    actor: 'Telecom Regulators & Mobile Operators (ITU / GSMA)',
    role: 'Transmits to Phones & Broadcasters',
    howItWorks:
      'Automated CAP feeds trigger Cell Broadcast towers, location-based SMS, TV/radio crawls, and sirens simultaneously inside the polygon.',
    commonFailure:
      'Only ~37–45 countries have Cell Broadcast; mass SMS queues crash under congestion, and un-backed-up cell towers go dark when grid power fails.',
  },
  {
    step: '04',
    actor: 'Local Authorities, Red Cross / Red Crescent (IFRC) & Communities',
    role: 'Reaches Offline Households & Triggers Action',
    howItWorks:
      'Community sirens, mosque/church loudspeakers, megaphones, fishing-boat VHF radio, and local volunteers reach households without phones and guide evacuations.',
    commonFailure:
      'Alerts issued only in national capitals’ primary language or without accessible shelter maps leave elderly, coastal, and informal settlements behind.',
  },
];

export const DISSEMINATION_CHANNELS: DisseminationChannel[] = [
  {
    id: 'cell-broadcast',
    channel: 'Cell Broadcast (CBS)',
    speed: 'Seconds (one-to-many push)',
    congestionRisk: 'None — bypasses voice/SMS queues',
    offlineReach: 'Requires active cell tower & phone battery',
    adoptionStatus: '37–45 countries operational globally',
    failurePoint: 'Telecom operators must configure tower hardware; misses people without mobile phones or in dead zones.',
  },
  {
    id: 'sms',
    channel: 'Location-Based SMS',
    speed: 'Minutes to hours under load',
    congestionRisk: 'High — bottlenecks during mass emergencies',
    offlineReach: 'Requires active cell tower & phone battery',
    adoptionStatus: 'Widely used fallback across LMICs',
    failurePoint: 'Delayed delivery arrives after flash floods hit; per-message carrier fees strain public budgets.',
  },
  {
    id: 'radio-tv',
    channel: 'Community AM/FM Radio & TV Interrupt',
    speed: 'Minutes via CAP broadcast feed',
    congestionRisk: 'None — one-to-many broadcast',
    offlineReach: 'Battery/solar radios work without cellular towers',
    adoptionStatus: 'Primary rural & maritime backbone',
    failurePoint: 'Broadcast stations often lack automated CAP receivers, requiring manual newsroom phone calls at night.',
  },
  {
    id: 'community',
    channel: 'Sirens, Faith Loudspeakers & Volunteer Relays (IFRC)',
    speed: 'Minutes locally once triggered',
    congestionRisk: 'None',
    offlineReach: 'Reaches non-literate, elderly & off-grid residents',
    adoptionStatus: 'Critical in Bangladesh CPP & Pacific island villages',
    failurePoint: 'Underfunded maintenance leaves coastal cyclone sirens rusted or dead without local volunteer drills.',
  },
];

export const VULNERABILITY_OVERLAP_METRICS: VulnerabilityComparison[] = [
  {
    id: 'global',
    group: 'Global Average',
    mhewsPct: 65,
    surfaceGbonPct: 38,
    upperAirGbonPct: 21,
    note: 'Only 9% of WMO members meet both surface and upper-air GBON rules simultaneously.',
  },
  {
    id: 'sids',
    group: 'Small Island Developing States (SIDS)',
    mhewsPct: 43,
    surfaceGbonPct: 9,
    upperAirGbonPct: 13,
    note: '~90% of required GBON observations missing; 21 of 40 SIDS have 0 active weather balloons in IGRA2.',
  },
  {
    id: 'ldcs',
    group: 'Least Developed Countries (LDCs)',
    mhewsPct: 52,
    surfaceGbonPct: 7,
    upperAirGbonPct: 6,
    note: '0% full GBON compliance; lowest MHEWS comprehensiveness globally despite acute flood/drought risk.',
  },
  {
    id: 'ew4all-30',
    group: 'EW4All Initial 30 Priority Nations',
    mhewsPct: 46,
    surfaceGbonPct: 5,
    upperAirGbonPct: 6,
    note: 'Fast-tracked under UN EW4All because severe observation gaps coincide with high disaster vulnerability.',
  },
];

export const MORTALITY_EVIDENCE = [
  {
    stat: '~6× higher',
    label: 'Disaster mortality rate with limited early warnings',
    detail:
      'Countries with limited-to-moderate Multi-Hazard Early Warning Systems suffer nearly six times higher disaster-related death rates than countries with substantial or comprehensive coverage (UNDRR / WMO).',
  },
  {
    stat: '>90% of 2M',
    label: 'Weather & climate disaster deaths (1970–2021) in developing nations',
    detail:
      'While richer nations recorded ~60% of the $4.3 trillion in insured and asset losses, developing countries, LDCs, and SIDS absorbed over 90% of the ~2 million lives lost (WMO Atlas).',
  },
  {
    stat: '50k → <20k/yr',
    label: 'Annual disaster death drop where warning systems matured',
    detail:
      'Even as extreme weather events rose five-fold from the 1970s to 2010s, annual fatalities fell by more than half wherever forecasting, CAP alerts, and community shelters scaled together.',
  },
  {
    stat: '24 hr = -30%',
    label: 'Damage reduction from just 24 hours of storm warning',
    detail:
      'Global Commission on Adaptation estimates just 24 hours’ notice of an oncoming storm or heatwave cuts asset damage by up to 30%—if Links 1, 2, and 3 hold.',
  },
];
