import React from 'react';

interface MeasurementGuideItem {
  id: string;
  num: string;
  title: string;
  whatIsMeasured: string;
  whereItSits: string;
  howItWorks: string;
  validGapRule: string;
  ewsImpact: string;
}

const MEASUREMENT_GUIDES: MeasurementGuideItem[] = [
  {
    id: 'atmosphere',
    num: '01',
    title: 'Air Temperature, Pressure & Wind',
    whatIsMeasured:
      'Surface air temperature, barometric pressure, humidity, and upper-air wind and moisture profiles.',
    whereItSits:
      'Automated weather stations 1.5–2 m above open ground, plus weather balloons launched twice daily up to ~30 km altitude.',
    howItWorks:
      'Thermometers, barometers, and balloon-borne radio sensors sample conditions and beam readings hourly via cellular or satellite links into forecast models.',
    validGapRule:
      'Valid gap everywhere on land: every populated region experiences heat, storms, and pressure shifts. Tropical regions are never penalized for lacking snow readings.',
    ewsImpact:
      'Because storms travel across borders, missing weather balloons or hourly ground stations upwind degrade 3-to-7-day cyclone and heatwave forecasts globally.',
  },
  {
    id: 'rain-radar',
    num: '02',
    title: 'Rainfall & Storm Radars',
    whatIsMeasured:
      'Accumulated rainfall depth (mm), rain intensity (mm/hr), storm rotation, and hail or wind inside clouds.',
    whereItSits:
      'Tipping-bucket or weighing rain gauges on the ground, Doppler storm radar towers scanning ~250 km radii, and orbiting microwave satellites.',
    howItWorks:
      'Ground gauges catch and weigh falling rain directly; Doppler radars bounce pulses off raindrops every 5–10 minutes to track storm movement live.',
    validGapRule:
      'Valid gap across inhabited catchments—even arid regions suffer lethal flash floods. Satellites struggle over steep mountains and intense tropical downpours without ground calibration.',
    ewsImpact:
      'Without Doppler radar (Africa has 37 vs. 636 in the US + Europe), forecasters cannot issue hour-by-hour flash-flood or severe-thunderstorm warnings.',
  },
  {
    id: 'rivers',
    num: '03',
    title: 'River Levels & Discharge',
    whatIsMeasured:
      'Water surface height (stage in meters) and total river flow volume (m³/s) moving downstream.',
    whereItSits:
      'Bridges, riverbanks, and dam spillways along perennial rivers, paired with SWOT wide-swath radar satellites (for rivers >50 m wide).',
    howItWorks:
      'Pressure sensors or downward-looking radar gauges log water height continuously and convert it into flow volume using local riverbed profiles.',
    validGapRule:
      'Valid gap only across year-round river basins. Hyper-arid deserts without permanent rivers are masked as N/A; populated basins that withhold data (like Asia) count as restricted gaps.',
    ewsImpact:
      'Upstream river gauges give downstream towns hours to days of warning before a flood crest arrives. When cross-border gauges are withheld, downstream deltas fly blind.',
  },
  {
    id: 'sea-level',
    num: '04',
    title: 'Coastal Sea Level & Storm Surge',
    whatIsMeasured:
      'Local sea-surface height relative to land (tide + storm surge + sea-level rise) and vertical land sinking.',
    whereItSits:
      'Port jetties and coastal piers, ideally bolted alongside continuous GPS receivers anchored into bedrock.',
    howItWorks:
      'Stilling-well floats or acoustic/radar gauges measure water height every few minutes; co-located GPS tells whether the land itself is sinking faster than the ocean rises.',
    validGapRule:
      'Valid gap only for coastal and island states. All 41 landlocked countries are masked out as Inland / Landlocked (N/A) on the Surge map.',
    ewsImpact:
      'Live coastal gauges trigger tsunami and tropical-cyclone storm-surge evacuations, while steady-benchmark records tell cities how high to build floodwalls.',
  },
];

export const MeasurementGuide: React.FC = () => {
  return (
    <section className="py-10 border-b border-[#DFD9CE]">
      <div className="mb-6 max-w-3xl">
        <p className="text-xs uppercase tracking-widest text-stone-500 font-medium">
          Field Guide 1.0 · How Each Climate Variable Is Sensed
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-stone-900">
          What Is Measured, Where Sensors Sit, and What Counts as a Valid Gap
        </h2>
        <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
          All four physical sensor families on Link 1—and why not every blank spot on a map counts as an observation gap.
        </p>
      </div>

      <div className="border border-[#DFD9CE] bg-[#FBF9F5] overflow-x-auto">
        <table className="w-full min-w-[880px] text-left border-collapse text-xs">
          <thead className="bg-[#F4F0E8] border-b border-[#DFD9CE] text-[11px] uppercase tracking-wider text-stone-600">
            <tr>
              <th className="py-3 px-4 font-semibold w-[17%]">Sensor Family</th>
              <th className="py-3 px-4 font-semibold w-[16%]">What Is Measured</th>
              <th className="py-3 px-4 font-semibold w-[17%]">Where Sensors Sit</th>
              <th className="py-3 px-4 font-semibold w-[17%]">How It Works</th>
              <th className="py-3 px-4 font-semibold w-[17%] text-[#0F766E]">
                What Counts as a Valid Gap
              </th>
              <th className="py-3 px-4 font-semibold w-[16%] text-[#9A3412]">
                Early Warning Impact
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DFD9CE]">
            {MEASUREMENT_GUIDES.map((guide) => (
              <tr key={guide.id} className="align-top hover:bg-[#F7F4EC] transition-colors">
                <td className="py-4 px-4">
                  <div className="font-mono text-[11px] text-stone-500">{guide.num}</div>
                  <div className="mt-0.5 font-serif text-base font-medium text-stone-900 leading-snug">
                    {guide.title}
                  </div>
                </td>
                <td className="py-4 px-4 text-stone-800 leading-relaxed">
                  {guide.whatIsMeasured}
                </td>
                <td className="py-4 px-4 text-stone-700 leading-relaxed">
                  {guide.whereItSits}
                </td>
                <td className="py-4 px-4 text-stone-700 leading-relaxed">
                  {guide.howItWorks}
                </td>
                <td className="py-4 px-4 text-stone-800 leading-relaxed">
                  {guide.validGapRule}
                </td>
                <td className="py-4 px-4 text-stone-800 leading-relaxed">
                  {guide.ewsImpact}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
