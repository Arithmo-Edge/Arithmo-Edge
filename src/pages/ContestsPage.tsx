import React, {useState} from 'react';
import {CalendarClock, Clock3, Layers, Lock, ShieldAlert, Zap} from 'lucide-react';
import {MEDIA} from '../assets/media';
import {DynamicCreditsPreview, FaqAccordion, SectionHeader} from '../components/CommercialPrimitives';
import {ChampionshipTiersBlock} from '../components/MacroRankMatrix';
import {
  CountUpStat,
  CyberMediaFrame,
  HeroReveal,
  ResilientImage,
  ScrollReveal,
  SpotlightCard,
} from '../components/MotionPrimitives';
import {WebGLHeroCanvas} from '../components/WebGLHeroCanvas';

type ContestTab = 'general' | 'expert' | 'contract';
type FlawOption = 'valid-gap' | 'problem-flaw' | 'invalid-hack';
type BdmoCat = 'Primary' | 'Junior' | 'Secondary' | 'Higher Secondary';

interface SegmentSpec {
  segmentNum: string;
  name: string;
  count: string;
  duration: string;
  eloCap: string;
  accentHex: string;
  scopeNote: string;
}

const GENERAL_MODE_MECHANICS = [
  {
    label: 'Overtime Loop',
    title: '1 Wrong / 2 Skip Overtime',
    detail:
      '+10 numeric / +5 MCQ scoring; wrong on 1st chance = Time Penalty + 1 Overtime Attempt (2 total); Skip = Time Penalty + 2 Overtime Attempts (3 total) while clock holds. Early completion ends immediately.',
  },
  {
    label: 'Chess Increment',
    title: '+30s Server Increment',
    detail:
      'Chess-style +30s added on every submission so server latency never penalizes solvers, paired with Touch Numpad & Live Public Standings.',
  },
  {
    label: 'Tab Lockdown',
    title: '3-Strike Tab Security',
    detail:
      'Strike 1 = Warning, Strike 2 = -2 pts penalty, Strike 3 = automatic forced submission & immediate contest termination.',
  },
  {
    label: 'Settlement Window',
    title: 'T+3h Appeals & Rollout',
    detail:
      '3-hour Answer-Key Appeal window (T+0 to T+3h crediting all valid solvers) with gradual General ELO update between T+30m and T+3h.',
  },
] as const;

const GENERAL_SEGMENTS: SegmentSpec[] = [
  {
    segmentNum: 'Segment 1',
    name: 'Initiate',
    count: '25 Questions',
    duration: '30 Minutes',
    eloCap: 'Max Cap: 1199 ELO',
    accentHex: '#00F0FF',
    scopeNote: 'Rapid foundational arithmetic, modular residues & single-step Olympiad fluency (+10 num / +5 MCQ).',
  },
  {
    segmentNum: 'Segment 2',
    name: 'Contender',
    count: '20 Questions',
    duration: '35 Minutes',
    eloCap: 'Max Cap: 1799 ELO',
    accentHex: '#22D3EE',
    scopeNote: 'Intermediate Diophantine counting, algebraic identities & angle chasing (+30s increment).',
  },
  {
    segmentNum: 'Segment 3',
    name: 'Advanced',
    count: '18 Questions',
    duration: '45 Minutes',
    eloCap: 'Max Cap: 2399 ELO',
    accentHex: '#38BDF8',
    scopeNote: 'Multi-invariant computation, root-of-unity filters & extremal bounds with Overtime Attempts.',
  },
  {
    segmentNum: 'Segment 4',
    name: 'Finalist',
    count: '15 Questions',
    duration: '60 Minutes',
    eloCap: 'Unlimited ELO',
    accentHex: '#10B981',
    scopeNote: 'Uncapped global speed gauntlet targeting Sentinel & Singularity computational parity.',
  },
];

const EXPERT_MODE_MECHANICS = [
  {
    label: 'Admission Gate',
    title: '5-Min Pre-Contest Contract',
    detail:
      'Registration closes 5 mins before start; latecomers must read the Contract Page for at least 1 full minute inside their active clock.',
  },
  {
    label: 'Dynamic Attempts',
    title: '2–5 Subs + Attempt Decay',
    detail:
      'Setter configures 2 to 5 max subs/problem + Codeforces resubmission; dynamic 10–50 pts decay (1st: 100%, 2nd: 50%, 3rd–5th: 1/3).',
  },
  {
    label: 'Clock & Upload',
    title: '+1m Increment & Photo Pause',
    detail:
      'Chess-style +1 minute increment per submission, automatic clock pause during photo upload & Adaptive Rolling Last-6 ink @handle watermark check.',
  },
  {
    label: 'Security & Ties',
    title: '5-Strike Lock & 5-Level Tie',
    detail:
      'Free A–Z 3-column workbench with GeoGebra + LaTeX, 5-Strike tab security & deterministic 5-Level Tie-Breaker.',
  },
  {
    label: 'Hack + Grading',
    title: '6h Flaw + 6h Grade = T+12h',
    detail:
      'Room-based Find the Flaw (6h, instant Gemini + 42-Node AI) + 6h grading = T+12h settlement, followed by 12h Prime Sovereign Supreme Appeals.',
  },
] as const;

const EXPERT_SEGMENTS: SegmentSpec[] = [
  {
    segmentNum: 'Segment 1',
    name: 'Apprentice',
    count: '15 Problems',
    duration: '75 Minutes',
    eloCap: 'Max Cap: 1199 ELO',
    accentHex: '#8B5CF6',
    scopeNote: 'Introductory deductive proofs (10–50 pts, 2–5 subs) in parity, congruences & triangle geometry.',
  },
  {
    segmentNum: 'Segment 2',
    name: 'Intermediate',
    count: '12 Problems',
    duration: '90 Minutes',
    eloCap: 'Max Cap: 1799 ELO',
    accentHex: '#A78BFA',
    scopeNote: 'Functional equations, Cauchy-Schwarz bounds, cyclic quads (+1m increment & Photo Upload Pause).',
  },
  {
    segmentNum: 'Segment 3',
    name: 'Vanguard',
    count: '10 Problems',
    duration: '120 Minutes',
    eloCap: 'Max Cap: 2399 ELO',
    accentHex: '#F59E0B',
    scopeNote: 'National Olympiad LTE valuations, circle inversions, Turán graphs & Rolling Last-6 watermark check.',
  },
  {
    segmentNum: 'Segment 4',
    name: 'Apex',
    count: '8 Problems',
    duration: '150 Minutes',
    eloCap: 'Unlimited ELO',
    accentHex: '#F43F5E',
    scopeNote: 'Uncapped IMO Shortlist & Putnam frontier proof rounds settled at T+12h with 12h Supreme Appeals.',
  },
];

const BDMO_CATS: Record<
  BdmoCat,
  {
    gradeSpan: string;
    focus: string;
    ratedMode: string;
    duration: string;
  }
