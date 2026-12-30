import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import clubhouseExterior from '../assets/clubhouse-exterior.jpg';
import SectionLeaves from './SectionLeaves.jsx';
import parksImg from '../assets/images/park-path-with-benches-lined-by-trees.jpg';
import walkingTrailsImg from '../assets/images/stone-pathway-lush-green-park.jpg';
import playParkImg from '../assets/images/active-boy-sliding-down.jpg';
import plantationImg from '../assets/images/tea-farm-morning.jpg';
import communityGatheringImg from '../assets/images/jeju-island-korea-october-12-osulloc-tea-museum-is-f.jpg';
import sportsCourtsImg from '../assets/images/sports-ground-top-aerial-view-from-drone.jpg';
import openGymImg from '../assets/images/sports-girls-park.jpg';
import meditationImg from '../assets/images/young-woman-outdoors-meditation-exercises-girl-does-lotus-pose-relaxation-wellness-calmness-relax-healthy-active-lifestyle-concept.jpg';
import indoorGamesImg from '../assets/images/illustration-3d-architecture-rendering-3d-representation-3d.jpg';
import yogaPavilionImg from '../assets/images/young-woman-practicing-yoga-beautiful-tropical-setting-she-is-sitting-lotus-pose-with-her-eyes-closed-her-hands-resting-her-knees.jpg';
import cricketNetImg from '../assets/images/facing-incoming-cricket-ball-cricketer-swinging-bat-inside-green-net-cage-wearing-helmet-pads.jpg';

import parkIconRaw from '../assets/icons/park_1824501.svg?raw';
import walkingTrailsIconRaw from '../assets/icons/race_3667200.svg?raw';
import playParkIconRaw from '../assets/icons/playground_7017051.svg?raw';
import plantationIconRaw from '../assets/icons/sowing_10206291.svg?raw';
import communityIconRaw from '../assets/icons/team_13886833.svg?raw';
import sportsCourtsIconRaw from '../assets/icons/basketball-field_7348618.svg?raw';
import openGymIconRaw from '../assets/icons/dumbbell_10772604.svg?raw';
import meditationIconRaw from '../assets/icons/perception_14528191.svg?raw';
import clubhouseIconRaw from '../assets/icons/city_13002704.svg?raw';
import indoorGamesIconRaw from '../assets/icons/game_16422254.svg?raw';
import yogaPavilionIconRaw from '../assets/icons/silhouette_12757231.svg?raw';
import cricketNetIconRaw from '../assets/icons/cricket nets.svg?raw';

