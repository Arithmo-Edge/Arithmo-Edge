import React, {useState} from 'react';
import {ShieldCheck, Swords} from 'lucide-react';
import {MEDIA} from '../assets/media';
import {Arena3DStage} from '../components/Arena3DStage';
import {FaqAccordion, SectionHeader, ShadowBotGauntletWidget} from '../components/CommercialPrimitives';
import {MacroRankMatrix} from '../components/MacroRankMatrix';
import {
  CountUpStat,
  CyberMediaFrame,
  HeroReveal,
  ResilientImage,
  ScrollReveal,
  SpotlightCard,
} from '../components/MotionPrimitives';
import {WebGLHeroCanvas} from '../components/WebGLHeroCanvas';
import {TechTooltip} from '../components/TechTooltip';
import {ARENA_CATALOG, ArenaKey, SHADOW_BOT_PERSONAS} from '../data/ecosystem';

const ARENA_KEYS: ArenaKey[] = ['nt', 'alg', 'geo', 'comb', 'mixed'];

const ARENA_FAQS = [
  {
    q: 'Can I launch 2–10p Arena Duels or Shadow Bot Gauntlets from the Contest Portal?',
    a: 'No. By strict domain separation, all Ranked Arena Duels, Direct Rival Challenges, and Shadow Bot Gauntlets reside strictly inside the 5 Core Arenas (Subsites #1–#5). The Contest Portal (Subsite #6) hosts Scheduled, Warm-Up, and Periodic Sunday Mega Contests only.',
  },
  {
    q: 'How do configurable 2–10 player Ranked Arena Duels work?',
    a: 'Select 1, 5, 15, 30, 60, or 120-minute clocks across 2 to 10 players solving an infinite unseen/AI problem stream (+5 to +50 pts, zero negative marks, 3-level tie-breaker). Duels default to Unrated unless mutual consent activates Rated ELO calculation, and if no humans match within 60s a Stealth ELO-Mirror Bot steps in (0.75× K-factor).',
  },
  {
    q: 'Why is Shadow Bot Gauntlet forced Unrated when set below my Live ELO?',
    a: 'To guarantee zero rating farming against weak sparring bots. Any custom slider target strictly below your Live ELO is mandatory Unrated; targets at or above your Live ELO default to 100% Rated unless you opt into Unrated training.',
  },
  {
    q: 'What happens if my Direct Rival Challenge URL expires after 15 minutes?',
    a: 'Expired 15-minute rival invite links return ZERO quota or pack token deduction automatically. Optionally, you may convert unaccepted invitations into the Global Pool with Stealth Bot backfill.',
  },
  {
    q: 'Why does V1.0 (Dec 16) launch Core (#00) + Mixed Olympiad (#05) first before #01–#04?',
    a: 'Our Mixed-First Staged Rollout concentrates Day-1 matchmaking liquidity into Flagship Mixed Mathematical Olympiad (#05), activating TRK-05 (Seed 200), TRK-10 (Seed 0), TRK-15 (Weighted 70/30 Seed 60), and TRK-16 (Seed 300). Locked Subject Arenas (#01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics) hold a baseline Seed 60 each (4 × 60 = 240 + 60 Mixed = 300) so unlocking each domain progressively post-V1.0 produces zero Track #16 rating jump.',
  },
];