> = {
  Primary: {
    gradeSpan: 'Grades 3–5 · Dec 21–22, 2026 · Pure Integer Track',
    focus: 'Parity, modular clock puzzles, combinatorial counting & clean pure-integer computations.',
    ratedMode: 'Top 10 Profile Medals + Printable Digital Certificates',
    duration: '60 Minutes · Pure Integer Mode',
  },
  Junior: {
    gradeSpan: 'Grades 6–8 · Dec 21–22, 2026 · Dual-Mode Track',
    focus: 'Angle chasing, Diophantine factorizations, functional substitutions & Pigeonhole bounds.',
    ratedMode: 'Top 10 Profile Medals + Printable Digital Certificates',
    duration: '75 Minutes · Dual-Mode (10/5 pts)',
  },
  Secondary: {
    gradeSpan: 'Grades 9–10 · Dec 21–22, 2026 · Hybrid Checkpoints + Proof',
    focus: 'LTE, cyclic radical axes, Cauchy-Schwarz inequalities & extremal invariant constructions.',
    ratedMode: 'Top 10 Profile Medals + Printable Digital Certificates',
    duration: '100 Minutes · Checkpoints (5/3 pts) + Proof + 2m Upload Grace',
  },
  'Higher Secondary': {
    gradeSpan: 'Grades 11–12 · Dec 21–22, 2026 · Hybrid Checkpoints + Proof',
    focus: 'Projective harmonic bundles, Vieta jumping, roots of unity & graph Turán bounds.',
    ratedMode: 'Top 10 Profile Medals + Printable Digital Certificates',
    duration: '120 Minutes · Checkpoints (5/3 pts) + Proof + 2m Upload Grace',
  },
};

const CONTEST_FAQS = [
  {
    q: 'What happens if fewer than 3 competitors register for a scheduled or warm-up round?',
    a: 'Under the Minimum 3-Competitor Quorum rule, any contest with fewer than 3 active contenders is cleanly Suspended before lock. Registered users suffer zero ELO or streak loss, and the sealed problem set is NEVER pushed to Arithmo Database or Virtual Gym—preserving 100% novelty for future rounds.',
  },
  {
    q: 'Why is Saturday an Official Rest Day & Special Window, and how does Sunday Mega work?',
    a: 'Mon–Thu run frequent Codeforces-Div rounds (#01–#04), Friday hosts the guaranteed flagship Mixed Olympiad (#05), Saturday is reserved strictly for National Championships (Dec 21–22 BdMO Warm-Up), Inter-Academy Clashes, or corporate specials, and Sunday Mega is periodic with setter-controlled rules (opening with Sunday Mega #01: The Infinite Gauntlet) feeding Championship ELO (+35% bonus to Overall All-Rounder ELO).',
  },
  {
    q: 'How do Prime Sovereign Supreme Appeals & HQ Officer Accountability work after T+12h?',
    a: 'Expert Find the Flaw runs for 6h (Gemini + 42-Node AI instant verdicts) plus 6h server grading (= T+12h), followed by dual-track 12h appeals (Hack + 2-button Server/Rubric). Tiers 1–3 require 2 HQ officers and Tiers 4–5 require 1; Tier 5 (Prime Sovereign) rulings are final, whereas Tiers 1–4 can be appealed to Prime Sovereigns and negligent HQ officers lose HQ ELO, drop Tier, or face permanent expulsion.',
  },
];

