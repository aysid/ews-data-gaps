import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { MORTALITY_EVIDENCE } from '../data/lastMileData';
import { VulnerabilitySensorMap } from './VulnerabilitySensorMap';
import {
  InstalledVsLiveChart,
  InstrumentKey,
  LastMileFunnelChart,
  PenInkInstrument,
  SensorDisparityChart,
} from './DominoMiniCharts';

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

const dominoColors = (state: DominoGlyphProps['state']) => ({
  fill: state === 'broken' ? '#C2410C' : state === 'toppled' ? '#78716C' : '#0F766E',
  stroke: state === 'broken' ? '#9A3412' : state === 'toppled' ? '#57534E' : '#134E4A',
});

/** The domino face (body, instrument icon, divider, pips, crack), drawn in a 48 × 56 box. */
const DominoFace: React.FC<{ stageId: DominoStage['id']; state: DominoGlyphProps['state'] }> = ({
  stageId,
  state,
}) => {
  const { fill, stroke } = dominoColors(state);
  return (
    <>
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
      </>
  );
};

const DominoGlyph: React.FC<DominoGlyphProps> = ({ stageId, state, className = 'w-8 h-10' }) => {
  const rotation = state === 'broken' ? 'rotate(22 24 48)' : state === 'toppled' ? 'rotate(64 24 48)' : '';

  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <line x1="4" y1="49" x2="44" y2="49" stroke="#CFC7B8" strokeWidth="1.4" />
      <g transform={rotation}>
        <DominoFace stageId={stageId} state={state} />
      </g>
    </svg>
  );
};

/** Hero picture: domino 1 breaks and tips into domino 2; dominoes 3 and 4 still stand. */
const HERO_DOMINOES: { stageId: DominoStage['id']; state: DominoGlyphProps['state']; angle: number; label: string }[] = [
  { stageId: 'detect', state: 'broken', angle: 38, label: '01 · Measure' },
  { stageId: 'share', state: 'toppled', angle: 14, label: '02 · Share' },
  { stageId: 'deliver', state: 'standing', angle: 0, label: '03 · Deliver' },
  { stageId: 'evacuate', state: 'standing', angle: 0, label: '04 · Protect' },
];

const DominoChainHero: React.FC = () => (
  <figure className="border border-[#DFD9CE] bg-[#FBF9F5] p-2.5 h-full">
    <div className="w-full aspect-[16/9] bg-[#F7F4EC] flex items-center justify-center">
      <svg
        viewBox="-6 -14 190 84"
        className="w-[92%] h-auto"
        role="img"
        aria-label="Four dominoes: Measure breaks first and tips into Share, while Deliver and Protect are still standing"
      >
        <line x1="0" y1="49" x2="178" y2="49" stroke="#CFC7B8" strokeWidth="0.8" />
        {HERO_DOMINOES.map((d, i) => (
          <g key={d.stageId} transform={`translate(${i * 44},0)`}>
            <g transform={`rotate(${d.angle} 35 47)`}>
              <DominoFace stageId={d.stageId} state={d.state} />
            </g>
            <text
              x="24"
              y="62"
              textAnchor="middle"
              fontFamily="ui-monospace, Menlo, monospace"
              fontSize="4.2"
              fontWeight="600"
              fill="#57534E"
            >
              {d.label.toUpperCase()}
            </text>
          </g>
        ))}
        <text
          x="2"
          y="-6"
          fontFamily="ui-monospace, Menlo, monospace"
          fontSize="3.6"
          fontWeight="700"
          fill="#C2410C"
        >
          BREAKS FIRST, THEN KNOCKS THE REST OVER →
        </text>
      </svg>
    </div>
  </figure>
);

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
    title: 'Ground Thermometers & Rain Gauges',
    whatItDoes:
      'Measure rain and temperature where people live.',
    blindSpot:
      'Satellites estimate cloud height from space, but cannot confirm how much rain actually hits saturated soil without ground gauges.',
  },
  {
    num: 'Layer 02',
    iconId: 'balloon',
    title: 'Weather balloons',
    whatItDoes:
      'Go up twice a day to measure winds high in the sky.',
    blindSpot:
      'They need new helium and sensors every day, so they’re the first thing cut.',
  },
  {
    num: 'Layer 03',
    iconId: 'radar',
    title: 'Radars',
    whatItDoes:
      'Spot heavy rain and storms every few minutes.',
    blindSpot:
      'They’re expensive to build and run, so many coasts and islands have none.',
  },
  {
    num: 'Layer 04',
    iconId: 'surge',
    title: 'Tide gauges',
    whatItDoes:
      'Show how fast the sea is rising in a storm.',
    blindSpot:
      'Where they’re broken, forecasters have to guess how big the flood will be.',
  },
];