export const ArenasEloPage: React.FC = () => {
  const [selectedArenaKey, setSelectedArenaKey] = useState<ArenaKey>('nt');
  const [genElo, setGenElo] = useState<number>(1500);
  const [expElo, setExpElo] = useState<number>(1700);

  const arena = ARENA_CATALOG[selectedArenaKey];
  const weightedElo = Math.round((0.7 * expElo) + (0.3 * genElo));
  const expertContribution = Math.round(0.7 * expElo);
  const generalContribution = Math.round(0.3 * genElo);
  const matchedTier =
    arena.titles.find((t) => weightedElo >= t.min && weightedElo <= t.max) ?? arena.titles[arena.titles.length - 1];

  const unlockNotice =
    weightedElo >= 2000
      ? 'Unlocked: Grandmaster Peer Review (Expert Segments 1 & 2) + 2000+ Expert Q&A + Arithmo Forge Problemsetting + HQ Consideration'
      : weightedElo >= 1500
        ? 'Unlocked: Arithmo Forge Problemsetting Eligible (requires 6 clean matches at this rating)'
        : 'Training Band: Earn 1500+ Weighted Arena ELO & 6 clean matches to unlock Arithmo Forge problemsetting';

  return (
    <>
      {/* Section 1: Strict No-Mixed ELO Policy Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/70">
        <WebGLHeroCanvas accentHex="#8B5CF6" secondaryHex="#00F0FF" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#050811]/35 to-[#050811]"
        />
        <div className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
              <HeroReveal delay={0.02}>
                <div className="text-xs text-violet-300 font-medium">
                  01 · Subsites #1–#5 · Strict No-Mixed ELO Policy · 20-ELO Federation
                </div>
              </HeroReveal>
              <HeroReveal delay={0.08}>
                <h1 className="hero-title-fluid font-display font-bold text-white">
                  5 Core Arenas, 20-ELO System &amp; Shadow Bot Gauntlet
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.14}>
                <p className="ae-prose text-base sm:text-lg text-slate-300 leading-relaxed prose-measure">
                  Arithmo-Edge prevents single-bucket inflation through its{' '}
                  <TechTooltip term="Strict No-Mixed ELO Policy">20-ELO System</TechTooltip>: every contender tracks{' '}
                  <span className="text-white font-semibold">10 isolated Core Arena ELOs</span> (
                  <TechTooltip term="General ELO">General</TechTooltip> &amp;{' '}
                  <TechTooltip term="Expert ELO">Expert</TechTooltip> across 5 arenas), 5 Weighted Arena ELOs (70% Expert + 30% General), Overall
                  All-Rounder, Championship ELO, Contribution ELO, HQ ELO, plus our 20th track:{' '}
                  <span className="text-cyan-300 font-semibold">Dual-Layer Academy ELO</span> alongside{' '}
                  <TechTooltip term="Shadow Bot Gauntlet">2–10p Duels &amp; Bot Gauntlets</TechTooltip>.
                </p>
              </HeroReveal>
              <HeroReveal delay={0.2}>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href="#shadow-bot-gauntlet" className="btn-cyber px-5 py-3 text-sm whitespace-nowrap">
                    Launch 3-Button Bot &amp; Duel Tab
                  </a>
                  <a href="#elo-simulator" className="btn-glass px-5 py-3 text-sm whitespace-nowrap">
                    Open 100-Tier Badge Simulator
                  </a>
                </div>
              </HeroReveal>
            </div>
            <div className="lg:col-span-5">
              <HeroReveal delay={0.16} className="h-full">
                <div className="h-full min-h-[280px] rounded-2xl border border-slate-800 overflow-hidden relative media-frame group">
                  <ResilientImage
                    src={MEDIA.arenasHero}
                    alt="Head-to-head and multi-player Olympiad arena duel visualization"
                    loading="eager"
                    accentColor="#8B5CF6"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/45 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="text-xs text-rose-300 font-mono-tabular">Subsites #1–#5 Own 2–10p Duel &amp; Bot Zones</div>
                    <p className="ae-prose text-justify text-sm text-slate-200 mt-1.5 leading-relaxed">
                      10 Core Arena ELOs + 5 Weighted Arena ELOs (70% Expert + 30% General) pair with Overall All-Rounder (+35% Championship &amp; +50%
                      Member Academy ELO), Contribution (+10% Academy), HQ ELO, and Dual-Layer Academy ELO.
                    </p>
                  </div>
                </div>
              </HeroReveal>
            </div>
          </div>

          <HeroReveal delay={0.24}>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-800/90 rounded-2xl bg-[#070b16]/80 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80 overflow-hidden">
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-white">
                  <CountUpStat value={5} suffix=" Core Arenas" delayMs={0} />
                </div>
                <div className="text-xs text-slate-400">Number Theory · Algebra · Geometry · Comb · Mixed</div>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-violet-300">
                  <CountUpStat value={10} suffix=" Core Arena ELOs" delayMs={220} />
                </div>
                <div className="text-xs text-slate-400">Strict General &amp; Expert Split Rating</div>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-cyan-300">
                  <CountUpStat value={100} suffix=" ELO Rank Tiers" delayMs={440} />
                </div>
                <div className="text-xs text-slate-400">60 Core Arena Titles + 40 Macro, Merit &amp; Academy Tiers across All 20 ELOs</div>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-rose-300">
                  <CountUpStat value={12} suffix=" Shadow Bots" delayMs={660} />
                </div>
                <div className="text-xs text-slate-400">0–3200+ ELO Calibrated Sparring Personas</div>
              </div>
            </div>
          </HeroReveal>
        </div>
      </section>

      {/* Section 2: Strict Zone Separation — Arenas vs Contest Portal */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-slate-800/60">
        <ScrollReveal>
          <SectionHeader
            kicker="02 · Domain Separation Boundary"
            title="2–10p Duels & Bot Zones Live Inside Arenas · Contest Portal Hosts Tournaments Only"
            subtitle="Eliminating UI clutter by isolating 1–120m real-time sparring from multi-segment scheduled tournaments."
          />
          <div className="grid md:grid-cols-2 gap-6">
            <SpotlightCard className="rounded-2xl p-6 space-y-3 border-cyan-400/35">
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-cyan-300">
                <Swords className="w-4 h-4" />
                <span>Inside Subsites #1–#5 (Each Core Arena)</span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">3-Button Arena Contest &amp; Bot Play Tab</h3>
              <p className="ae-prose text-justify text-sm text-slate-300 leading-relaxed">
                Every arena embeds the 3-Button <code className="font-mono-tabular text-cyan-300">Contest</code> Tab
                exclusively for <strong>2–10p Arena Duels</strong> (1, 5, 15, 30, 60, or 120m infinite stream +5 to +50
                pts, 0 neg marks, 3-level tie-breaker; Unrated default + mutual-consent Rated),{' '}
                <strong>Direct Rival Challenges</strong> (15-min URL, 0 quota loss), and the{' '}
                <strong>Shadow Bot Gauntlet</strong> (0–3200+ slider across 12 Personas).
              </p>
            </SpotlightCard>
            <SpotlightCard className="rounded-2xl p-6 space-y-3 border-amber-400/35">
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-amber-300">
                <ShieldCheck className="w-4 h-4" />
                <span>Inside Subsite #6 (Contest Portal)</span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">Live &amp; Upcoming Scheduled Contests Only</h3>
              <p className="ae-prose text-justify text-sm text-slate-300 leading-relaxed">
                The dedicated <a href="contest-engine.html" className="text-amber-300 underline">Contest Portal</a> hosts
                Mon–Thu Codeforces-Div rounds (#01–#04), Friday Flagship Mixed Olympiad (#05), Saturday Special Windows
                (Dec 21–22 BdMO &amp; Academy Clashes), Periodic Sunday Mega, and World Cup brackets.
              </p>
            </SpotlightCard>
          </div>
          <div className="mt-6 rounded-2xl border border-slate-800 overflow-hidden grid lg:grid-cols-12 items-stretch glass-panel">
            <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto min-h-[210px] relative media-frame">
              <ResilientImage
                src={MEDIA.arenasMatchmaking}
                alt="2 to 10 player Olympiad arena matchmaking across isolated arenas"
                loading="lazy"
                accentColor="#8B5CF6"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/35 to-transparent" />
            </div>
            <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-2.5">
              <div className="text-xs font-mono-tabular text-violet-300">Clean Domain Partitioning · Subsites #1–#5 vs #6</div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                Architectural Separation Between Multi-Player Arena Duels &amp; Scheduled Tournaments
              </h3>
              <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                Isolating 2–10p matchmaking and Bot Gauntlets inside Subsites #1–#5 keeps Mon–Thu Codeforces-Div rounds,
                Friday Flagship Mixed (#05), Saturday Championships (Dec 21–22 BdMO), and Periodic Sunday Mega rounds on
                Subsite #6 uncluttered.
              </p>
              <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300/95 leading-relaxed">
                Inside each arena, players configure 1–120m clocks pulling from an infinite unseen/AI stream (+5 to +50
                pts, zero negative marks, 3-level tie-breaker), mint zero-quota-loss 15-minute Direct Rival URLs
                (Unrated default with mutual-consent Rated option), or calibrate on 12 Shadow Bots.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 3: Interactive 3-Button Contest Tab & Shadow Bot Gauntlet */}
      <section
        id="shadow-bot-gauntlet"
        className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60"
      >
        <ScrollReveal>
          <SectionHeader
            kicker="03 · Interactive Matchmaking & 12-Bot Persona Engine"
            title="Test the 3-Button Arena Contest Tab Live"
            subtitle="Switch between 2–10p Ranked Arena Duels (1–120m), Direct Rival Challenges (15-min URL), and the 0–3200+ Shadow Bot Gauntlet slider mapped to all 12 canonical personas."
          />
          <ShadowBotGauntletWidget />
          <div className="mt-6">
            <CyberMediaFrame
              src={MEDIA.arenasContestTab}
              alt="3-Button Arena Contest Tab hosting 2–10p Duels, Direct Rivals, and Shadow Bot Gauntlet"
              kicker="Live In-Arena Control Deck"
              title="Three Distinct Matchmaking Engines Inside Subsites #1–#5"
              summary="Configurable 1–120m multiplayer rooms (2–10 players, +5 to +50 pts infinite stream), zero-deduction 15-minute Rival links, and 0–3200+ Shadow Bot Gauntlets co-exist inside one control deck."
              details={[
                'Rated duels dispatch verified rating deltas into Arithmo-Core-SDK (engine.js) while enforcing mutual Rated consent, the 24-hour 2-match pairwise cap, and +ΔR System Expectation Override against 2000+ Sentinels.',
                'Direct Rival URLs hold active for 15 minutes with zero quota deduction upon expiry, with optional fallback conversion into the global matchmaking pool.',
              ]}
              accentColor="#00F0FF"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* Section 4: 12 Predefined Bot Personas Full Roster */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <SectionHeader
            kicker="04 · 12 Predefined Shadow Bot Personas (0–3200+)"
            title="Every ELO Bracket Has a Calibrated Olympiad Bot Archetype"
            subtitle="From introductory Spark (0–499) up to Vanguard (e.g., 2885 · Vanguard BOT) and Apex (3000+ · Apex BOT)."
          />
          <div className="mb-6 rounded-2xl border border-violet-400/25 overflow-hidden grid lg:grid-cols-12 items-stretch glass-panel">
            <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto min-h-[210px] relative media-frame">
              <ResilientImage
                src={MEDIA.arenasShadow}
                alt="12 named Shadow Bot personalities spanning 0 to 3200+ ELO"
                loading="lazy"
                accentColor="#8B5CF6"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/35 to-transparent" />
            </div>
            <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-2.5">
              <div className="text-xs font-mono-tabular text-violet-300">Dynamic Sparring Telemetry · 12 Calibrated Personas</div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                Calibrated Behavioral Pacing from Spark (0–499) to Apex (3000+)
              </h3>
              <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                Every Shadow Bot mirrors realistic solve pacing, theorem preferences, and hint hesitation at its assigned
                rating band—preventing ELO farming below your live rating while pushing ceiling growth above it.
              </p>
              <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300/95 leading-relaxed">
                By strict anti-inflation rules, selecting any bot strictly below your current arena rating automatically
                enforces mandatory Unrated Sparring, whereas targets at or above your live ELO default to 100% Rated play.
                Monthly quotas scale cleanly across Free (5/mo), Plus (20/mo), Pro (50/mo), and Singularity (150/mo) tiers
                without ever compromising rating fairness.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SHADOW_BOT_PERSONAS.map((bot) => (
              <SpotlightCard key={bot.name} className="rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono-tabular">
                  <span style={{color: bot.accentColor}}>Bot #{String(bot.tierNum).padStart(2, '0')}</span>
                  <span className="text-slate-400">
                    {bot.minElo >= 3000 ? '3000+' : `${bot.minElo}–${bot.maxElo}`}
                  </span>
                </div>
                <div className="font-display text-base font-bold text-white">
                  {bot.exampleElo} · {bot.name} BOT
                </div>
                <p className="ae-prose text-justify text-xs text-slate-300 leading-relaxed">{bot.style}</p>
                <div className="text-[11px] font-mono-tabular text-slate-500 pt-1">{bot.telemetryProfile}</div>
              </SpotlightCard>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Section 5: 70/30 Olympiad-Weighted 12-Tier Rank Formula */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-slate-800/60">
        <ScrollReveal>
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs text-cyan-300 font-medium">05 · 70/30 Olympiad-Weighted 12-Tier Rank Formula</p>
              <h2 className="section-title-fluid font-display font-bold text-white">
                Prioritizing Olympiad Proof Rigor Over Pure Speed
              </h2>
              <p className="ae-prose text-justify text-sm sm:text-base text-slate-300 leading-relaxed">
                While <TechTooltip term="General ELO">General ELO</TechTooltip> (Arithmetic Velocity Track) and{' '}
                <TechTooltip term="Expert ELO">Expert ELO</TechTooltip> (Olympiad Proof Track) update independently on
                separate leaderboards on Subsite #7, your visible{' '}
                <span className="text-white font-semibold">12-Tier Rank Badge</span> in any arena is dynamically
                resolved via an Olympiad-prioritized 70/30 weighting:{' '}
                <code className="font-mono-tabular text-cyan-300">Weighted Arena ELO = (0.70 × Expert) + (0.30 × General)</code>.
              </p>
              <p className="ae-prose text-justify text-sm sm:text-base text-slate-300 leading-relaxed">
                General rounds test numerical velocity via single-problem sequences, a Touch Numpad, and a Second-Chance
                Overtime Loop, while Expert rounds evaluate formal LaTeX and GeoGebra proofs across Segments 1–4 under{' '}
                <TechTooltip term="ProofGrader AI">ProofGrader AI</TechTooltip>,{' '}
                <TechTooltip term="SymPy">SymPy</TechTooltip> checks, and 2000+ Sentinel Peer Review. Weighting{' '}
                <strong className="text-white">Expert ELO at 70%</strong> and{' '}
                <strong className="text-white">General ELO at 30%</strong> enforces deductive proof rigor—capping pure
                speed-grinders (<span className="font-mono-tabular text-slate-200">0 Expert ELO, 3000 General ELO</span>)
                at <span className="font-mono-tabular text-cyan-300">900 ELO (Tier 03 Scout)</span>.
              </p>
              <p className="ae-prose text-justify text-sm sm:text-base text-slate-300 leading-relaxed">
                Because a pure speed-grinder cannot reach Tier 05+, crossing weighted milestone thresholds protects
                permanent ecosystem authorities: 1500+ Weighted Arena ELO (plus 6 clean matches) unlocks Arithmo Forge
                problem authoring, 2000+ Sentinel tier unlocks Grandmaster Peer Review and Expert Q&amp;A privileges, and
                3000+ signifies Singularity mastery.
              </p>
            </div>
            <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-cyan-400/35 text-center space-y-2.5">
              <div className="text-xs text-slate-400">Canonical Weighted Rank Formula</div>
              <div className="font-mono-tabular text-base sm:text-lg font-bold text-cyan-300">
                Arena Rank ELO = (0.70 &times; Expert ELO) + (0.30 &times; General ELO)
              </div>
              <div className="text-xs text-slate-400">
                70% Expert Proof + 30% General Velocity · Zero Division by 2 (0–3200 scale)
              </div>
              <div className="rounded-xl overflow-hidden aspect-[16/10] max-h-[190px] w-full relative media-frame mt-3">
                <ResilientImage
                  src={MEDIA.arenasFormula}
                  alt="Mathematical formula balancing General speed and Expert proof ratings"
                  loading="lazy"
                  accentColor="#00F0FF"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 6: Interactive Dual-Slider 60-Tier ELO Simulator */}
      <section id="elo-simulator" className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-cyan-300 font-medium">06 · Interactive Dual-Slider Simulator</p>
                <h2 className="section-title-fluid font-display font-bold text-white">
                  60-Title Arena Rank Badge Explorer
                </h2>
              </div>
              <div className="font-mono-tabular text-xs text-slate-400">Range: 0–3200 General &amp; Expert ELO</div>
            </div>

            <div className="flex flex-wrap gap-2">
              {ARENA_KEYS.map((key) => {
                const info = ARENA_CATALOG[key];
                const isSelected = key === selectedArenaKey;
                return (
                  <button
                    key={key}
                    type="button"
                    data-arena-select={key}
                    data-arena-select-key={key}
                    onClick={() => setSelectedArenaKey(key)}
                    className={`px-4 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'border-cyan-400 bg-slate-800 ring-2 ring-cyan-400 text-white'
                        : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:text-white'
                    }`}
                  >
                    {info.key === 'comb' ? 'Combinatorics' : info.key === 'mixed' ? 'Mixed Olympiad' : info.name} (
                    {info.color})
                  </button>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-4 p-5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="sim-gen-elo" className="text-slate-200 font-medium">
                        General ELO <span className="text-xs font-mono-tabular text-cyan-300/90">(30% Weight · Velocity)</span>
                      </label>
                      <span id="sim-gen-val" className="font-mono-tabular font-bold text-cyan-300">{genElo}</span>
                    </div>
                    <input
                      id="sim-gen-elo"
                      type="range"
                      min={0}
                      max={3200}
                      step={10}
                      value={genElo}
                      onChange={(e) => setGenElo(Number(e.target.value))}
                      className="w-full cyber-range"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <label htmlFor="sim-exp-elo" className="text-slate-200 font-medium">
                        Expert ELO <span className="text-xs font-mono-tabular text-violet-300/90">(70% Weight · Proof)</span>
                      </label>
                      <span id="sim-exp-val" className="font-mono-tabular font-bold text-violet-300">{expElo}</span>
                    </div>
                    <input
                      id="sim-exp-elo"
                      type="range"
                      min={0}
                      max={3200}
                      step={10}
                      value={expElo}
                      onChange={(e) => setExpElo(Number(e.target.value))}
                      className="w-full cyber-range"
                    />
                  </div>
                </div>

                <div
                  id="sim-badge-box"
                  className="p-6 rounded-2xl bg-slate-950/90 border space-y-3 transition-all"
                  style={{
                    borderColor: arena.color,
                    boxShadow: `0 0 36px ${arena.color}22`,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span id="sim-arena-name">{arena.name}</span>
                    <span id="sim-arena-subsite" className="font-mono-tabular truncate">{arena.subsite}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <div className="text-xs text-slate-400 mb-1">Computed 12-Tier Rank Title</div>
                      <div
                        id="sim-rank-title"
                        className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
                        style={{color: arena.color}}
                      >
                        {matchedTier.title}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs text-slate-400">Weighted Arena ELO</div>
                      <div id="sim-avg-val" className="font-mono-tabular text-3xl font-bold text-white">{weightedElo}</div>
                    </div>
                  </div>
                  <div
                    id="sim-formula-breakdown"
                    className="rounded-lg border border-slate-800/90 bg-slate-900/60 px-3 py-2 font-mono-tabular text-[11px] text-slate-300 flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>70% Expert + 30% General</span>
                    <span className="text-cyan-300">
                      0.70 &times; {expElo} ({expertContribution}) + 0.30 &times; {genElo} ({generalContribution}) = {weightedElo}
                    </span>
                  </div>
                  <div id="sim-unlocks" className="pt-3 border-t border-slate-800/80 text-xs text-slate-300">{unlockNotice}</div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <div className="text-xs text-slate-400 mb-2">
                  Active Arena 12-Tier Progression Ladder (Live Highlighted)
                </div>
                <div id="sim-ladder-list" className="grid sm:grid-cols-2 gap-2">
                  {arena.titles.map((t) => {
                    const isCurrent = t.title === matchedTier.title;
                    return (
                      <div
                        key={t.title}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs transition-all ${
                          isCurrent
                            ? 'bg-slate-900 border-cyan-400 text-white shadow-[0_0_20px_rgba(0,240,255,0.18)]'
                            : 'bg-slate-950/60 border-slate-800/80 text-slate-400'
                        }`}
                      >
                        <span className="font-medium truncate" style={isCurrent ? {color: arena.color} : undefined}>
                          {t.title}
                        </span>
                        <span className="font-mono-tabular shrink-0 text-[11px]">
                          {t.max >= 9999 ? `${t.min}+` : `${t.min}–${t.max}`}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <Arena3DStage activeKey={selectedArenaKey} onSelect={setSelectedArenaKey} />
            <CyberMediaFrame
              src={MEDIA.arenasSimulator}
              alt="60-Title Olympiad progression badges and dual General + Expert ELO telemetry"
              kicker="Balanced Speed & Proof Progression"
              title="60 Distinct Titles Synchronized Across 5 Federated Domains"
              summary="Rotating the 3D prism switches domain color coding, live unlock thresholds, and the complete 12-tier badge progression ladder in real time."
              details={[
                'Each arena maintains its own locked dark-mode accent palette—Electric Cyan (#00F0FF) for Number Theory, Vibrant Violet (#8B5CF6) for Algebra, Laser Amber (#F59E0B) for Geometry, Mint Emerald (#10B981) for Combinatorics, and Nebula Rose (#F43F5E) for Mixed Olympiad.',
                'All 60 titles preserve clean domain isolation: reaching Arithmetic Singularity (3000+) in Number Theory awards full Foundry/Peer privileges inside Subsite #1 without artificially elevating starting ranks inside Geometry or Combinatorics.',
              ]}
              accentColor={arena.color}
              reverse
            />
          </div>

          <MacroRankMatrix className="mt-8" />
        </ScrollReveal>
      </section>

      {/* Section 7: Zero-Fragmentation Olympiad Tag Policy */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs text-amber-300 font-medium">07 · Zero-Fragmentation Olympiad Tag Policy</p>
              <h2 className="section-title-fluid font-display font-bold text-white">
                Tags Locked in Rated Rounds · Unlocked in Practice
              </h2>
              <p className="ae-prose text-justify text-sm sm:text-base text-slate-300 leading-relaxed">
                In authentic Olympiads like the IMO or Putnam, problems never arrive pre-labeled with the theorem
                required to solve them. Sub-topics such as{' '}
                <span className="font-mono-tabular text-cyan-300">#Modular-Arithmetic</span>,{' '}
                <span className="font-mono-tabular text-violet-300">#Vieta-Jumping</span>,{' '}
                <span className="font-mono-tabular text-amber-300">#Inversion</span>, and{' '}
                <span className="font-mono-tabular text-emerald-300">#Pigeonhole</span> are{' '}
                <span className="text-white font-semibold">strictly hidden during live rated contests</span> and unlocked
                exclusively during unrated practice and{' '}
                <code className="font-mono-tabular text-cyan-300">Arithmo Database</code> review.
              </p>
              <p className="ae-prose text-justify text-sm sm:text-base text-slate-300 leading-relaxed">
                Exposing lemma names prematurely collapses genuine problem-solving intuition into mechanical formula
                recall. By withholding sub-topic metadata at both the UI layer and Cloudflare Worker edge payload via{' '}
                <TechTooltip term="TagArchitect">TagArchitect</TechTooltip>, every solver learns to diagnose structural
                invariants blindly under realistic championship timing.
              </p>
              <p className="ae-prose text-justify text-sm sm:text-base text-slate-300 leading-relaxed">
                Once concluded rounds graduate into the public archive (except suspended{' '}
                <span className="font-mono-tabular">&lt;3</span> quorum sets), full theorem indexing automatically opens
                for Subsite #13 filtering and V10.3 Smart Mistake Deck diagnostics via{' '}
                <code className="font-mono-tabular text-emerald-300">WeaknessTargetedGen AI</code>.
              </p>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <SpotlightCard className="rounded-xl p-5 border-rose-500/35 space-y-2">
                  <div className="text-xs font-mono-tabular text-rose-400">Live Rated Mode</div>
                  <div className="font-semibold text-white text-sm">Topic Hints Stripped</div>
                  <p className="ae-prose text-justify text-xs text-slate-400 leading-relaxed">
                    Only Arena domain and Segment difficulty appear; TagArchitect suppresses sub-topic strings client
                    &amp; edge side.
                  </p>
                </SpotlightCard>
                <SpotlightCard className="rounded-xl p-5 border-emerald-500/35 space-y-2">
                  <div className="text-xs font-mono-tabular text-emerald-400">Unrated Practice &amp; Database</div>
                  <div className="font-semibold text-white text-sm">Granular Theorem Search</div>
                  <p className="ae-prose text-justify text-xs text-slate-400 leading-relaxed">
                    Full tag filtering unlocks post-contest so WeaknessTargetedGen AI can target specific lemma gaps.
                  </p>
                </SpotlightCard>
              </div>
              <div className="rounded-2xl border border-amber-400/25 overflow-hidden aspect-[16/10] max-h-[215px] w-full relative media-frame">
                <ResilientImage
                  src={MEDIA.arenasZeroFrag}
                  alt="Zero-fragmentation Olympiad problem statements without pre-labeled topic hints"
                  loading="lazy"
                  accentColor="#F59E0B"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/35 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-xs font-mono-tabular text-amber-300">
                  Tags Hidden in Rated Mode &rarr; Unlocked in Arithmo Database
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 8: Complete 60-Title Rank Matrix Breakdown */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <SectionHeader
            kicker="08 · Complete 60-Title Rank Matrix"
            title="All 5 Specialized Mathematical Arenas & Overall All-Rounder"
          />

          <div className="ae-bento-grid ae-bento-grid-3 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {ARENA_KEYS.slice(0, 4).map((key, idx) => {
              const info = ARENA_CATALOG[key];
              return (
                <SpotlightCard key={key} className="rounded-2xl p-6 space-y-3">
                  <h3 className="font-display text-lg font-bold" style={{color: info.color}}>
                    {idx + 1}. {info.name} ({info.color})
                  </h3>
                  <div className="text-xs font-mono-tabular text-slate-300 space-y-1.5">
                    {info.titles.map((t, tIdx) => {
                      const isPeak = tIdx === info.titles.length - 1;
                      return (
                        <div
                          key={t.title}
                          className={`flex justify-between ${isPeak ? 'font-semibold' : ''}`}
                          style={isPeak ? {color: info.color} : undefined}
                        >
                          <span>{t.title}</span>
                          <span className={isPeak ? '' : 'text-slate-400'}>
                            {t.max >= 9999 ? `${t.min}+` : `${t.min}–${t.max}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </SpotlightCard>
              );
            })}

            <SpotlightCard className="rounded-2xl p-6 space-y-3 md:col-span-2 xl:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#F43F5E]">
                  5. Mixed Mathematical Olympiad (#F43F5E)
                </h3>
                <span className="text-xs text-slate-400">Primary Anchor for Overall All-Rounder Rating</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs font-mono-tabular text-slate-300">
                {ARENA_CATALOG.mixed.titles.map((t, tIdx) => {
                  const isPeak = tIdx === ARENA_CATALOG.mixed.titles.length - 1;
                  return (
                    <div
                      key={t.title}
                      className={`flex justify-between ${isPeak ? 'text-[#F43F5E] font-semibold' : ''}`}
                    >
                      <span>{t.title}</span>
                      <span className={isPeak ? '' : 'text-slate-400'}>
                        {t.max >= 9999 ? `${t.min}+` : `${t.min}–${t.max}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </div>
          <div className="mt-6">
            <CyberMediaFrame
              src={MEDIA.arenasMatrix}
              alt="Complete 60-Title rank matrix across Number Theory, Algebra, Geometry, Combinatorics, and Mixed Olympiad"
              kicker="Strict No-Mixed ELO Policy"
              title="Complete Isolation Prevents Rating Inflation Across Branches"
              summary="Mastery in Geometry never inflates Number Theory matchmaking, while Overall All-Rounder rewards balanced excellence culminating in the Top 128 World Cup."
              details={[
                'Across the 5 Core Arenas, each subsite tracks isolated General ELO and Expert ELO alongside a Weighted Arena ELO = (0.70 × Expert) + (0.30 × General)—capping 0-Expert speed-grinders at 900 ELO (Scout) and combining with Overall All-Rounder, Championship ELO, Contribution ELO, HQ ELO, and the 20th track (Dual-Layer Academy ELO) to form our complete 20-ELO System.',
                'Subsite #7 Standings publishes all 20 ELO tracks side by side with 3-Division Academy tables (Rising Guild ≤5499, Premier League ≤8999, Sovereign Citadel Unlimited) so schools and scouts evaluate complete mastery.',
              ]}
              accentColor="#F43F5E"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* Section 9: Multi-Player Fair-Play Rules & Arenas FAQ */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal>
          <SectionHeader
            kicker="09 · Anti-Farming Safeguards & Matchmaking FAQ"
            title="Pairwise Farming Caps, System Expectation Override & FAQ"
          />
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <SpotlightCard className="rounded-2xl p-6 space-y-2.5">
                  <div className="font-mono-tabular text-xs text-amber-300">Anti-Collusion Limit · QPRT-4</div>
                  <h3 className="font-display text-lg font-bold text-white">24h 2-Match Pairwise Cap</h3>
                  <p className="ae-prose text-justify text-sm text-slate-300 leading-relaxed">
                    Any two <code className="font-mono-tabular text-amber-300">@handles</code> can play at most 2 rated
                    arena duel matches in a rolling 24-hour window, neutralizing <TechTooltip term="ELO">ELO</TechTooltip>{' '}
                    win-trading rings under <TechTooltip term="QPRT-4">QPRT-4</TechTooltip> and{' '}
                    <TechTooltip term="MBTS">MBTS</TechTooltip> behavioral monitoring.
                  </p>
                </SpotlightCard>
                <SpotlightCard className="rounded-2xl p-6 space-y-2.5">
                  <div className="font-mono-tabular text-xs text-emerald-300">System Expectation Override</div>
                  <h3 className="font-display text-lg font-bold text-white">+ΔR Underdog Protection</h3>
                  <p className="ae-prose text-justify text-sm text-slate-300 leading-relaxed">
                    When a lower-rated solver faces a 2000+ Sentinel and outperforms expected score margin,{' '}
                    <TechTooltip term="System Expectation Override">System Expectation Override</TechTooltip> protects
                    against harsh rating drops.
                  </p>
                </SpotlightCard>
              </div>
              <SpotlightCard className="rounded-2xl overflow-hidden border-rose-400/30 grid sm:grid-cols-12 items-stretch">
                <div className="sm:col-span-4 min-h-[190px] relative media-frame">
                  <ResilientImage
                    src={MEDIA.arenasAllRounder}
                    alt="Overall All-Rounder composite ranking and World Cup qualification track"
                    loading="lazy"
                    accentColor="#F43F5E"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent" />
                </div>
                <div className="sm:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-2.5">
                  <div className="text-xs font-mono-tabular text-rose-300">
                    20-ELO Integration &bull; Overall All-Rounder &amp; World Cup
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    +35% Championship &bull; +50% Member Academy Bonus
                  </h3>
                  <p className="ae-prose text-justify text-sm text-slate-300 leading-relaxed">
                    Published publicly on Subsite #7 Standings, <TechTooltip term="Overall All-Rounder">Overall All-Rounder ELO</TechTooltip>{' '}
                    starts at <strong>Seed 300.0</strong> (five 70/30 Core Arena seeds: 5 &times; 60 from 200
                    General / 0 Expert), launching Day-1 via Flagship Mixed Olympiad (#05 · TRK-05/10/15/16) while
                    progressively unlocking Subject Arenas #01–#04 retain Seed 60 continuity so unlocks cause zero rating
                    jump—folding in a <strong>+35% bonus from Championship ELO</strong> (Sunday Mega) and a{' '}
                    <strong>+50% contribution from Member Academy ELO</strong> (plus 10% into Contribution ELO).
                  </p>
                  <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300/95 leading-relaxed">
                    Top 128 contenders advance into the Annual World Cup (128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8
                    &rarr; Final 4) with Top 128 profile medals and Top 8 printable digital certificates—while HQ ELO
                    remains strictly separated from competitive seeding.
                  </p>
                </div>
              </SpotlightCard>
            </div>
            <div className="lg:col-span-5">
              <FaqAccordion items={ARENA_FAQS} />
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
};