function formatAmenitySvg(raw) {
  return raw
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/#000000|#010101|#000(?=["';\s])|rgb\(\s*0\s*,\s*0\s*,\s*0\s*\)/gi, 'currentColor')
    .replace(/fill\s*=\s*["']#fff(?:fff)?["']/gi, 'fill="none"')
    .replace(/stroke-width\s*:\s*15(?=[;"'])/gi, 'stroke-width:34')
    .replace(/stroke-width\s*:\s*20(?=[;"'])/gi, 'stroke-width:36')
    .replace(/stroke-width\s*:\s*2(?=[;"'])/gi, 'stroke-width:3.2')
    .replace(/<svg([^>]*)>/i, (_, attrs) => {
      const cleaned = attrs
        .replace(/\s+(?:width|height|fill)\s*=\s*["'][^"']*["']/gi, '')
        .trim();
      return `<svg ${cleaned} fill="currentColor" class="w-full h-full block">`;
    })
    .trim();
}

const AMENITIES = [
  {
    label: 'Parks',
    tag: 'Green Open Spaces',
    image: parksImg,
    detail: 'Open green spaces where residents can take a break, relax and enjoy the outdoors.',
    svg: formatAmenitySvg(parkIconRaw),
  },
  {
    label: 'Walking Trails',
    tag: 'Outdoor Recreation',
    image: walkingTrailsImg,
    detail: 'Dedicated trails that offer a pleasant setting for morning walks and leisurely strolls.',
    svg: formatAmenitySvg(walkingTrailsIconRaw),
  },
  {
    label: "Children's Play Park",
    tag: 'Family & Play',
    image: playParkImg,
    detail: 'A dedicated play area where children can enjoy outdoor activities and spend time with friends.',
    svg: formatAmenitySvg(playParkIconRaw),
  },
  {
    label: 'Plantation',
    tag: 'Natural Greenery',
    image: plantationImg,
    detail: 'Green plantation spaces that bring natural elements into the residential surroundings.',
    svg: formatAmenitySvg(plantationIconRaw),
  },
  {
    label: 'Community Gathering Areas',
    tag: 'Social Living',
    image: communityGatheringImg,
    detail: 'Shared spaces where neighbours can meet, interact and create lasting connections.',
    svg: formatAmenitySvg(communityIconRaw),
  },
  {
    label: 'Sports Courts',
    tag: 'Active Living',
    image: sportsCourtsImg,
    detail: 'Recreational courts that encourage residents to enjoy outdoor games and sporting activities.',
    svg: formatAmenitySvg(sportsCourtsIconRaw),
  },
  {
    label: 'Open Gym',
    tag: 'Fitness & Health',
    image: openGymImg,
    detail: 'An outdoor fitness space for residents who enjoy staying active.',
    svg: formatAmenitySvg(openGymIconRaw),
  },
  {
    label: 'Meditation Ground',
    tag: 'Mindfulness',
    image: meditationImg,
    detail: 'A dedicated outdoor setting for quiet moments, mindfulness and relaxation.',
    svg: formatAmenitySvg(meditationIconRaw),
  },
  {
    label: 'Clubhouse',
    tag: '1 Central Clubhouse',
    image: clubhouseExterior,
    detail: 'A central community facility offering a space for social interaction and recreational activities.',
    svg: formatAmenitySvg(clubhouseIconRaw),
  },
  {
    label: 'Indoor Games',
    tag: 'Leisure & Recreation',
    image: indoorGamesImg,
    detail: 'Indoor recreational activities that offer another way to spend leisure time.',
    svg: formatAmenitySvg(indoorGamesIconRaw),
  },
  {
    label: 'Yoga Pavilion',
    tag: 'Balanced Lifestyle',
    image: yogaPavilionImg,
    detail: 'A dedicated space for yoga, stretching and mindful movement.',
    svg: formatAmenitySvg(yogaPavilionIconRaw),
  },
  {
    label: 'Cricket Net',
    tag: 'Outdoor Sports',
    image: cricketNetImg,
    detail: 'A practice space for residents who enjoy cricket and want to work on their game.',
    svg: formatAmenitySvg(cricketNetIconRaw),
  },
];

const INFRA_HIGHLIGHTS = [
  'Parks and landscaped spaces',
  'Walking and recreational trails',
  "Children's play areas",
  'Plantation spaces',
  'Sports and activity areas',
  'Community gathering spaces',
  'Dedicated clubhouse',
];

const SPECS = [
  { label: 'Project Name', value: 'Green Hills' },
  { label: 'Project Type', value: 'Residential Plotted Development' },
  { label: 'Total Project Area', value: '50 Acres' },
  { label: 'Total Plots', value: '928' },
  { label: 'Clubhouse', value: '1' },
  { label: 'Amenities', value: '12 Planned Amenity Categories' },
  { label: 'Location', value: 'Gokul Nagar, Hosur, Tamil Nadu' },
];

export default function AboutAmenitiesAndSpecs() {
  const [activeAmenity, setActiveAmenity] = useState(AMENITIES[0]);
  const previewRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: previewRef,
    offset: ['start end', 'end start'],
  });
  const previewImgY = useTransform(scrollYProgress, [0, 1], [-55, 55]);

  return (
    <>
      {/* Editorial Amenities Showcase */}
      <section id="amen" className="bg-[#FCFBF8] px-5 sm:px-8 py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>Life Beyond Your Plot</span>
            </p>
            <h2 className="m-0 mt-2 mb-3 text-[#0C2318]">
              Space for the things that make life enjoyable.
            </h2>
            <p className="m-0 text-sm sm:text-[15px] text-[#2A4A3B] leading-relaxed">
              A good residential community is about more than the space you own. It is also about
              the places where you relax, stay active, spend time with family and connect with
              people around you. Green Hills brings together curated outdoor and indoor spaces
              that add more possibilities to everyday living.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left: Editorial 2-Column Index List (Replaces SaaS Icon Tiles) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 border-t border-[#0C2318]/20">
              {AMENITIES.map((item, idx) => {
                const selected = activeAmenity.label === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveAmenity(item)}
                    onMouseEnter={() => setActiveAmenity(item)}
                    className={`text-left py-4 px-4 border-b border-[#0C2318]/15 sm:odd:border-r sm:odd:border-[#0C2318]/10 cursor-pointer flex items-center justify-between gap-3 transition-colors ${selected
                      ? 'bg-[#091B13] text-[#FCFBF8]'
                      : 'bg-transparent text-[#0C2318] hover:bg-[#F6F2EA]'
                      }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-[11px] font-semibold tracking-wider shrink-0 ${selected ? 'text-[#C4A464]' : 'text-[#8E6F36]/75'
                          }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-medium truncate">{item.label}</span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`w-[22px] h-[22px] shrink-0 transition-colors ${selected ? 'text-[#DEC48D]' : 'text-[#0C2318]/80'
                        }`}
                      dangerouslySetInnerHTML={{ __html: item.svg }}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Architectural Full-Height Preview with Scroll Parallax */}
            <div ref={previewRef} className="lg:col-span-6">
              <div className="relative h-[400px] sm:h-[440px] lg:h-full min-h-[440px] rounded-[3px] overflow-hidden border border-[#0C2318]/20 bg-[#091B13]">
                <motion.div
                  style={{ y: previewImgY, scale: 1.28 }}
                  className="absolute inset-0 will-change-transform"
                >
                  {AMENITIES.map((item) => {
                    const isActive = activeAmenity.label === item.label;
                    return (
                      <img
                        key={item.label}
                        src={item.image}
                        alt={item.label}
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ease-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                          }`}
                      />
                    );
                  })}
                </motion.div>
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#07150F]/90 via-[#07150F]/25 to-transparent pointer-events-none" />
                <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8 z-30 border-t border-[#C4A464]/50 pt-5">
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#DEC48D] mb-1.5">
                    {activeAmenity.tag}
                  </span>
                  <h3 className="font-serif font-normal text-3xl text-[#FCFBF8] m-0 mb-2">
                    {activeAmenity.label}
                  </h3>
                  <p className="m-0 text-sm text-[#D6D3CB] leading-relaxed max-w-lg">
                    {activeAmenity.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Planned Infrastructure Architectural Strip */}
          <div id="about" className="relative overflow-hidden mt-16 sm:mt-20 rounded-[3px] bg-[#091B13] border border-[#C4A464]/35 grid grid-cols-1 lg:grid-cols-12 text-[#F6F2EA]">
            <SectionLeaves preset="about-strip-bottom-left" />
            <div className="relative z-10 lg:col-span-7 p-8 sm:p-12">
              <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#DEC48D]">
                <span className="w-6 h-[1px] bg-[#C4A464]" aria-hidden="true" />
                <span>Thoughtfully Planned Spaces</span>
              </p>
              <h3 className="m-0 mt-2.5 mb-4 font-serif font-normal text-3xl sm:text-4xl text-[#FCFBF8] leading-tight">
                A community with room for every generation.
              </h3>
              <p className="m-0 text-sm text-[#D6D3CB] leading-relaxed mb-3">
                Green Hills brings together residential plots, recreational amenities and shared
                spaces within one cohesive community. From children enjoying the play park to adults
                spending time at the clubhouse, fitness areas and community spaces, the planned
                amenities offer something for different interests and lifestyles.
              </p>
              <p className="m-0 text-xs sm:text-sm text-[#D6D3CB]/80 leading-relaxed">
                The focus is on creating a residential environment where open spaces, recreation and
                community life have their place.
              </p>
            </div>
            <div className="lg:col-span-5 bg-[#0C2318] border-t lg:border-t-0 lg:border-l border-[#C4A464]/25 p-8 sm:p-10 flex flex-col justify-center">
              <div className="divide-y divide-[#C4A464]/20">
                {INFRA_HIGHLIGHTS.map((item, idx) => (
                  <div
                    key={item}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm text-[#FCFBF8]"
                  >
                    <span>{item}</span>
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A464]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Specifications Ledger */}
      <section id="specs" className="relative overflow-hidden bg-[#F6F2EA] px-5 sm:px-8 py-16 sm:py-20 border-t border-[#0C2318]/10">
        <SectionLeaves preset="specs-bottom-right" />
        <div className="relative z-10 max-w-[1320px] mx-auto">
          <div className="mb-10">
            <p className="m-0 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8E6F36]">
              <span className="w-7 h-[1px] bg-[#C4A464]" aria-hidden="true" />
              <span>Project at a Glance</span>
            </p>
            <h2 className="m-0 mt-2 text-[#0C2318]">Green Hills – Project Specifications</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#0C2318]/20">
            {SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-5 px-2 sm:px-4 border-b border-[#0C2318]/15 md:odd:border-r md:odd:border-[#0C2318]/15 flex items-baseline justify-between gap-6"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E6F36]">
                  {spec.label}
                </span>
                <strong className="text-right font-serif font-normal text-lg sm:text-xl text-[#0C2318]">
                  {spec.value}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