export const ContestsPage: React.FC = () => {
  const [contestTab, setContestTab] = useState<ContestTab>('general');
  const [bdmoCategory, setBdmoCategory] = useState<BdmoCat>('Secondary');
  const [quorumCount, setQuorumCount] = useState<number>(2);
  const [numpadVal, setNumpadVal] = useState<string>('0');
  const [numpadStatus, setNumpadStatus] = useState<{text: string; cls: string}>({
    text: 'Ready for integer input',
    cls: 'text-xs text-slate-400 text-center',
  });
  const [selectedFlaw, setSelectedFlaw] = useState<FlawOption | null>(null);

  const handleNumpadKey = (key: string) => {
    if (key === 'CLR') {
      setNumpadVal('0');
      setNumpadStatus({text: 'Input cleared', cls: 'text-xs text-slate-400 text-center'});
    } else if (key === 'DEL') {
      setNumpadVal((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
    } else if (key === 'SUBMIT') {
      if (numpadVal === '2026') {
        setNumpadStatus({
          text: 'Verified AC · Instant deterministic answer match!',
          cls: 'text-xs text-emerald-400 font-semibold text-center',
        });
      } else {
        setNumpadStatus({
          text: 'Incorrect on 1st chance · Time Penalty + 1 Overtime Attempt (2 total), +30s increment active',
          cls: 'text-xs text-amber-300 text-center',
        });
      }
    } else {
      setNumpadVal((prev) => (prev === '0' ? key : prev.length < 10 ? prev + key : prev));
    }
  };

  const flawFeedback =
    selectedFlaw === 'valid-gap'
      ? {
          cls: 'p-4 rounded-xl bg-emerald-500/10 border border-emerald-400/40 text-sm text-emerald-200',
          content: (
            <>
              <strong>Opponent Proof Flaw Verified (+5 to +20 pts):</strong> Division by (<em>a &minus; b</em>) fails
              when <em>p</em> | (<em>a &minus; b</em>). Victim receives 0 pts for the problem (no extra penalty) and
              the challenger earns +5 to +20 pts via instant Gemini + 42-Node AI verdict.
            </>
          ),
        }
      : selectedFlaw === 'problem-flaw'
        ? {
            cls: 'p-4 rounded-xl bg-cyan-400/10 border border-cyan-400/40 text-sm text-cyan-200',
            content: (
              <>
                <strong>2-Button Server / Rubric Appeal + SymPy Global Rejudge:</strong> Counterexample <em>p</em> = 2,{' '}
                <em>a</em> = 3, <em>b</em> = 1 triggers automated <strong>SymPy</strong> Global Rejudge and
                can escalate through the 12h Dual-Track Supreme Appeal docket certified by Tier 4/5 HQ officers.
              </>
            ),
          }
        : selectedFlaw === 'invalid-hack'
          ? {
              cls: 'p-4 rounded-xl bg-rose-500/10 border border-rose-400/40 text-sm text-rose-200',
              content: (
                <>
                  <strong>Failed Hack Transfer (-5 pts Hacker &rarr; +5 pts Victim):</strong> Prime factorization{' '}
                  <em>p</em> | (<em>a</em> &minus; <em>b</em>)(<em>a</em> + <em>b</em>) holds by Euclid&apos;s Lemma.{' '}
                  <strong>-5 pts</strong> deducts from the challenger and transfers as <strong>+5 pts</strong> directly
                  to the defended victim.
                </>
              ),
            }
          : null;

  return (
    <>
      {/* Section 1: Hero + Weekly Schedule */}
      <section className="relative overflow-hidden border-b border-slate-800/70">
        <WebGLHeroCanvas accentHex="#F59E0B" secondaryHex="#00F0FF" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#050811]/35 to-[#050811]"
        />
        <div className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-8">
            <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
              <HeroReveal delay={0.02}>
                <div className="text-xs text-amber-300 font-medium">
                  01 · Subsite #6 · arithmo-edge.github.io/contests/ · Live &amp; Upcoming Contests Only
                </div>
              </HeroReveal>
              <HeroReveal delay={0.08}>
                <h1 className="hero-title-fluid font-display font-bold text-white">
                  Contest Engine, 4-Segment Modes &amp; Find the Flaw
                </h1>
              </HeroReveal>
              <HeroReveal delay={0.14}>
                <p className="ae-prose text-justify text-base sm:text-lg text-slate-300 leading-relaxed prose-measure">
                  Strictly focused on <span className="text-white font-semibold">Live &amp; Upcoming Contests</span>{' '}
                  (while 2–10p Arena Duels and Bot zones live inside Subsites #1–#5), the Contest Engine operates a{' '}
                  <span className="text-white font-semibold">Flexible Weekly Calendar</span> with Codeforces-Div
                  domain rounds (Mon–Thu), guaranteed Friday Flagship Mixed Olympiad (#05), Saturday Rest Day &amp;
                  Special Window, and periodic <span className="text-amber-300 font-semibold">Sunday Mega Contests</span>.
                </p>
              </HeroReveal>
            </div>
            <div className="lg:col-span-5">
              <HeroReveal delay={0.16} className="h-full">
                <div className="h-full min-h-[260px] rounded-2xl border border-slate-800 overflow-hidden relative media-frame group">
                  <ResilientImage
                    src={MEDIA.contestsHero}
                    alt="Global competitive mathematics Contest Engine stage"
                    loading="eager"
                    accentColor="#F59E0B"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/45 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="text-xs text-amber-300 font-mono-tabular">
                      Periodic Sunday Mega · Dynamic Setter Control
                    </div>
                    <p className="ae-prose text-justify text-sm text-slate-200 mt-1">
                      Starts with <em>Sunday Mega #01: The Infinite Gauntlet</em> (60m AI sequential speed-run, 3
                      attempts, Point-of-No-Return Skip). Total + 1 4-Stage Audit &bull; Championship ELO (+35% bonus).
                    </p>
                  </div>
                </div>
              </HeroReveal>
            </div>
          </div>

          <HeroReveal delay={0.24}>
            <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-800/90 rounded-2xl bg-[#070b16]/80 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80 overflow-hidden">
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-white">
                  <CountUpStat value={5} suffix=" Active Days + Rest" delayMs={0} />
                </div>
                <div className="text-xs text-slate-400">Mon–Thu Div · Fri Flagship · Sat Rest &amp; Special</div>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-cyan-300">
                  <CountUpStat value={4} suffix=" Segments / Mode" delayMs={220} />
                </div>
                <div className="text-xs text-slate-400">Initiate–Finalist (Gen) · Apprentice–Apex (Exp)</div>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-amber-300">
                  <CountUpStat value={3} suffix="-User Quorum" delayMs={440} />
                </div>
                <div className="text-xs text-slate-400">Unplayed Vaults Stay Sealed &lt;3 Entrants</div>
              </div>
              <div className="p-4 sm:p-5 space-y-1">
                <div className="font-mono-tabular text-lg sm:text-xl font-bold text-emerald-300">
                  <CountUpStat value={128} prefix="Top " suffix=" World Cup" delayMs={660} />
                </div>
                <div className="text-xs text-slate-400">128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; Final 4</div>
              </div>
            </div>
          </HeroReveal>

          <ScrollReveal>
            <div className="ae-bento-grid grid md:grid-cols-2 gap-5">
              <SpotlightCard className="rounded-xl p-5 space-y-1.5">
                <div className="font-mono-tabular text-xs text-[#00F0FF]">Mon – Thu · Frequent Codeforces-Div Cadence</div>
                <h2 className="font-display text-base font-bold text-white">
                  Arenas #01–#04 Domain-Isolated Rounds
                </h2>
                <p className="ae-prose text-justify text-xs text-slate-300">
                  Frequent (non-daily) Div rounds across Number Theory (#01), Algebra (#02), Geometry (#03), and
                  Combinatorics (#04) in both General &amp; Expert tracks.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-xl p-5 space-y-1.5">
                <div className="font-mono-tabular text-xs text-[#F43F5E]">Friday · Guaranteed Weekly Flagship</div>
                <h2 className="font-display text-base font-bold text-white">Mixed Mathematical Olympiad (#05)</h2>
                <p className="ae-prose text-justify text-xs text-slate-300">
                  Weekly anchor round across all 4 General segments (T+3h settlement) and 4 Expert segments (T+12h
                  settlement) driving Overall All-Rounder standing.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-xl p-5 space-y-1.5">
                <div className="font-mono-tabular text-xs text-emerald-300">Saturday · Official Rest Day &amp; Special Window</div>
                <h2 className="font-display text-base font-bold text-white">
                  National Championships &amp; Academy Clashes
                </h2>
                <p className="ae-prose text-justify text-xs text-slate-300">
                  No regular daily rounds—reserved strictly for National &amp; Seasonal Championships (e.g., Dec 21–22
                  BdMO Warm-Up), Inter-Academy Clashes, or corporate specials.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-xl p-5 space-y-1.5">
                <div className="font-mono-tabular text-xs text-amber-300">Sunday · Periodic Flagship Custom</div>
                <h2 className="font-display text-base font-bold text-white">Periodic Sunday Mega Contest</h2>
                <p className="ae-prose text-justify text-xs text-slate-300">
                  Not every Sunday (like Codeforces Kotlin Heroes). Dynamic setter rules &amp; optional 3–6h room
                  hacking; feeds Championship ELO (+35% bonus to Overall All-Rounder ELO; Top 3 stacking profile medals
                  &times;N).
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-xl p-5 space-y-2 border-rose-500/40 bg-rose-500/5 md:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
                  <span className="text-rose-300">Sunday Mega #01 &amp; Total + 1 Backup Protocol</span>
                  <span className="text-amber-300">4-Stage Audit &bull; Stage 3 Tier 4/5 Ratification</span>
                </div>
                <h2 className="font-display text-base font-bold text-white">
                  Inaugural Edition: Sunday Mega #01 &mdash; The Infinite Gauntlet
                </h2>
                <p className="ae-prose text-justify text-xs text-slate-300 leading-relaxed">
                  60-minute zero-dashboard sequential speed-run powered by our 42-Engine AI (Checkpoints + MCQ, max 3
                  attempts/problem, permanent Point-of-No-Return Skip). Every Sunday Mega uses the{' '}
                  <strong className="text-white">Total + 1 Backup Problem Rule</strong>: setters author{' '}
                  <code className="font-mono-tabular text-cyan-300">Total + 1</code> problems &rarr; Stage 1 Gemini AI
                  audit (auto-fixes minor errors or drops invalid problems with minor Contribution/HQ ELO penalty; if none
                  dropped, backup joins the live round) &rarr; Stage 2 Human Audit &rarr; Stage 3 Tier 4/5 Ratification.
                </p>
              </SpotlightCard>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2 (Section A): General Mode — Velocity & Sequential Arena (4 Segments) */}
      <section
        id="general-mode-arena"
        className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60"
      >
        <ScrollReveal>
          <SectionHeader
            kicker="02 · Mode A · Velocity Competition (+10 Numeric / +5 MCQ)"
            title="General Mode — Velocity & Sequential Arena (4 Segments)"
            subtitle="Upper-capped across Initiate (≤1199), Contender (≤1799), Advanced (≤2399), and Finalist (Unlimited) with Overtime Attempts (1 wrong / 2 skip), +30s chess increment, 3-Strike Tab Security, and T+3h Answer-Key Appeals."
          />

          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-cyan-400/30 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 shrink-0">
                  <Zap className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-mono-tabular text-cyan-300">
                    Mon–Thu Div &amp; Friday Flagship · Isolated General ELO Track
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    Sequential Computational Mechanics &amp; 4 Rated Segments
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-cyan-200 border border-cyan-400/30 bg-cyan-400/10 rounded-lg px-3.5 py-2">
                <Clock3 className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>T+0–T+3h Appeals · ELO T+30m–T+3h</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GENERAL_MODE_MECHANICS.map((mech) => (
                <div
                  key={mech.title}
                  className="rounded-xl border border-slate-800 bg-slate-950/75 p-6 min-w-0 space-y-2 leading-relaxed"
                >
                  <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-cyan-300">
                    {mech.label}
                  </div>
                  <div className="font-display text-base font-bold text-white">{mech.title}</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{mech.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {GENERAL_SEGMENTS.map((seg) => (
                <SpotlightCard
                  key={seg.name}
                  className="rounded-2xl p-6 min-w-0 space-y-4 border-slate-800 bg-[#070c18]/90 flex flex-col justify-between leading-relaxed"
                >
                  <div className="space-y-2.5 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-xs font-mono-tabular font-semibold"
                        style={{color: seg.accentHex}}
                      >
                        {seg.segmentNum}
                      </span>
                      <span className="text-[11px] font-mono-tabular text-slate-300 border border-slate-800 bg-slate-950/90 rounded-md px-2.5 py-0.5 shrink-0">
                        {seg.eloCap}
                      </span>
                    </div>
                    <h4 className="font-display text-xl font-bold text-white">
                      {seg.segmentNum} &mdash; {seg.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{seg.scopeNote}</p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-800/80 space-y-2 text-xs font-mono-tabular">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-400">Volume</span>
                      <span className="text-white font-semibold">{seg.count}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-400">Clock</span>
                      <span className="text-cyan-300 font-semibold">{seg.duration}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-400">Eligibility</span>
                      <span className="text-emerald-300 font-semibold">{seg.eloCap}</span>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 3 (Section B): Expert Mode — 3-Column Olympiad Proof Arena (4 Segments) */}
      <section
        id="expert-mode-arena"
        className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60"
      >
        <ScrollReveal>
          <SectionHeader
            kicker="03 · Mode B · Deductive Proof Arena (10–50 pts Decay)"
            title="Expert Mode — 3-Column Olympiad Proof Arena (4 Segments)"
            subtitle="Designed for IMO-caliber deductive proofs inside a 3-column workbench. Features 5-Minute Pre-Contest Contract, 2 to 5 max submissions/problem + Codeforces resubmission, +1m increment, auto-clock pause on photo upload, Rolling Last-6 ink watermark check, 5-Strike tab lock, 5-Level Tie-Breaker, and T+12h settlement."
          />

          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-violet-400/30 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-400/10 text-violet-300 shrink-0">
                  <Layers className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs font-mono-tabular text-violet-300">
                    Mon–Thu Div &amp; Friday Flagship · Isolated Expert ELO Track
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    Toph-Style Proof Workbench &amp; 4 Canonical Proof Segments
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-violet-200 border border-violet-400/30 bg-violet-400/10 rounded-lg px-3.5 py-2">
                <Clock3 className="w-4 h-4 text-violet-300 shrink-0" />
                <span>6h Hack + 6h Grade = T+12h</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EXPERT_MODE_MECHANICS.map((mech, idx) => (
                <div
                  key={mech.title}
                  className={`rounded-xl border border-slate-800 bg-slate-950/75 p-6 min-w-0 space-y-2 leading-relaxed${
                    idx === EXPERT_MODE_MECHANICS.length - 1 ? ' md:col-span-2' : ''
                  }`}
                >
                  <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-violet-300">
                    {mech.label}
                  </div>
                  <div className="font-display text-base font-bold text-white">{mech.title}</div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{mech.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {EXPERT_SEGMENTS.map((seg) => (
                <SpotlightCard
                  key={seg.name}
                  className="rounded-2xl p-6 min-w-0 space-y-4 border-slate-800 bg-[#070c18]/90 flex flex-col justify-between leading-relaxed"
                >
                  <div className="space-y-2.5 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="text-xs font-mono-tabular font-semibold"
                        style={{color: seg.accentHex}}
                      >
                        {seg.segmentNum}
                      </span>
                      <span className="text-[11px] font-mono-tabular text-slate-300 border border-slate-800 bg-slate-950/90 rounded-md px-2.5 py-0.5 shrink-0">
                        {seg.eloCap}
                      </span>
                    </div>
                    <h4 className="font-display text-xl font-bold text-white">
                      {seg.segmentNum} &mdash; {seg.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{seg.scopeNote}</p>
                  </div>

                  <div className="pt-3.5 border-t border-slate-800/80 space-y-2 text-xs font-mono-tabular">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-400">Volume</span>
                      <span className="text-white font-semibold">{seg.count}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-400">Clock</span>
                      <span className="text-violet-300 font-semibold">{seg.duration}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-400">Eligibility</span>
                      <span className="text-amber-300 font-semibold">{seg.eloCap}</span>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 4: Minimum 3-Competitor Quorum (< 3 = Suspended Round) */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <SectionHeader
            kicker="04 · Integrity Threshold & Uncontaminated Question Sealing"
            title="Minimum 3-Competitor Quorum & Suspended Round Shield"
            subtitle="Test how Arithmo-Edge handles low-turnout special rounds without punishing registered solvers or leaking sealed Golden Vault problems."
          />

          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="quorum-slider" className="text-slate-300 font-medium">
                  Registered Competitors at T-0 Launch
                </label>
                <span data-quorum-count="" className="font-mono-tabular text-lg font-bold text-cyan-300">
                  {quorumCount} Users
                </span>
              </div>
              <input
                id="quorum-slider"
                type="range"
                min={0}
                max={20}
                value={quorumCount}
                onChange={(e) => setQuorumCount(Number(e.target.value))}
                className="w-full cyber-range"
              />
              <div className="flex justify-between text-[11px] font-mono-tabular text-slate-400">
                <span>0 (Empty)</span>
                <span>2 (Below Quorum)</span>
                <span>3+ (Active Launch)</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                data-quorum-suspended=""
                className={`rounded-xl border border-amber-400/40 bg-amber-400/10 p-5 space-y-2${
                  quorumCount < 3 ? '' : ' hidden'
                }`}
              >
                <div className="flex items-center gap-2 text-amber-300 font-semibold text-sm">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>ROUND SUSPENDED (&lt; 3 Competitors)</span>
                </div>
                <p className="ae-prose text-xs sm:text-sm text-slate-200 leading-relaxed">
                  <strong>Zero ELO or Streak Loss:</strong> Registered competitors keep 100% of their ELO and daily
                  streaks. Crucially, the unused problem set is{' '}
                  <span className="text-white font-semibold underline">
                    NEVER leaked to Arithmo Database or Virtual Gym
                  </span>{' '}
                  and stays cryptographically sealed for a future contest.
                </p>
              </div>
              <div
                data-quorum-active=""
                className={`rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-5 space-y-2${
                  quorumCount >= 3 ? '' : ' hidden'
                }`}
              >
                <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>
                    QUORUM MET (<span data-quorum-count-inline="">{quorumCount}</span> Competitors) — RATED LAUNCH
                    AUTHORIZED
                  </span>
                </div>
                <p className="ae-prose text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Minimum 3-competitor quorum satisfied. 5-Minute Pre-Contest Contract unlocks authorship credentials,
                  Full-Screen Lockdown engages, and post-round archives publish cleanly to Virtual Gym &amp; Arithmo Database.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 overflow-hidden grid lg:grid-cols-12 items-stretch glass-panel">
            <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto min-h-[190px] relative media-frame">
              <ResilientImage
                src={MEDIA.contestsQuorum}
                alt="Cryptographic 3-competitor quorum seal preserving uncontaminated Golden Vault problems"
                loading="lazy"
                accentColor="#00F0FF"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent" />
            </div>
            <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-2.5">
              <div className="text-xs font-mono-tabular text-cyan-300">Zero-Leak Contest Problem Preservation</div>
              <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                Any round falling under the 3-competitor quorum never reveals its Golden Vault items to Virtual Gym or
                Arithmo Database—protecting problemsetters&apos; originality and registered contestants&apos; ratings.
              </p>
              <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                Early registrants incur zero ELO deductions and retain intact daily practice streaks while cryptographic
                Cloudflare Worker tokens reseal the unplayed round back into Schema v1.2 Vaults for clean rescheduling.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 5: Interactive 3-Mode Dynamic Contest Dashboard Footer Credits */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <SectionHeader
            kicker="05 · Authorship Transparency & Flexible Credit Engine"
            title="Interactive 3-Mode Dynamic Contest Footer Credits"
            subtitle="Depending on whether a round is human-authored, drawn from Core HQ Golden Vaults, or generated autonomously by AI engines, the Contest Dashboard dynamically renders exact attribution."
          />
          <DynamicCreditsPreview />
          <CyberMediaFrame
            src={MEDIA.contestsCredits}
            alt="Dynamic 3-mode contest attribution footer credits for human, HQ, and AI rounds"
            kicker="Transparent Authorship Attribution"
            title="Live Footer Credits for Human, Core HQ & Autonomous Rounds"
            summary="Every contest footer renders verified Problemsetter, Auditor, and Tester @handles—preserving attribution clarity across human-authored specials and autonomous Codeforces-Div rounds."
            details={[
              'When registration closes 5 minutes prior to launch under the 5-Minute Pre-Contest Contract, authorship metadata unlocks dynamically across Mode 1 (Human Forge Originals), Mode 2 (Core HQ 5×4 Golden Vaults), and Mode 3 (Autonomous Anti-LLM Synthesis).',
              'Attribution badges tie directly into HQ Competitor Privilege checks so test-solvers and problem auditors never enter rated stands for rounds they inspected beforehand.',
            ]}
            accentColor="#00F0FF"
            className="mt-6"
          />
        </ScrollReveal>
      </section>

      {/* Section 6: Multi-Stage Registration & 5-Minute Pre-Contest Contract */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <SectionHeader
            kicker="06 · Deterministic Round Admission & 5-Minute Contract"
            title="Three-Stage Launch Lifecycle & Authorship Verification"
          />
          <div className="ae-bento-grid ae-bento-grid-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <SpotlightCard className="rounded-2xl p-6 space-y-2">
              <div className="font-mono-tabular text-xs text-cyan-300">Stage 1 · Pre-Registration &amp; Mode Select</div>
              <h3 className="font-display text-lg font-bold text-white">4-Segment Contract Binding</h3>
              <p className="ae-prose text-justify text-sm text-slate-300">
                Competitors register with a <code className="font-mono-tabular text-cyan-300">@handle</code> (Rated) or
                enter as Unrated Guests (0 ELO), selecting General (Initiate–Finalist) or Expert (Apprentice–Apex) tracks
                before registration seals 5 minutes prior to start.
              </p>
            </SpotlightCard>
            <SpotlightCard className="rounded-2xl p-6 space-y-2">
              <div className="font-mono-tabular text-xs text-amber-300">Stage 2 · 5-Min Pre-Contest Contract</div>
              <h3 className="font-display text-lg font-bold text-white">1-Min Active-Clock Latecomer Rule</h3>
              <p className="ae-prose text-justify text-sm text-slate-300">
                Opens 5 minutes before launch displaying rules + Problemsetters, Auditors, and Testers. Latecomers
                joining after T-0 must read the Contract Page for at least 1 full minute inside their active clock.
              </p>
            </SpotlightCard>
            <SpotlightCard className="rounded-2xl p-6 space-y-2">
              <div className="font-mono-tabular text-xs text-emerald-300">Stage 3 · T-0 Live Launch</div>
              <h3 className="font-display text-lg font-bold text-white">AI Hard-Lock &amp; 3/5-Strike Lockdown</h3>
              <p className="ae-prose text-justify text-sm text-slate-300">
                Subsite #8 hard-locks automatically; 3-Strike (General) or 5-Strike (Expert) Tab Lockdown + IndexedDB
                offline vault + Adaptive Rolling Last-6 ink <code className="font-mono-tabular">@handle</code> checks engage.
              </p>
            </SpotlightCard>
          </div>
          <CyberMediaFrame
            src={MEDIA.contestsLifecycle}
            alt="Three-stage registration, 5-Minute Pre-Contest Contract, and T-0 full-screen launch"
            kicker="Deterministic Admission Lifecycle"
            title="Pre-Registration → 5-Minute Contract → T-0 Lockdown"
            summary="Registration seals 5 minutes prior to launch, publishes authorship credits cleanly, enforces a mandatory 1-minute read inside active clock for latecomers, and protects offline drafting in IndexedDB."
            details={[
              'At T-0 launch, QPRT-4 edge middleware severs Subsite #8 (Personal AI) and Subsite #9 (Guild AI) while hydrating encrypted IndexedDB scratchpads and enabling automatic clock pause during photo uploads.',
              'Contenders entering Sunday Mega or Top 128 World Cup rounds also complete local browser WebRTC checks for Module 7 Adaptive Gaze Guard and 3-Axis Audio containment.',
            ]}
            accentColor="#8B5CF6"
            reverse
            className="mt-6"
          />
        </ScrollReveal>
      </section>

      {/* Section 7: General Mode Velocity Flow vs Expert 3-Column Dashboard Switcher */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-cyan-300 font-medium">07 · Interactive Dual-Mode Interface Switcher</p>
                <h2 className="section-title-fluid font-display font-bold text-white">
                  General Velocity Flow vs. Expert 3-Column Toph-Style Dashboard
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-slate-800">
                {(
                  [
                    {id: 'general', label: 'General Velocity Flow'},
                    {id: 'expert', label: 'Expert 3-Column Dashboard'},
                    {id: 'contract', label: '5-Min Pre-Contest Contract'},
                  ] as const
                ).map((tab) => {
                  const active = contestTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      data-contest-tab={tab.id}
                      onClick={() => setContestTab(tab.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs whitespace-nowrap shrink-0 transition-colors ${
                        active ? 'bg-cyan-400 text-slate-950 font-semibold' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              data-contest-panel="general"
              className={`grid lg:grid-cols-12 gap-8 items-start${contestTab === 'general' ? '' : ' hidden'}`}
            >
              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display text-xl font-bold text-white">
                  General Velocity (+10/+5) &bull; Overtime &bull; +30s Increment
                </h3>
                <p className="ae-prose text-sm text-slate-300 leading-relaxed">
                  Single-problem flow across <span className="text-white font-medium">Initiate (&le;1199), Contender (&le;1799), Advanced (&le;2399), and Finalist (Unlimited)</span>.{' '}
                  Wrong 1st chance unlocks <span className="text-white font-medium">1 Overtime Attempt</span> (2 total); Skip unlocks <span className="text-white font-medium">2 Overtime Attempts</span> (3 total), paired with <span className="text-white font-medium">+30s server increment</span>, 3-Strike Tab Security (-2 pts at Strike 2, forced submit at Strike 3), and a <span className="text-white font-medium">3h Answer-Key Appeal window (T+3h rollout)</span>.
                </p>
                <div className="p-4 rounded-xl bg-slate-950/75 border border-slate-800 text-xs text-slate-300 space-y-2">
                  <div className="text-cyan-300 font-semibold">
                    Sample Problem (Enter 2026 on the Touch Numpad):
                  </div>
                  <p className="ae-prose text-justify">
                    Find the smallest positive integer <span className="font-mono-tabular text-white">n &gt; 2025</span>{' '}
                    such that <span className="font-mono-tabular text-white">gcd(n, 2026) = 2026</span>.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 max-w-sm mx-auto space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Mobile Touch Numpad</span>
                    <span>Zen Focus Ready</span>
                  </div>
                  <div
                    id="general-numpad-display"
                    className="font-mono-tabular text-2xl font-bold text-right px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-cyan-300"
                  >
                    {numpadVal}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLR', '0', 'DEL'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        data-numpad-key={k}
                        onClick={() => handleNumpadKey(k)}
                        className={`btn-glass py-3 ${
                          k === 'CLR'
                            ? 'text-xs text-rose-300'
                            : k === 'DEL'
                              ? 'text-xs text-amber-300'
                              : 'font-mono-tabular text-base'
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    data-numpad-key="SUBMIT"
                    onClick={() => handleNumpadKey('SUBMIT')}
                    className="btn-cyber w-full py-2.5 text-sm"
                  >
                    Submit General Answer
                  </button>
                  <div id="general-numpad-status" className={numpadStatus.cls}>{numpadStatus.text}</div>
                </div>
              </div>
            </div>

            <div
              data-contest-panel="expert"
              className={`space-y-6${contestTab === 'expert' ? '' : ' hidden'}`}
            >
              <div className="grid lg:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="text-xs font-mono-tabular text-cyan-400">
                    Column 1 · Problem List &amp; Clarifications
                  </div>
                  <h4 className="font-display font-bold text-white">4-Segment Contract Navigation</h4>
                  <ul className="text-xs text-slate-300 space-y-2">
                    <li className="flex justify-between gap-2">
                      <span>Segment 1 · Apprentice</span>
                      <span className="font-mono-tabular text-emerald-400">15P · 75m · ≤1199</span>
                    </li>
                    <li className="flex justify-between gap-2">
                      <span>Segment 2 · Intermediate</span>
                      <span className="font-mono-tabular text-emerald-400">12P · 90m · ≤1799</span>
                    </li>
                    <li className="flex justify-between gap-2">
                      <span>Segment 3 · Vanguard</span>
                      <span className="font-mono-tabular text-amber-300">10P · 120m · ≤2399</span>
                    </li>
                    <li className="flex justify-between gap-2">
                      <span>Segment 4 · Apex</span>
                      <span className="font-mono-tabular text-rose-300">8P · 150m · Unlimited</span>
                    </li>
                  </ul>
                  <div className="pt-2 border-t border-slate-800/80 text-[11px] font-mono-tabular text-slate-400">
                    Free A–Z Navigation &bull; 2–5 Subs + Resubmission
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="text-xs font-mono-tabular text-violet-400">
                    Column 2 · Statement &amp; Photo Upload Pause
                  </div>
                  <h4 className="font-display font-bold text-white">Zero-Tag Statement + GeoGebra</h4>
                  <p className="ae-prose text-xs text-slate-300 leading-relaxed">
                    Topic tags stay hidden; photo uploads automatically pause the clock while Adaptive Rolling Last-6
                    ink <code className="font-mono-tabular">@handle</code> watermark checks run transparently.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="text-xs font-mono-tabular text-amber-400">
                    Column 3 · 10–50 pts Decay + +1m Increment
                  </div>
                  <h4 className="font-display font-bold text-white">Attempt Decay &amp; T+12h Settlement</h4>
                  <p className="ae-prose text-xs text-slate-300 leading-relaxed">
                    Attempt decay (100% / 50% / 1/3), +1 min submission increment, 5-Strike tab lock, and 5-Level
                    Tie-Breaker settle at T+12h (6h Find the Flaw + 6h grading).
                  </p>
                </div>
              </div>
            </div>

            <div data-contest-panel="contract" className={contestTab === 'contract' ? '' : 'hidden'}>
              <div className="p-6 rounded-xl bg-slate-950/85 border border-cyan-400/30 space-y-4 max-w-3xl">
                <div className="flex items-center justify-between text-xs text-cyan-300">
                  <span>5-Minute Pre-Contest Contract Page</span>
                  <span className="font-mono-tabular">Reg Closes 5m Prior &bull; 1m Read Gate</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Authorship Attribution &amp; Active-Clock Latecomer Rule
                </h3>
                <p className="ae-prose text-sm text-slate-300 leading-relaxed">
                  Registration closes 5 minutes prior to start and displays verified Problemsetters, Auditors, and
                  Testers alongside segment bounds and 3-Strike (General) / 5-Strike (Expert) Lockdown terms. Latecomers
                  must read this Contract Page for at least 1 full minute inside their active clock before entering.
                </p>
              </div>
            </div>
          </div>
          <CyberMediaFrame
            src={MEDIA.contestsDualMode}
            alt="General Velocity Flow and Expert 3-column Olympiad proof workspace"
            kicker="Dual-Mode Interface Telemetry"
            title="General +30s Overtime Flow & Expert 10–50 pts Proof Workbench"
            summary="General runners use Touch Numpads with 1/2 Overtime Attempts and T+3h Answer-Key Appeals, while Expert contenders use 2–5 subs/problem, Photo Upload Pause, and 5-Level Tie-Breakers."
            details={[
              'General Mode (+10 numeric / +5 MCQ) adds +30s per submission, enforces 3-Strike Tab Security (Warning -> -2 pts -> forced submit), and settles ELO across T+30m–T+3h.',
              'Expert Mode binds three synchronized columns with 2–5 configurable submissions + Codeforces resubmission, 100% / 50% / 1/3 attempt decay, +1m increment, and Adaptive Rolling Last-6 ink @handle watermark verification.',
            ]}
            accentColor="#10B981"
            className="mt-6"
          />
        </ScrollReveal>
      </section>

      {/* Section 8: Interactive Find the Flaw Proof-Audit Demo & Supreme Appeals */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <SpotlightCard className="rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs text-rose-300 font-medium mb-1">
                  08 · Room-Based Find the Flaw (6h + 6h = T+12h) &amp; 12h Supreme Appeals
                </p>
                <h2 className="section-title-fluid font-display font-bold text-white">
                  Interactive <span className="text-cyan-300">Find the Flaw</span> &amp; Prime Sovereign Appeal Demo
                </h2>
              </div>
              <span className="font-mono-tabular text-xs text-slate-400">
                Instant Gemini + 42-Node AI Verdicts &bull; Dual-Track 12h Appeals
              </span>
            </div>

            <div className="p-5 rounded-xl bg-slate-950/85 border border-slate-800 space-y-2">
              <div className="text-xs text-slate-400">
                Target Proof Snippet Under Audit (Expert Segment 3 &mdash; Vanguard · Number Theory)
              </div>
              <p className="font-mono-tabular text-sm text-slate-200 leading-relaxed">
                &ldquo;Let <em>p</em> be a prime dividing <em>a</em>² &minus; <em>b</em>². Assuming <em>a</em> &minus;{' '}
                <em>b</em> &ne; 0, we divide both sides by (<em>a</em> &minus; <em>b</em>) in &Zopf;
                <sub>
                  <em>p</em>
                </sub>{' '}
                to deduce <em>p</em> | (<em>a</em> + <em>b</em>), and claim <em>p</em> must be odd for all primes{' '}
                <em>p</em>.&rdquo;
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <button
                type="button"
                data-flaw-option="valid-gap"
                onClick={() => setSelectedFlaw('valid-gap')}
                className={`text-left p-4 rounded-xl border transition-all ${
                  selectedFlaw === 'valid-gap'
                    ? 'border-cyan-400 bg-cyan-400/10'
                    : 'border-slate-800 bg-slate-900/60 hover:border-cyan-400/50'
                }`}
              >
                <div className="text-xs font-mono-tabular text-emerald-400">Successful Hack (+5 to +20 pts)</div>
                <div className="font-semibold text-white text-sm mt-1">
                  Expose Division by Zero Case (a = b mod p)
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Victim gets 0 pts (no extra penalty); challenger earns +5 to +20 pts.
                </div>
              </button>
              <button
                type="button"
                data-flaw-option="problem-flaw"
                onClick={() => setSelectedFlaw('problem-flaw')}
                className={`text-left p-4 rounded-xl border transition-all ${
                  selectedFlaw === 'problem-flaw'
                    ? 'border-cyan-400 bg-cyan-400/10'
                    : 'border-slate-800 bg-slate-900/60 hover:border-cyan-400/50'
                }`}
              >
                <div className="text-xs font-mono-tabular text-cyan-400">2-Button Server / Rubric Appeal</div>
                <div className="font-semibold text-white text-sm mt-1">Trigger Rejudge / Dual-Track Appeal</div>
                <div className="text-xs text-slate-400 mt-1">
                  Certified by HQ (2 officers Tiers 1–3, 1 for Tiers 4–5); Tier 5 Sovereign ruling is final.
                </div>
              </button>
              <button
                type="button"
                data-flaw-option="invalid-hack"
                onClick={() => setSelectedFlaw('invalid-hack')}
                className={`text-left p-4 rounded-xl border transition-all ${
                  selectedFlaw === 'invalid-hack'
                    ? 'border-rose-400 bg-rose-500/10'
                    : 'border-slate-800 bg-slate-900/60 hover:border-rose-400/50'
                }`}
              >
                <div className="text-xs font-mono-tabular text-rose-400">Failed Hack (-5 pts &rarr; +5 pts Victim)</div>
                <div className="font-semibold text-white text-sm mt-1">Challenge Valid Prime Factorization</div>
                <div className="text-xs text-slate-400 mt-1">
                  Deducts -5 pts from hacker and awards +5 pts directly to victim.
                </div>
              </button>
            </div>

            <div
              id="flaw-audit-result"
              className={
                flawFeedback
                  ? flawFeedback.cls
                  : 'p-4 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-slate-300'
              }
            >
              {flawFeedback ? (
                flawFeedback.content
              ) : (
                <>
                  Select an audit action above to simulate the{' '}
                  <span className="text-white font-medium">Find the Flaw</span> resolution engine.
                </>
              )}
            </div>

            <div className="rounded-xl border border-slate-800 overflow-hidden grid md:grid-cols-12 items-stretch bg-slate-950/60">
              <div className="md:col-span-4 aspect-[16/10] md:aspect-auto min-h-[185px] relative media-frame">
                <ResilientImage
                  src={MEDIA.contestsFlaw}
                  alt="Post-contest Find the Flaw proof audit and Supreme Appeal window"
                  loading="lazy"
                  accentColor="#F43F5E"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent" />
              </div>
              <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-2.5">
                <div className="text-xs font-mono-tabular text-rose-300">
                  Room Hacking (T+0–T+6h) + Server Grading (T+6h–T+12h) + 12h Supreme Appeals
                </div>
                <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Room-based Find the Flaw runs for 6 hours (T+0 to T+6h) with instant Gemini + 42-Node AI verdicts
                  (+5 to +20 pts for valid hacks; -5 pts deducted from failed hacker and credited +5 pts to victim),
                  followed by 6 hours of server grading = T+12h total settlement (Sunday Mega offers a 3–6h toggle).
                </p>
                <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Following T+12h, Dual-Track 12h Prime Sovereign Supreme Appeals (Hack + 2-button Server/Rubric) are
                  certified by HQ (2 officers for Tiers 1–3, 1 for Tiers 4–5). Tier 5 (Prime Sovereign) rulings are
                  final, while Tiers 1–4 decisions can be appealed—and negligent officers lose HQ ELO, drop Tier, or face
                  permanent expulsion.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </section>

      {/* Section 9: Proof-Based Grading, 2000+ Peer Review & LaTeX + GeoGebra Studio */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60">
        <ScrollReveal>
          <SectionHeader
            kicker="09 · Proof-Based Grading + Photo Upload Pause & Native Authoring"
            title="Hybrid ProofGrader AI, Drag-and-Drop LaTeX & GeoGebra Studio"
          />
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <SpotlightCard className="lg:col-span-5 rounded-2xl overflow-hidden flex flex-col">
              <div className="h-52 media-frame">
                <ResilientImage
                  src={MEDIA.contestsToph}
                  alt="GeoGebra Geometry construction and LaTeX proof editor"
                  loading="lazy"
                  accentColor="#F59E0B"
                />
              </div>
              <div className="p-6 flex-1 space-y-2">
                <div className="text-xs font-mono-tabular text-amber-300">Expert Column 2 &amp; 3 Workbench</div>
                <h3 className="font-display text-lg font-bold text-white">Zero External Tools Required</h3>
                <p className="ae-prose text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Construct circumcircles, radical axes, and inversions directly in Expert Column 2&apos;s GeoGebra-style
                  canvas, upload watermarked scripts with automatic clock pause, and assemble proofs in Column 3.
                </p>
              </div>
            </SpotlightCard>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <SpotlightCard className="rounded-2xl p-6 space-y-2">
                <div className="text-xs font-mono-tabular text-cyan-300">2 to 5 Subs/Problem + Decay</div>
                <h3 className="font-display text-base font-bold text-white">Codeforces Resubmission &amp; Decay</h3>
                <p className="ae-prose text-xs text-slate-300 leading-relaxed">
                  Setters configure 2 to 5 max submissions per problem with Codeforces-style resubmission (1st: 100%, 2nd:
                  50%, 3rd–5th: 1/3 decay) and +1m increment per submit.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-2xl p-6 space-y-2">
                <div className="text-xs font-mono-tabular text-emerald-300">Rolling Last-6 Ink Watermark</div>
                <h3 className="font-display text-base font-bold text-white">Handwritten Upload Verification</h3>
                <p className="ae-prose text-xs text-slate-300 leading-relaxed">
                  Uploading handwritten proofs triggers an automatic clock pause and Adaptive Rolling Last-6 ink{' '}
                  <code className="font-mono-tabular">@handle</code> watermark audit alongside 2000+ Peer Review.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-2xl p-6 space-y-2 sm:col-span-2">
                <div className="text-xs font-mono-tabular text-violet-300">IndexedDB Keystroke Recovery &amp; 5-Level Tie-Breaker</div>
                <h3 className="font-display text-base font-bold text-white">Millisecond Local Auto-Save</h3>
                <p className="ae-prose text-xs text-slate-300 leading-relaxed">
                  Every LaTeX lemma and GeoGebra construction point persists locally in IndexedDB while standings
                  resolve cleanly via our deterministic 5-Level Tie-Breaker.
                </p>
              </SpotlightCard>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 10: Special & Seasonal Championships (Saturday Special Window — Dec 21–22 BdMO) */}
      <section
        id="special-championships"
        className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-800/60"
      >
        <ScrollReveal>
          <SectionHeader
            kicker="10 · Saturday Rest & Special Window · Dec 21–22, 2026"
            title="Special & Seasonal Championships"
            subtitle="Reserved cleanly on the Saturday Special Window so Mon–Fri arenas stay focused: inspect the inaugural BdMO Warm-Up Championship (Dec 21–22, 2026) awarding Top 10 profile medals + printable digital certificates across all 4 age categories."
          />

          <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-amber-400/30 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tabular text-amber-300">
                  <CalendarClock className="w-4 h-4" />
                  <span>Dec 21–22, 2026 &bull; Top 10 Medals + Printable Digital Certificates</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                  BdMO Warm-Up Championship Division Explorer
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Primary', 'Junior', 'Secondary', 'Higher Secondary'] as BdmoCat[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    data-bdmo-cat={cat}
                    onClick={() => setBdmoCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg border text-xs whitespace-nowrap shrink-0 transition-colors ${
                      bdmoCategory === cat
                        ? 'border-amber-400 bg-amber-400/15 text-white font-semibold'
                        : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-1">
                <div className="text-slate-400 font-mono-tabular">Selected Olympiad Division</div>
                <div data-bdmo-title="" className="font-display text-base font-bold text-white">
                  {bdmoCategory} Division
                </div>
                <div data-bdmo-span="" className="text-amber-300">
                  {BDMO_CATS[bdmoCategory].gradeSpan}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-1">
                <div className="text-slate-400 font-mono-tabular">Proof &amp; Curriculum Focus</div>
                <div data-bdmo-focus="" className="text-slate-200 leading-relaxed">
                  {BDMO_CATS[bdmoCategory].focus}
                </div>
              </div>
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 space-y-1">
                <div className="text-emerald-300 font-mono-tabular">Duration &amp; Format</div>
                <div data-bdmo-mode="" className="text-white font-semibold">
                  {BDMO_CATS[bdmoCategory].ratedMode}
                </div>
                <div data-bdmo-dur="" className="text-slate-300">
                  {BDMO_CATS[bdmoCategory].duration}
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-amber-400/25 overflow-hidden grid lg:grid-cols-12 items-stretch bg-slate-950/60">
              <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto min-h-[190px] relative media-frame">
                <ResilientImage
                  src={MEDIA.contestsBdmo}
                  alt="BdMO Warm-Up Championship academic Olympiad divisions"
                  loading="lazy"
                  accentColor="#F59E0B"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent" />
              </div>
              <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-center space-y-2.5">
                <div className="text-xs font-mono-tabular text-amber-300">
                  Tailored Category Mechanics &bull; Dec 21–22, 2026
                </div>
                <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Rather than forcing every age group into a single rigid rulebook, Primary runs pure integer speed
                  (60m), Junior runs Dual-Mode (75m, 10/5 pts), and Secondary (100m) / Higher Secondary (120m) pair
                  hybrid checkpoints (5/3 pts) with full deductive proof + 2m upload grace.
                </p>
                <p className="ae-prose text-justify text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Top 10 finishers in each division unlock permanent profile medals and printable digital certificates
                  backed by verified ChronoVault verification hashes.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 11: Virtual Gym, Top 128 World Cup & Contest FAQ */}
      <section className="ae-container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal>
          <SectionHeader
            kicker="11 · Virtual Gym, Top 128 Annual World Cup (👑) & FAQ"
            title="Historical Replay & Global Half-Elimination Crown Bracket"
          />
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <SpotlightCard className="rounded-2xl p-6 space-y-3">
                <div className="text-xs font-mono-tabular text-violet-300">Virtual Gym (#/Virtual)</div>
                <h3 className="font-display text-xl font-bold text-white">Ghost Leaderboard Simulation</h3>
                <p className="ae-prose text-sm text-slate-300 leading-relaxed">
                  Replay any concluded round (with quorum &ge; 3) under identical timer constraints. Your run
                  interleaves live with a <span className="font-mono-tabular text-violet-300">#/Virtual</span> ghost
                  badge and projects rating delta without modifying historical official standings.
                </p>
              </SpotlightCard>
              <SpotlightCard className="rounded-2xl overflow-hidden border-amber-400/35">
                <div className="h-44 relative media-frame">
                  <ResilientImage
                    src={MEDIA.contestsWorldCup}
                    alt="Top 128 Annual World Cup Golden Crown half-elimination championship stage"
                    loading="lazy"
                    accentColor="#F59E0B"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/35 to-transparent" />
                  <div className="absolute bottom-3 left-4 text-xs font-mono-tabular text-amber-300">
                    Top 128 Annual World Cup (👑) &bull; Top 128 Medals &bull; Top 8 Certs
                  </div>
                </div>
                <div className="p-6 space-y-2.5">
                  <h3 className="font-display text-xl font-bold text-white">Progressive Halving Elimination</h3>
                  <p className="ae-prose text-sm text-slate-300 leading-relaxed">
                    Top 128 All-Rounder &amp; Mixed Olympiad qualifiers compete across progressive halving elimination
                    (
                    <code className="font-mono-tabular text-amber-200">
                      128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; Final 4
                    </code>
                    ) under mandatory Module 7 + Full-Screen Lockdown—awarding Top 128 profile medals, Top 8 printable
                    digital certificates, and permanent <span className="text-amber-300 font-semibold">👑 Golden Crowns</span>.
                  </p>
                </div>
              </SpotlightCard>
            </div>
            <div className="lg:col-span-6">
              <FaqAccordion items={CONTEST_FAQS} accentClass="text-amber-300" />
            </div>
          </div>

          <ChampionshipTiersBlock />
        </ScrollReveal>
      </section>
    </>
  );
};