const LAST_MILE_STEPS = [
  {
    step: '01',
    who: 'Weather office',
    role: 'Triggers the Hazard Alert',
    owns: 'Spots the danger and issues a warning.',
    delay:
      'Too few sensors means warnings cover too big an area, so people stop trusting them. Some offices have no one on at night.',
  },
  {
    step: '02',
    who: 'Disaster office',
    role: 'Approves & Translates Into Action',
    owns: 'Approves the warning and turns it into clear instructions, like “leave Zone B before 6 pm.”',
    delay:
      'Forecasters can wait hours for someone to sign off while the storm gets closer.',
  },
  {
    step: '03',
    who: 'Phone companies and broadcasters',
    role: 'Relays Across Networks & Airwaves',
    owns: 'Send the alert to phones, radio, TV and sirens.',
    delay:
      'Most countries can’t alert every phone at once. Many radio stations still get warnings by a phone call.',
  },
  {
    step: '04',
    who: 'Local leaders and volunteers',
    role: 'Reaches Offline Homes & Guides Shelter',
    owns: 'Use sirens, loudspeakers and door-to-door visits to reach people without phones.',
    delay:
      'Alerts in only one language, or with no shelter nearby, leave many people behind.',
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
      '76,000 volunteers, radar and 14,000 shelters helped 750,000 people leave before the storm hit. No one died directly.',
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
        <div className="flex flex-col gap-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-stone-500 font-medium">
              <span>How a warning gets from the sky to your door</span>
            </div>

            <h1
              className="mt-3 font-serif font-medium tracking-tight text-stone-900 leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
            >
              Where Climate Hits Hardest, We Measure Least
            </h1>

            <p className="mt-4 text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl">
              An early warning system is like four dominoes in a row. When all four stand, disaster
              deaths drop about six times. When one falls, the rest fall too.
            </p>
          </div>

        </div>
      </header>

      <article className="pt-12 space-y-16">
        {/* CHAPTER 1 (merged into the opening): picture + the four dominoes side by side */}
        <section id="story2-dominos" className="scroll-mt-24 -mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <DominoChainHero />
            </div>
            <div className="lg:col-span-5 border border-[#0F766E]/45 bg-[#FBF9F5] flex flex-col">
              <div className="px-4 py-2.5 border-b border-[#DFD9CE] font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                How an intact warning chain saves lives
              </div>
              <ol className="flex-1 divide-y divide-[#DFD9CE]">
                {DOMINO_STAGES.map((stage) => (
                  <li key={stage.id} className="flex items-start gap-3 px-4 py-3">
                    <div className="w-9 h-11 bg-[#F7F4EC] border border-[#EFEAE0] flex items-center justify-center shrink-0">
                      <DominoGlyph stageId={stage.id} state="standing" className="w-7 h-9" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-base font-medium text-stone-900 leading-snug">
                        {stage.step}. {stage.title}
                      </h3>
                      <p className="text-[12.5px] leading-snug text-stone-700">{stage.intactRole}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* CHAPTER 2: DOMINO 1: PRIMER ON DETECTION (Lead Prose -> 4-Col Hardware Strip -> 3-Col Insights) */}
        <section id="story2-detection" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 1: Measure the weather
          </h2>

          {/* Lead Explanation Directly Under Title */}
          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800 space-y-4">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-stone-900">
              A forecast is only as good as the measurements behind it. Where sensors are missing,
              forecasters are guessing.
            </p>
            <p>
              Satellites see clouds from above. They can’t tell how much rain hits the ground or
              how fast the sea is rising.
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
                Why this happens
              </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#DFD9CE]">
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#9A3412]">
                  Challenge A · Local Truth
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Warnings are too vague
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Without local sensors, forecasters can’t tell which street will flood, so they
                  warn a whole region.
                </p>
              </div>
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#9A3412]">
                  Challenge B · Siting Gaps
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Sensors are in the wrong places
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  They sit near airports and roads, where they’re easy to reach, not where floods
                  hit.
                </p>
              </div>
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#9A3412]">
                  Challenge C · Daily Budgets
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Money pays for machines, not repairs
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  When budgets shrink, stations go dark.
                </p>
              </div>
            </div>
          </div>

          <MiniDominoCascade
            brokenIndex={0}
            headline="No measurements, no warning."
            takeaway="If we don’t measure, phones and sirens have nothing useful to say."
          />
        </section>

        {/* CHAPTER 3: DOMINO 2: BEYOND HARDWARE (Lead Prose -> 3-Col Failure Matrix) */}
        <section id="story2-transmission" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 2: Share the data
          </h2>

          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800 space-y-4">
            <p>
              A station on a map isn’t always working. Many are still counted years after they
              stopped sending data.
            </p>
            <p>
              A working gauge is useless if its data never reaches the forecasters.
            </p>
          </div>

          <InstalledVsLiveChart />

          {/* 3-Column Failure Matrix */}
          <div className="mt-8 border border-[#DFD9CE] bg-[#FBF9F5]">
            <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE]">
              <h3 className="font-serif text-base font-medium text-stone-900">
                Three reasons data stops flowing
              </h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#DFD9CE]">
              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412] font-semibold">
                  Failure A · Silent Pipes
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Dead batteries and phone plans
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  The gauge still stands, but it stops sending data.
                </p>
              </div>

              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412] font-semibold">
                  Failure B · Closed Borders
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Borders and silos
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  Countries upstream don’t always share river data. Even agencies in the same country
                  keep it to themselves.
                </p>
              </div>

              <div className="p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#9A3412] font-semibold">
                  Failure C · Commercial Paywalls
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Paywalls
                </h4>
                <p className="mt-2.5 text-[13px] text-stone-700 leading-relaxed">
                  The best local forecasts are sold to airlines and insurers. Local emergency teams
                  get rougher, slower data.
                </p>
              </div>
            </div>
          </div>

          <MiniDominoCascade
            brokenIndex={1}
            headline="Broken data pipes stall warnings even where sensors stand"
            takeaway="A working gauge protects no one if its data is stuck."
          />
        </section>

        {/* CHAPTER 4: DOMINO 3: THE LAST MILE (Lead Prose -> 4-Col Detailed Institutional Handoff Relay) */}
        <section id="story2-last-mile" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 3: Deliver the warning
          </h2>

          {/* Single-Column Narrative Lead Directly Under Title */}
          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800 space-y-4">
            <p>
              A perfect forecast stuck in an office saves no one. The warning passes through four
              groups before it reaches a family, and each handoff takes time.
            </p>
            <p>
              Normal texts jam when everyone uses their phone at once.{' '}
              <strong className="text-stone-900">Cell Broadcast</strong> sends an alert to every phone
              in an area within seconds. Radios, sirens and volunteers help when the power is out.
            </p>
          </div>

          <LastMileFunnelChart />

          {/* Detailed Institutional Handoff Relay (Who Owns It & Where It Fails) */}
          <div className="mt-8 border border-[#DFD9CE] bg-[#FBF9F5]">
            <div className="px-5 py-3 bg-[#F4F0E8] border-b border-[#DFD9CE]">
              <h3 className="font-serif text-base font-medium text-stone-900">
                Who passes the warning along, and where it gets stuck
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
            headline="A slow handoff wastes the time the forecast bought."
            takeaway="Good data still fails if the warning waits for a signature or never reaches homes without phones."
          />
        </section>

        {/* CHAPTER 5: DOMINO 4: HUMAN IMPACT (Lead Prose -> Stats + Map Spotlights -> Map) */}
        <section id="story2-who-pays" className="border-t border-[#DFD9CE] pt-14 scroll-mt-24">
          <h2 className="mb-5 font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Domino 4: Who pays the price?
          </h2>

          {/* Full-Measure Explanation Directly Under Title */}
          <p className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800">
            When warnings fail, people die. The risk is highest where many people live, governments
            are stretched, and sensors are missing.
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
            Keeping all four dominoes standing
          </h2>

          {/* Lead Essay Directly Under Title */}
          <div className="max-w-3xl text-[15.5px] leading-[1.78] text-stone-800">
            <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-stone-900">
              Warnings usually fail because of broken upkeep, closed data and slow handoffs, not hard
              science. Fixing them pays off: one day’s warning can cut storm damage by up to 30%.
            </p>
          </div>

          {/* Balanced Pull-Quote + Bangladesh Preparedness Visual */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 flex items-center py-6 px-6 border-t border-b border-[#D6CEBE] bg-[#FBF9F5]">
              <blockquote className="font-serif italic text-lg sm:text-xl leading-relaxed text-stone-900">
                “Bangladesh went from 300,000 cyclone deaths in 1970 to zero direct deaths in 2023.
                It didn’t take a magic satellite. It took keeping every domino standing.”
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
                    Click a storm to see how deaths fell.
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
                  Pay for upkeep, not just new machines
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  A UN fund (SOFF) now pays to keep stations running in places like the Maldives,
                  Ethiopia and Guyana.
                </p>
              </div>
              <div className="bg-[#FBF9F5] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                  Priority 02 · Domino 2
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Turn silent gauges back on and share river data
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  Brazil, Chile and South Africa have done this. It’s faster than building new ones.
                </p>
              </div>
              <div className="bg-[#FBF9F5] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                  Priority 03 · Domino 3
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Let weather offices send phone alerts directly
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  Chile already does this. Keep radios and volunteers for people who are offline.
                </p>
              </div>
              <div className="bg-[#FBF9F5] p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0F766E]">
                  Priority 04 · Domino 4
                </div>
                <h4 className="mt-1.5 font-serif text-lg font-medium text-stone-900 leading-snug">
                  Spend first where risk is highest
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-stone-700">
                  Crowded floodplains and small islands. That’s where warnings save the most lives
                  per dollar.
                </p>
              </div>
            </div>
          </div>

          {/* Back to top */}
          <div className="mt-10 pt-6 border-t border-[#DFD9CE] flex items-center justify-end">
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
