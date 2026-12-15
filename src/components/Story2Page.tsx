import React, { useState } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { MORTALITY_EVIDENCE } from '../data/lastMileData';
import { VulnerabilitySensorMap } from './VulnerabilitySensorMap';
import {
  InstalledVsLiveChart,
  InstrumentKey,
  LastMileFunnelChart,
  PenInkInstrument,
  SensorDisparityChart,
} from './DominoMiniCharts';
import dominoChainImg from '../assets/images/style_sample_domino_chain_1797285809125.jpg';

export type PageRoute = 'story' | 'appendix';

interface Story2PageProps {
  onNavigate: (page: PageRoute, scrollId?: string) => void;
}

interface DominoStage {
  id: 'detect' | 'share' | 'deliver' | 'evacuate';
  step: string;
  title: string;
  actor: string;
  intactRole: string;
}

interface DetectionLayer {
  num: string;
  iconId: InstrumentKey;
  title: string;
  whatItDoes: string;
  blindSpot: string;
}

interface IllustrationFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

const IllustrationFrame: React.FC<IllustrationFrameProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`border border-[#DFD9CE] bg-[#FBF9F5] p-2.5 ${className}`}>
      <div className={`w-full overflow-hidden bg-[#F7F4EC] ${aspectClass} flex items-center justify-center`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover mix-blend-multiply"
          />
        ) : (
          <div className="p-4 text-center text-xs text-stone-500 font-serif italic">{alt}</div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 pt-1.5 border-t border-[#EFEAE0] text-[11px] leading-snug text-stone-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

interface DominoGlyphProps {
  stageId: DominoStage['id'];
  state: 'standing' | 'broken' | 'toppled';
  className?: string;
}

const DominoGlyph: React.FC<DominoGlyphProps> = ({ stageId, state, className = 'w-8 h-10' }) => {
  const fill =
    state === 'broken' ? '#C2410C' : state === 'toppled' ? '#78716C' : '#0F766E';
  const stroke =
    state === 'broken' ? '#9A3412' : state === 'toppled' ? '#57534E' : '#134E4A';
  const rotation = state === 'broken' ? 'rotate(22 24 48)' : state === 'toppled' ? 'rotate(64 24 48)' : '';

  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <line x1="4" y1="49" x2="44" y2="49" stroke="#CFC7B8" strokeWidth="1.4" />
      <g transform={rotation}>
        <rect
          x="13"
          y="7"
          width="22"
          height="40"
          rx="1.5"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.2"
        />
        {/* Etched instrument motif in upper domino half */}
        {stageId === 'detect' && (
          <g stroke="#FBF9F5" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 13 H28 L25.5 17.5 V23 H22.5 V17.5 Z" />
            <line x1="21" y1="11" x2="21" y2="11.5" />
            <line x1="24" y1="10.5" x2="24" y2="11" />
            <line x1="27" y1="11" x2="27" y2="11.5" />
          </g>
        )}
        {stageId === 'share' && (
          <g stroke="#FBF9F5" strokeWidth="1.3" fill="none" strokeLinecap="round">
            <circle cx="24" cy="18" r="1.4" fill="#FBF9F5" stroke="none" />
            <path d="M20.5 15 A5 5 0 0 0 20.5 21" />
            <path d="M27.5 15 A5 5 0 0 1 27.5 21" />
            <path d="M18 12.8 A8.2 8.2 0 0 0 18 23.2" />
            <path d="M30 12.8 A8.2 8.2 0 0 1 30 23.2" />
          </g>
        )}
        {stageId === 'deliver' && (
          <g stroke="#FBF9F5" strokeWidth="1.25" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 23.5 L24 12.5 L28 23.5" />
            <line x1="21.5" y1="20" x2="26.5" y2="20" />
            <path d="M18.5 13 A7 7 0 0 0 18.5 19" />
            <path d="M29.5 13 A7 7 0 0 1 29.5 19" />
          </g>
        )}
        {stageId === 'evacuate' && (
          <g stroke="#FBF9F5" strokeWidth="1.3" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 18 L24 12.5 L30.5 18" />
            <path d="M19.5 17.5 V23 H28.5 V17.5" />
            <rect x="22.8" y="19.5" width="2.4" height="3.5" fill="#FBF9F5" stroke="none" />
          </g>
        )}

        {/* Center divider */}
        <line x1="16" y1="27.5" x2="32" y2="27.5" stroke="#FBF9F5" strokeOpacity="0.65" strokeWidth="1" />

        {/* Lower domino pips */}
        {stageId === 'detect' && <circle cx="24" cy="37" r="2" fill="#FBF9F5" />}
        {stageId === 'share' && (
          <g fill="#FBF9F5">
            <circle cx="20.5" cy="34.5" r="1.7" />
            <circle cx="27.5" cy="39.5" r="1.7" />
          </g>
        )}
        {stageId === 'deliver' && (
          <g fill="#FBF9F5">
            <circle cx="19.5" cy="33.5" r="1.5" />
            <circle cx="24" cy="37" r="1.5" />
            <circle cx="28.5" cy="40.5" r="1.5" />
          </g>
        )}
        {stageId === 'evacuate' && (
          <g fill="#FBF9F5">
            <circle cx="20.5" cy="34" r="1.5" />
            <circle cx="27.5" cy="34" r="1.5" />
            <circle cx="20.5" cy="40" r="1.5" />
            <circle cx="27.5" cy="40" r="1.5" />
          </g>
        )}

        {/* Crack mark when broken */}
        {state === 'broken' && (
          <path
            d="M20 9 L26 20 L21 29 L27 44"
            fill="none"
            stroke="#FFF7F3"
            strokeWidth="1.4"
            strokeOpacity="0.9"
          />
        )}
      </g>
    </svg>
  );
};

const DOMINO_STAGES: DominoStage[] = [
  {
    id: 'detect',
    step: '01',
    title: 'Detect',
    actor: 'Thermometers, rain gauges, balloons, radars & surge gauges',
    intactRole:
      'Four physical layers measure local heat, rain, upper-air winds, storm cores, and coastal sea rise continuously.',
  },
  {
    id: 'share',
    step: '02',
    title: 'Share',
    actor: 'Live telemetry pipes, open borders & public feeds',
    intactRole:
      'Sensor readings flow openly over real-time internet or satellite connections to forecast centers and downstream neighbors.',
  },
  {
    id: 'deliver',
    step: '03',
    title: 'Deliver',
    actor: 'Forecasters, disaster offices, cell towers & local relays',
    intactRole:
      'Automated phone broadcasts, radio interrupts, coastal sirens, and community volunteers turn forecasts into plain-language action.',
  },
  {
    id: 'evacuate',
    step: '04',
    title: 'Protect',
    actor: 'Households, local authorities & community shelters',
    intactRole:
      'Families receive 24+ hours of trusted notice to move to shelters and protect homes before a storm makes landfall.',
  },
];

const DETECTION_LAYERS: DetectionLayer[] = [
  {
    num: 'Layer 01',
    iconId: 'ground',
    title: 'Ground Thermometers & Rain Gauges (200 × 200 km)',
    whatItDoes:
      'Automated surface stations anchor forecasts to real temperatures, humidity, air pressure, and localized downpours at street level.',
    blindSpot:
      'Satellites estimate cloud height from space, but cannot confirm how much rain actually hits saturated soil without ground gauges.',
  },
  {
    num: 'Layer 02',
    iconId: 'balloon',
    title: 'Twice-Daily Weather Balloons (Up to 30 km)',
    whatItDoes:
      'Hydrogen or helium balloons carry sensors through the atmosphere twice a day, measuring vertical wind shear, moisture, and pressure layers.',
    blindSpot:
      'Inside thick cyclone clouds, satellites cannot see vertical wind layers. Balloons also need daily helium and disposable sensors, so budget cuts ground them first.',
  },
  {
    num: 'Layer 03',
    iconId: 'radar',
    title: 'Storm-Scanning Radars',
    whatItDoes:
      'Doppler radars sweep hundreds of kilometers every few minutes to spot flash-flood cores, hail, and rotating cyclone eyewalls before landfall.',
    blindSpot:
      'High installation costs and ongoing calibration keep many tropical coasts, mountain valleys, and island archipelagos with zero live radar coverage.',
  },
  {
    num: 'Layer 04',
    iconId: 'surge',
    title: 'Coastal Surge & Tide Gauges',
    whatItDoes:
      'Harbor and reef gauges track rising ocean water in real time so coastal towns know whether a storm brings minor flooding or a lethal wall of water.',
    blindSpot:
      'On exposed river deltas and low-lying islands, broken or outdated gauges leave forecasters estimating storm surge from rough models.',
  },
];

const LAST_MILE_STEPS = [
  {
    step: '01',
    who: 'National Meteorological & Hydrological Service',
    role: 'Triggers the Hazard Alert',
    owns: 'Watches live radar, river crests, and storm models against local flood or wind thresholds to issue a geo-targeted warning zone.',
    delay:
      'Thin Domino 1 sensors force overly wide warning zones that breed false-alarm fatigue—or desks lack 24/7 overnight shift staffing.',
  },
  {
    step: '02',
    who: 'National Disaster Management Office',
    role: 'Approves & Translates Into Action',
    owns: 'Authorizes public release and converts technical weather numbers into plain, Common Alerting Protocol (CAP) instructions (“1.5 m surge in Zone B—evacuate before 18:00”).',
    delay:
      'Split chains of command leave forecasters waiting hours for political sign-off from separate interior or civil-defense ministries while storms accelerate.',
  },
  {
    step: '03',
    who: 'Telecom Regulators & Broadcasters',
    role: 'Relays Across Networks & Airwaves',
    owns: 'Routes standardized CAP feeds automatically to mobile carrier gateways, AM/FM radio stations, television crawls, and municipal siren controllers inside the hazard polygon.',
    delay:
      'Only ~21% of countries (37–45 nations) run live Cell Broadcast tower hardware, and many local radio stations lack automated CAP receivers—forcing manual newsroom calls at night.',
  },
  {
    step: '04',
    who: 'Local Authorities, Red Cross & Faith Volunteers',
    role: 'Reaches Offline Homes & Guides Shelter',
    owns: 'Mobilizes coastal sirens, mosque or church loudspeakers, fishing-boat VHF radios, and neighborhood volunteers to assist elderly, disabled, and off-grid households.',
    delay:
      'Alerts sent only in a capital city’s dominant language—or without accessible nearby shelter routes—leave rural, maritime, and informal settlements behind.',
  },
];

interface MiniDominoCascadeProps {
  brokenIndex: 0 | 1 | 2;
  headline: string;
  takeaway: string;
}

const MiniDominoCascade: React.FC<MiniDominoCascadeProps> = ({
  brokenIndex,
  headline,
  takeaway,
}) => (
  <div className="mt-9 border border-[#C2410C]/45 bg-[#FBF9F5]">
    <div className="px-5 py-2.5 bg-[#FFF7F3] border-b border-[#DFD9CE] flex flex-wrap items-center justify-between gap-2">
      <div className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#C2410C]">
        When Domino {brokenIndex + 1} Falls · Chain Reaction
      </div>
      <div className="text-xs font-mono text-stone-600">{headline}</div>
    </div>

    <div className="p-4 sm:px-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-[#FBF9F5]">
      {DOMINO_STAGES.map((stage, idx) => {
        const isBroken = idx === brokenIndex;
        const isToppled = idx > brokenIndex;

        return (
          <div
            key={stage.id}
            className={`border px-3 py-2.5 flex items-center gap-2.5 ${
              isBroken
                ? 'border-[#C2410C] bg-[#FFF7F3]'
                : isToppled
                  ? 'border-[#D6CEBE] bg-[#F4F0E8]/90'
                  : 'border-[#0F766E]/45 bg-[#FBF9F5]'
            }`}
          >
            <DominoGlyph
              stageId={stage.id}
              state={isBroken ? 'broken' : isToppled ? 'toppled' : 'standing'}
              className="w-7 h-8 shrink-0"
            />

            <div className="min-w-0">
              <div className="text-xs font-semibold text-stone-900 truncate">
                {stage.step}. {stage.title}
              </div>
              <div
                className={`font-mono text-[10px] font-semibold ${
                  isBroken
                    ? 'text-[#C2410C]'
                    : isToppled
                      ? 'text-[#9A3412]'
                      : 'text-[#0F766E]'
                }`}
              >
                {isBroken ? 'BREAK POINT' : isToppled ? 'TOPPLED' : 'STANDING'}
              </div>
            </div>
          </div>
        );
      })}
    </div>

    <div className="px-5 py-4 bg-[#F4F0E8] border-t-2 border-[#C2410C]">
      <div className="font-mono text-[10px] uppercase tracking-wider font-bold text-[#9A3412] mb-1">
        Section Takeaway
      </div>
      <p className="text-sm sm:text-[15px] font-semibold text-stone-900 leading-snug">
        {takeaway}
      </p>
    </div>
  </div>
);

interface BangladeshMilestone {
  id: 'bhola' | 'gorky' | 'sidr' | 'mocha';
  year: string;
  cyclone: string;
  deaths: string;
  x: number;
  y: number;
  dotColor: string;
  effortHeadline: string;
  effortDetail: string;
}

const BANGLADESH_MILESTONES: BangladeshMilestone[] = [
  {
    id: 'bhola',
    year: '1970',
    cyclone: 'Bhola',
    deaths: '300,000+',
    x: 80,
    y: 20,
    dotColor: '#7F1D1D',
    effortHeadline: 'Catalyst · 1972 CPP Launch',
    effortDetail:
      'Almost no coastal shelters or relays existed in 1970. Two years later, Bangladesh and the Red Crescent founded the Cyclone Preparedness Programme (CPP).',
  },
  {
    id: 'gorky',
    year: '1991',
    cyclone: 'Gorky',
    deaths: '~138,000',
    x: 240,
    y: 38,
    dotColor: '#C2410C',
    effortHeadline: 'Build-Out · Raised School Shelters',
    effortDetail:
      'Early volunteer warnings ran ahead of the storm, yet shelter space lagged—spurring nationwide construction of elevated concrete school-cum-shelters.',
  },
  {
    id: 'sidr',
    year: '2007',
    cyclone: 'Sidr',
    deaths: '~3,400',
    x: 400,
    y: 76,
    dotColor: '#B45309',
    effortHeadline: 'Scale-Up · 97% Drop vs. 1991',
    effortDetail:
      'Despite Category 4–5 winds, stronger meteorological tracking, siren relays, and coastal shelters helped slash deaths to a fraction of 1991 losses.',
  },
  {
    id: 'mocha',
    year: '2023',
    cyclone: 'Mocha',
    deaths: '0 direct',
    x: 560,
    y: 104,
    dotColor: '#0F766E',
    effortHeadline: 'Payoff · Full Ground Chain Held',
    effortDetail:
      '76,000+ CPP volunteers, radar tracking, and 14,000+ shelters moved ~750,000 people to safety before landfall—keeping direct fatalities at zero.',
  },
];

export const Story2Page: React.FC<Story2PageProps> = ({ onNavigate }) => {
  const [selectedCycloneId, setSelectedCycloneId] = useState<BangladeshMilestone['id']>('mocha');
  const activeMilestone =
    BANGLADESH_MILESTONES.find((m) => m.id === selectedCycloneId) ?? BANGLADESH_MILESTONES[3];

  return (
    <div className="pt-6 pb-16">
      {/* Editorial Hero */}
      <header className="pt-6 pb-12 border-b border-[#DFD9CE]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-stone-500 font-medium">
              <span>The Early Warning Chain</span>
              <span aria-hidden="true">·</span>
              <span>From Ground Sensors to Doorstep Action</span>
            </div>

            <h1
              className="mt-3 font-serif font-medium tracking-tight text-stone-900 leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
            >
              Why Storms Still Turn Deadly Despite Global Forecasts
            </h1>

            <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl">
              An early warning system works like four standing dominoes. Keep all four standing—from
              weather detection to doorstep evacuation—and disaster death rates drop nearly six-fold.
              Topple any single domino, and downstream protection collapses before a storm hits.
            </p>
          </div>

          <div className="lg:col-span-5">
            <IllustrationFrame
              src={dominoChainImg}
              alt="Editorial woodcut illustration of four standing and tipping dominoes etched with weather instruments"
              caption="When one stage breaks—detection, open sharing, delivery, or shelter action—the remaining dominoes fall."
              aspectClass="aspect-[16/9]"
            />
          </div>
        </div>
      </header>

      <article className="pt-12 space-y-16">
        {/* CHAPTER 1: THE 4 STANDING DOMINOES (Compact 4-Column Architectural Strip) */}
        <section id="story2-dominos" className="scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
              How an Intact Warning Chain Saves Lives
            </h2>

            <span className="font-mono text-xs text-[#0F766E] font-semibold shrink-0">
              Successful Scenario · All 4 stages intact · Target: 24+ hr notice
            </span>
          </div>

          {/* 4 Side-by-Side Standing Dominoes */}
          <div className="border border-[#0F766E]/45 bg-[#FBF9F5]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DFD9CE]">
              {DOMINO_STAGES.map((stage) => (
                <div key={stage.id} className="bg-[#FBF9F5] p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider font-semibold">
                    <span className="text-stone-500">Domino {stage.step}</span>
                    <span className="text-[#0F766E]">Standing</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-13 bg-[#F7F4EC] border border-[#EFEAE0] flex items-center justify-center shrink-0">
                      <DominoGlyph stageId={stage.id} state="standing" className="w-9 h-11" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-lg font-medium text-stone-900 leading-snug">
                        {stage.step}. {stage.title}
                      </h3>
                      <p className="text-xs text-stone-500 leading-snug">{stage.actor}</p>
                    </div>
                  </div>

                  <p className="text-[13px] leading-relaxed text-stone-700">{stage.intactRole}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 2: DOMINO 1: PRIMER ON DETECTION (Lead Prose -> 4-Col Hardware Strip -> 3-Col Insights) */}
        <section id="story2-detection" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 1: Four Physical Layers Before a Warning Can Start
          </h2>

          {/* Lead Explanation Directly Under Title */}
          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800 space-y-4">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-stone-900">
              Forecasts only get as accurate as the physical measurements feeding them. Before a
              warning can start, meteorologists need continuous local readings from the ground, the
              upper atmosphere, storm radars, and exposed coasts—wherever that hardware is missing,
              global models fly blind.
            </p>
            <p>
              Weather satellites spot broad cloud spirals from orbit, yet thick storm tops hide
              what matters most at human height: how hard wind is shearing inside a cyclone, whether
              rain is soaking a hillside, or how fast water is piling onto a harbor wall.
            </p>
          </div>

          {/* Compact 4-Column Hardware Band with Transparent Pen-and-Ink Sketches */}
          <div className="mt-7 border border-[#DFD9CE] bg-[#DFD9CE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px">
            {DETECTION_LAYERS.map((layer) => (
              <div
                key={layer.num}
                className="bg-[#FBF9F5] p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-3 pb-2.5 mb-2.5 border-b border-[#EFEAE0] lg:min-h-[4.75rem]">
                    <PenInkInstrument id={layer.iconId} className="w-12 h-12 shrink-0" />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider font-semibold text-[#0F766E]">
                        {layer.num}
                      </div>
                      <h3 className="mt-0.5 font-serif text-[15px] sm:text-base font-medium text-stone-900 leading-snug">
                        {layer.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-[12.5px] text-stone-700 leading-relaxed">
                    {layer.whatItDoes}
                  </p>
                </div>
                <p className="text-[11.5px] text-[#9A3412] leading-relaxed pt-2.5 border-t border-[#EFEAE0]">
                  <strong className="font-mono text-[10px] uppercase tracking-wider block mb-0.5">
                    Why gaps hurt
                  </strong>
                  {layer.blindSpot}
                </p>
              </div>
            ))}
          </div>

          <SensorDisparityChart />

          {/* Key Challenges & Insights Full-Width 3-Column Strip */}
          <div className="mt-7 border border-[#DFD9CE] bg-[#FBF9F5]">
            <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE]">
              <h3 className="font-serif text-base font-medium text-stone-900">
                Key Challenges &amp; Insights in Physical Detection
              </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#DFD9CE]">
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#9A3412]">
                  Challenge A · Local Truth
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Missing “Local Truth” Forces Vague Warnings
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Global models divide the world into wide squares, and satellites only read cloud
                  tops. Without local gauges and balloons beneath them, forecasters cannot tell
                  which hillside will flash-flood or which narrow bay will surge—forcing overly
                  broad, county-wide alerts that leave hard-hit streets unprepared.
                </p>
              </div>
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#9A3412]">
                  Challenge B · Siting Gaps
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Local Siting Still Misses High-Danger Zones
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Nations broadly know their cyclone coasts and flood basins, yet stations still
                  miss danger zones: rapid informal growth creates new flood corridors faster than
                  maps update, and tight budgets place hardware near airports and paved roads rather
                  than remote watersheds or outer islands.
                </p>
              </div>
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#9A3412]">
                  Challenge C · Daily Budgets
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  One-Time Equipment Grants Don’t Pay for Operations
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Donors frequently fund weather stations or launchers upfront, then leave countries
                  to pay for repairs, replacement parts, and trained crews every day afterward. When
                  annual budgets shrink, recurring launch sites go dark first.
                </p>
              </div>
            </div>
          </div>

          <MiniDominoCascade
            brokenIndex={0}
            headline="Blank spots at ground level blind the entire chain"
            takeaway="Without local thermometers, balloons, radars, and surge gauges feeding live models, downstream forecasts start vague or late—no matter how fast phones or sirens work."
          />
        </section>

        {/* CHAPTER 3: DOMINO 2: BEYOND HARDWARE (Lead Prose -> 3-Col Failure Matrix) */}
        <section id="story2-transmission" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 2: Hardware Is Only Half the Job—What Is Still Reporting Live?
          </h2>

          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800 space-y-4">
            <p>
              Seeing a weather station on a map does not mean it is reporting today. Official
              inventories often still count every thermometer, rain gauge, and river post installed
              over decades—even when a large share no longer reaches live forecast desks.
            </p>
            <p>
              Installing instruments is only half the job. Even intact hardware fails Domino 2
              whenever live telemetry drops out—or stays locked behind borders and paywalls.
            </p>
          </div>

          <InstalledVsLiveChart />

          {/* 3-Column Failure Matrix */}
          <div className="mt-8 border border-[#DFD9CE] bg-[#FBF9F5]">
            <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE]">
              <h3 className="font-serif text-base font-medium text-stone-900">
                Three Ways Live Data Streams Break Down
              </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#DFD9CE]">
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412] font-semibold">
                  Failure A · Silent Pipes
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Stations Built, Live Telemetry Quietly Died
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Automated weather stations depend on small everyday plumbing: solar batteries that
                  corrode, cellular data plans that lapse during budget freezes, and older 2G or 3G
                  networks being shut down. A gauge can sit intact in a field while its modem stops
                  calling home—disappearing completely from live forecast feeds.
                </p>
              </div>

              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412] font-semibold">
                  Failure B · Closed Borders
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Working River Gauges Held Back by Borders &amp; Agency Silos
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Major flood rivers cross national borders, yet upstream agencies often treat
                  river-level data as sensitive security or water-rights information. Even inside a
                  single country, water boards, hydropower dams, and weather services frequently keep
                  measurements in separate databases that never reach downstream warning offices in
                  real time.
                </p>
              </div>

              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412] font-semibold">
                  Failure C · Commercial Paywalls
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  High-Resolution Forecasts Locked Behind Paid Contracts
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Some national agencies and private risk firms sell their sharpest local weather
                  feeds to airlines, shipping companies, and insurers instead of publishing them
                  openly. Local mayors and small island emergency offices—the very people organizing
                  evacuations—are left working with coarse, delayed summaries.
                </p>
              </div>
            </div>
          </div>

          <MiniDominoCascade
            brokenIndex={1}
            headline="Broken data pipes stall warnings even where sensors stand"
            takeaway="Intact gauges protect nobody if dead modems silence readings, river boards withhold upstream crests at borders, or commercial paywalls lock local warning offices out."
          />
        </section>

        {/* CHAPTER 4: DOMINO 3: THE LAST MILE (Lead Prose -> 4-Col Detailed Institutional Handoff Relay) */}
        <section id="story2-last-mile" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 3: From the Forecast Desk to Cell Towers, Sirens, and Doorsteps
          </h2>

          {/* Single-Column Narrative Lead Directly Under Title */}
          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800 space-y-4">
            <p>
              A spotless forecast trapped inside a government office saves nobody. Moving an urgent
              alert from a meteorologist’s desk to a family asleep near a rising river takes a rapid
              relay across four groups—and every handoff delay burns hours.
            </p>
            <p>
              Nearly everyone now lives within reach of a mobile signal, yet ordinary text messages
              jam when thousands of people call at once during a storm. Geo-fenced{' '}
              <strong className="text-stone-900">Cell Broadcast</strong> cuts through that traffic in
              seconds, while battery-powered radios, coastal sirens, and local volunteers keep
              warnings moving if winds knock out power lines.
            </p>
          </div>

          <LastMileFunnelChart />

          {/* Detailed Institutional Handoff Relay (Who Owns It & Where It Fails) */}
          <div className="mt-8 border border-[#DFD9CE] bg-[#FBF9F5]">
            <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE]">
              <h3 className="font-serif text-base font-medium text-stone-900">
                The Institutional Handoff Relay: Who Owns Each Step &amp; Where Warnings Break
              </h3>
            </div>
            <div className="bg-[#DFD9CE] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px">
              {LAST_MILE_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#FBF9F5] p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                      Step {item.step} · {item.role}
                    </div>
                    <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                      {item.who}
                    </h4>
                    <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">{item.owns}</p>
                  </div>
                  <p className="text-xs text-[#9A3412] leading-relaxed pt-3 border-t border-[#EFEAE0]">
                    <strong className="font-mono text-[10px] uppercase tracking-wider block mb-1">
                      Where it fails
                    </strong>
                    {item.delay}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <MiniDominoCascade
            brokenIndex={2}
            headline="A stalled handoff wastes the hours a forecast bought"
            takeaway="Even accurate sensors and open feeds fail when warnings wait on overnight signatures, bottleneck in SMS queues, or miss offline homes without radios, sirens, or volunteers."
          />
        </section>

        {/* CHAPTER 5: DOMINO 4: HUMAN IMPACT (Lead Prose -> Stats + Map Spotlights -> Map) */}
        <section id="story2-who-pays" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 4: Who Pays the Price When Dominoes Fall?
          </h2>

          {/* Full-Measure Explanation Directly Under Title */}
          <p className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800">
            Broken warning chains are not harmless technical gaps. Communities living under falling
            dominoes suffer vastly higher loss of life wherever dense populations, fragile nations,
            and front-line islands meet missing sensors and thin last-mile relays.
          </p>

          {/* 2-Column Mortality Evidence Strip */}
          <div className="mt-7 border border-[#DFD9CE] bg-[#F4F0E8] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#DFD9CE]">
            {MORTALITY_EVIDENCE.slice(0, 2).map((m) => (
              <div key={m.stat} className="p-5">
                <div className="font-mono text-2xl font-medium text-[#7F1D1D] tabular-nums">
                  {m.stat}
                </div>
                <div className="font-serif text-lg font-medium text-stone-900 mt-1.5">
                  {m.label}
                </div>
                <p className="mt-1.5 text-[13px] text-stone-600 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>

          <VulnerabilitySensorMap />
        </section>

        {/* CHAPTER 6: COMMENTARY (Lead Essay -> Quote + Bangladesh Trajectory Visual -> 2x2 Solutions Grid) */}
        <section id="story2-commentary" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Keeping All Four Dominoes Standing Together
          </h2>

          {/* Lead Essay Directly Under Title */}
          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-stone-900">
              Early warning failures are rarely mysteries of physics—they are gaps in upkeep, open
              data, and institutional handoffs. Keeping all four dominoes standing together is one of
              the highest-return public investments available: just 24 hours of advance notice can cut
              storm asset damage by up to 30% while giving families time to reach safety.
            </p>
          </div>

          {/* Balanced Pull-Quote + Bangladesh Preparedness Visual */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex items-center py-6 px-6 border-t border-b border-[#D6CEBE] bg-[#FBF9F5]">
              <blockquote className="font-serif italic text-lg sm:text-xl leading-relaxed text-stone-900">
                “Bangladesh cut cyclone deaths from hundreds of thousands in 1970 to near-zero during
                2023’s Cyclone Mocha—not with one magic satellite, but by keeping detection, trusted
                warnings, sirens, volunteers, and nearby shelters standing together.”
              </blockquote>
            </div>

            <div className="lg:col-span-7 border border-[#DFD9CE] bg-[#FBF9F5] flex flex-col justify-between">
              {/* Visual Header */}
              <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                    Case Study · Bangladesh Cyclone Resilience (1970–2023)
                  </div>
                  <p className="text-xs text-stone-600 mt-0.5">
                    Select any storm milestone to trace how ground infrastructure cut fatalities.
                  </p>
                </div>
                <span className="font-mono text-[11px] text-stone-500">
                  Log-scaled mortality descent
                </span>
              </div>

              {/* Mortality Curve + Interactive Storm Milestone Selectors */}
              <div className="px-5 pt-4 pb-3">
                <div className="relative">
                  <svg
                    viewBox="0 0 640 124"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Stepped decline in Bangladesh cyclone deaths from over 300,000 in 1970 to zero direct deaths in 2023"
                  >
                    <defs>
                      <linearGradient id="bgDropGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#7F1D1D" stopOpacity="0.16" />
                        <stop offset="55%" stopColor="#B45309" stopOpacity="0.12" />
                        <stop offset="100%" stopColor="#0F766E" stopOpacity="0.18" />
                      </linearGradient>
                      <linearGradient id="bgLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#7F1D1D" />
                        <stop offset="45%" stopColor="#C2410C" />
                        <stop offset="100%" stopColor="#0F766E" />
                      </linearGradient>
                    </defs>

                    {/* Subtle baseline gridlines */}
                    <line x1="16" y1="22" x2="624" y2="22" stroke="#ECE6DA" strokeDasharray="3 3" />
                    <line x1="16" y1="64" x2="624" y2="64" stroke="#ECE6DA" strokeDasharray="3 3" />
                    <line x1="16" y1="106" x2="624" y2="106" stroke="#DFD9CE" strokeWidth="1.2" />

                    {/* Area under mortality curve */}
                    <path
                      d="M80 20 C155 20, 165 38, 240 38 C315 38, 325 76, 400 76 C475 76, 485 104, 560 104 L560 106 L80 106 Z"
                      fill="url(#bgDropGrad)"
                    />

                    {/* Mortality descent line */}
                    <path
                      d="M80 20 C155 20, 165 38, 240 38 C315 38, 325 76, 400 76 C475 76, 485 104, 560 104"
                      fill="none"
                      stroke="url(#bgLineGrad)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />

                    {/* Vertical guides & points */}
                    {BANGLADESH_MILESTONES.map((m) => {
                      const isActive = m.id === activeMilestone.id;
                      return (
                        <g
                          key={m.id}
                          className="cursor-pointer"
                          onClick={() => setSelectedCycloneId(m.id)}
                        >
                          <line
                            x1={m.x}
                            y1={m.y}
                            x2={m.x}
                            y2="106"
                            stroke={isActive ? m.dotColor : '#D6CEBE'}
                            strokeWidth={isActive ? '1.8' : '1'}
                            strokeDasharray={isActive ? undefined : '2 2'}
                          />
                          {isActive && (
                            <circle
                              cx={m.x}
                              cy={m.y}
                              r="11"
                              fill="none"
                              stroke={m.dotColor}
                              strokeWidth="1.6"
                              strokeOpacity="0.45"
                            />
                          )}
                          <circle
                            cx={m.x}
                            cy={m.y}
                            r={isActive ? '6.5' : '5'}
                            fill={m.dotColor}
                            stroke="#FBF9F5"
                            strokeWidth="2"
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* 4 Aligned Interactive Storm Selector Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-1">
                  {BANGLADESH_MILESTONES.map((m) => {
                    const isActive = m.id === activeMilestone.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedCycloneId(m.id)}
                        className={`text-left px-2.5 py-2 border transition-colors cursor-pointer ${
                          isActive
                            ? 'border-stone-900 bg-[#F4F0E8]'
                            : 'border-[#DFD9CE] bg-[#FBF9F5] hover:bg-[#F7F4EC]'
                        }`}
                      >
                        <div className="font-mono text-[10px] text-stone-500">
                          {m.year} · {m.cyclone}
                        </div>
                        <div
                          className="font-mono text-xs font-semibold tabular-nums mt-0.5"
                          style={{ color: m.dotColor }}
                        >
                          {m.deaths}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Milestone Effort Note */}
                <div className="mt-3 px-3.5 py-2.5 bg-[#F7F4EC] border border-[#DFD9CE]">
                  <div
                    className="font-mono text-[10px] uppercase tracking-wider font-semibold"
                    style={{ color: activeMilestone.dotColor }}
                  >
                    {activeMilestone.year} {activeMilestone.cyclone} · {activeMilestone.effortHeadline}
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed mt-0.5">
                    {activeMilestone.effortDetail}
                  </p>
                </div>
              </div>

              {/* Bottom 3-Column Ground Effort Summary */}
              <div className="grid grid-cols-3 divide-x divide-[#DFD9CE] border-t border-[#DFD9CE] bg-[#F4F0E8]">
                <div className="px-4 py-3">
                  <div className="font-mono text-sm sm:text-base font-semibold text-[#0F766E] tabular-nums">
                    76,000+
                  </div>
                  <div className="text-[11px] font-semibold text-stone-900">CPP Volunteers</div>
                  <div className="text-[10px] text-stone-600 leading-tight mt-0.5">
                    Door-to-door flags, sirens &amp; megaphones
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-mono text-sm sm:text-base font-semibold text-[#0F766E] tabular-nums">
                    14,000+
                  </div>
                  <div className="text-[11px] font-semibold text-stone-900">Cyclone Shelters</div>
                  <div className="text-[10px] text-stone-600 leading-tight mt-0.5">
                    Elevated concrete school-shelters
                  </div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-mono text-sm sm:text-base font-semibold text-[#0F766E] tabular-nums">
                    ~750,000
                  </div>
                  <div className="text-[11px] font-semibold text-stone-900">Moved in Mocha</div>
                  <div className="text-[10px] text-stone-600 leading-tight mt-0.5">
                    Evacuated ahead of 2023 landfall
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 2x2 Concrete Solutions Grid */}
          <div className="mt-8 border border-[#DFD9CE] bg-[#FBF9F5]">
            <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE]">
              <h3 className="font-serif text-base font-medium text-stone-900">
                Four Practical Fixes to Keep Every Domino Standing
              </h3>
            </div>
            <div className="bg-[#DFD9CE] grid grid-cols-1 md:grid-cols-2 gap-px">
              <div className="bg-[#FBF9F5] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                  Priority 01 · Domino 1
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Fund Daily Operations, Not Only One-Off Hardware
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  UN observation-financing grants (SOFF) now cover ongoing station upkeep and
                  balloon consumables in countries such as Maldives, Ethiopia, and Guyana so live
                  weather feeds stay online after year one.
                </p>
              </div>
              <div className="bg-[#FBF9F5] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                  Priority 02 · Domino 2
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Reconnect Silent Gauges and Share River Data Openly
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  Reconnecting existing stations and opening domestic river pools—as Brazil, Chile,
                  and South Africa have done alongside open global models and NASA/CNES river-height
                  satellites (SWOT)—unlocks live data faster than waiting years to pour new concrete.
                </p>
              </div>
              <div className="bg-[#FBF9F5] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                  Priority 03 · Domino 3
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Automate Cell Broadcast While Keeping Radios and Sirens Live
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  Pre-authorizing weather offices to push geo-fenced tower alerts (as Chile’s SAE
                  system requires) removes manual clearance delays, while solar radios and
                  volunteer networks protect offline households.
                </p>
              </div>
              <div className="bg-[#FBF9F5] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                  Priority 04 · Domino 4
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Target Blind Spots Where Human Exposure Peaks
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  Directing adaptation money first to crowded floodplains and dark island nations
                  closes the gap where early warnings save the greatest number of lives per dollar.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Actions into Data & Methodology */}
          <div className="mt-10 pt-6 border-t border-[#DFD9CE] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('appendix')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-stone-900 text-[#FBF9F5] hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <span>Open Methodology &amp; Full Datasets</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 hover:underline underline-offset-4 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>
      </article>
    </div>
  );
};
