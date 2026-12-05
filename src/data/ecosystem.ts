export type PageId =
  | 'index.html'
  | 'why-arithmo.html'
  | 'architecture.html'
  | 'arenas-elo.html'
  | 'contests.html'
  | 'ai-core.html'
  | 'security-qprt4.html'
  | 'academies.html'
  | 'pricing.html'
  | 'socials-forge.html'
  | 'governance.html'
  | 'roadmap.html'
  | 'pioneers.html';

export const TARGET_MIDNIGHT_MS = new Date('2027-01-01T00:00:00+06:00').getTime();

export const NAV_ROUTES: Array<{
  num: string;
  href: PageId | string;
  label: string;
  shortLabel: string;
  external?: boolean;
  externalArrow?: boolean;
}> = [
  {num: '01', href: 'index.html', label: '01. Home', shortLabel: '01. Home'},
  {
    num: '02',
    href: 'why-arithmo.html',
    label: '02. Why Arithmo-Edge?',
    shortLabel: '02. Why Arithmo-Edge?',
  },
  {
    num: '03',
    href: 'architecture.html',
    label: '03. 14-Site Architecture',
    shortLabel: '03. 14-Site Architecture',
  },
  {
    num: '04',
    href: 'arenas-elo.html',
    label: '04. 5 Arenas & 100 ELO Tiers',
    shortLabel: '04. 5 Arenas & 100 ELO Tiers',
  },
  {
    num: '05',
    href: 'contests.html',
    label: '05. Contest Engine & Flaw Audit',
    shortLabel: '05. Contest Engine & Flaw Audit',
  },
  {
    num: '06',
    href: 'ai-core.html',
    label: '06. 42-Engine AI Core',
    shortLabel: '06. 42-Engine AI Core',
  },
  {
    num: '07',
    href: 'security-qprt4.html',
    label: '07. QPRT-4 & Legal Shield',
    shortLabel: '07. QPRT-4 & Legal Shield',
  },
  {
    num: '08',
    href: 'academies.html',
    label: '08. Academy Arena',
    shortLabel: '08. Academy Arena',
  },
  {
    num: '09',
    href: 'pricing.html',
    label: '09. Pricing & Wallet Checkout',
    shortLabel: '09. Pricing & Wallet Checkout',
  },
  {
    num: '10',
    href: 'socials-forge.html',
    label: '10. Socials, Forge & Guidebooks',
    shortLabel: '10. Socials, Forge & Guidebooks',
  },
  {
    num: '11',
    href: 'governance.html',
    label: '11. Headquarters & Patrons',
    shortLabel: '11. Headquarters & Patrons',
  },
  {
    num: '12',
    href: 'roadmap.html',
    label: '12. Decimal Rollout Roadmap',
    shortLabel: '12. Decimal Rollout Roadmap',
  },
  {
    num: '13',
    href: 'pioneers.html',
    label: '13. Pioneer Contributors',
    shortLabel: '13. Pioneer Contributors',
  },
  {
    num: '14',
    href: 'https://rayaantasnim.github.io/Arithmo-Gallery/',
    label: '14. Visual Gallery',
    shortLabel: '14. Visual Gallery',
    external: true,
  },
  {
    num: '15',
    href: 'https://arithmo-edge.github.io/Contest-Portal/',
    label: '15. Contest Mechanisms & Problem Setting Rulebook',
    shortLabel: '15. Contest Mechanisms & Problem Setting Rulebook',
    external: true,
    externalArrow: true,
  },
  {
    num: '16',
    href: 'https://rayaantasnim.github.io/Rating-Telemetry/',
    label: '16. Rating Telemetry Hub',
    shortLabel: '16. Rating Telemetry Hub',
    external: true,
    externalArrow: true,
  },
];

export type ArenaKey = 'nt' | 'alg' | 'geo' | 'comb' | 'mixed';

export interface ArenaInfo {
  key: ArenaKey;
  code: string;
  name: string;
  color: string;
  subsite: string;
  day: string;
  launchBadge: string;
  isV1Live: boolean;
  titles: Array<{min: number; max: number; title: string}>;
}

export const ARENA_CATALOG: Record<ArenaKey, ArenaInfo> = {
  nt: {
    key: 'nt',
    code: 'Subsite #1',
    name: 'Number Theory',
    color: '#00F0FF',
    subsite: 'arithmo-edge.github.io/number-theory/',
    day: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    launchBadge: 'Progressive Unlock (Post-V1.0)',
    isV1Live: false,
    titles: [
      {min: 0, max: 499, title: 'FOUNDRY INITIATE'},
      {min: 500, max: 899, title: 'COMPOSITE APPRENTICE'},
      {min: 900, max: 1199, title: 'SIEVE SCOUT'},
      {min: 1200, max: 1399, title: 'DIVISOR VANGUARD'},
      {min: 1400, max: 1599, title: 'MODULAR OPERATOR'},
      {min: 1600, max: 1799, title: 'CONGRUENCE STRATEGIST'},
      {min: 1800, max: 1999, title: 'DIOPHANTINE VECTOR'},
      {min: 2000, max: 2199, title: 'EULERIAN SENTINEL'},
      {min: 2200, max: 2399, title: 'GAUSSIAN OVERLORD'},
      {min: 2400, max: 2699, title: 'DIRICHLET ARCHON'},
      {min: 2700, max: 2999, title: 'RIEMANN TRANSCENDENTALIST'},
      {min: 3000, max: 9999, title: 'ARITHMETIC SINGULARITY'},
    ],
  },
  alg: {
    key: 'alg',
    code: 'Subsite #2',
    name: 'Algebra',
    color: '#8B5CF6',
    subsite: 'arithmo-edge.github.io/algebra/',
    day: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    launchBadge: 'Progressive Unlock (Post-V1.0)',
    isV1Live: false,
    titles: [
      {min: 0, max: 499, title: 'VARIABLE INITIATE'},
      {min: 500, max: 899, title: 'LINEAR APPRENTICE'},
      {min: 900, max: 1199, title: 'QUADRATIC SCOUT'},
      {min: 1200, max: 1399, title: 'POLYNOMIAL VANGUARD'},
      {min: 1400, max: 1599, title: 'INEQUALITY OPERATOR'},
      {min: 1600, max: 1799, title: 'RECURRENCE STRATEGIST'},
      {min: 1800, max: 1999, title: 'FUNCTIONAL VECTOR'},
      {min: 2000, max: 2199, title: 'CAUCHY-SCHWARZ SENTINEL'},
      {min: 2200, max: 2399, title: 'VIETA OVERLORD'},
      {min: 2400, max: 2699, title: 'GALOIS ARCHON'},
      {min: 2700, max: 2999, title: 'ABELIAN TRANSCENDENT'},
      {min: 3000, max: 9999, title: 'ALGEBRAIC SINGULARITY'},
    ],
  },
  geo: {
    key: 'geo',
    code: 'Subsite #3',
    name: 'Geometry',
    color: '#F59E0B',
    subsite: 'arithmo-edge.github.io/geometry/',
    day: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    launchBadge: 'Progressive Unlock (Post-V1.0)',
    isV1Live: false,
    titles: [
      {min: 0, max: 499, title: 'EUCLIDEAN INITIATE'},
      {min: 500, max: 899, title: 'ANGLE APPRENTICE'},
      {min: 900, max: 1199, title: 'CHORD SCOUT'},
      {min: 1200, max: 1399, title: 'CEVIAN VANGUARD'},
      {min: 1400, max: 1599, title: 'CYCLIC OPERATOR'},
      {min: 1600, max: 1799, title: 'RADICAL AXIS STRATEGIST'},
      {min: 1800, max: 1999, title: 'HOMOTHETY VECTOR'},
      {min: 2000, max: 2199, title: 'INVERSION SENTINEL'},
      {min: 2200, max: 2399, title: 'BARYCENTRIC OVERLORD'},
      {min: 2400, max: 2699, title: 'PROJECTIVE ARCHON'},
      {min: 2700, max: 2999, title: 'RIEMANNIAN TRANSCENDENT'},
      {min: 3000, max: 9999, title: 'GEOMETRIC SINGULARITY'},
    ],
  },
  comb: {
    key: 'comb',
    code: 'Subsite #4',
    name: 'Combinatorics & Permutation',
    color: '#10B981',
    subsite: 'arithmo-edge.github.io/combinatorics/',
    day: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    launchBadge: 'Progressive Unlock (Post-V1.0)',
    isV1Live: false,
    titles: [
      {min: 0, max: 499, title: 'COUNTING INITIATE'},
      {min: 500, max: 899, title: 'FACTORIAL APPRENTICE'},
      {min: 900, max: 1199, title: 'BINOMIAL SCOUT'},
      {min: 1200, max: 1399, title: 'PIGEONHOLE VANGUARD'},
      {min: 1400, max: 1599, title: 'INVARIANT OPERATOR'},
      {min: 1600, max: 1799, title: 'EXTREMAL STRATEGIST'},
      {min: 1800, max: 1999, title: 'GRAPH VECTOR'},
      {min: 2000, max: 2199, title: 'GENERATING SENTINEL'},
      {min: 2200, max: 2399, title: 'RAMSEY OVERLORD'},
      {min: 2400, max: 2699, title: 'ERGODIC ARCHON'},
      {min: 2700, max: 2999, title: 'TURÁN TRANSCENDENT'},
      {min: 3000, max: 9999, title: 'COMBINATORIAL SINGULARITY'},
    ],
  },
  mixed: {
    key: 'mixed',
    code: 'Subsite #5',
    name: 'Mixed Mathematical Olympiad',
    color: '#F43F5E',
    subsite: 'arithmo-edge.github.io/mixed-olympiad/',
    day: 'V1.0 Genesis Live (Dec 16) · Weekly Friday Flagship + Sunday Mega',
    launchBadge: 'V1.0 Genesis Live (Dec 16)',
    isV1Live: true,
    titles: [
      {min: 0, max: 499, title: 'OLYMPIAD INITIATE'},
      {min: 500, max: 899, title: 'AXIOM APPRENTICE'},
      {min: 900, max: 1199, title: 'DEDUCTION SCOUT'},
      {min: 1200, max: 1399, title: 'THEOREM VANGUARD'},
      {min: 1400, max: 1599, title: 'SYNTHESIS OPERATOR'},
      {min: 1600, max: 1799, title: 'HYBRID STRATEGIST'},
      {min: 1800, max: 1999, title: 'HEURISTIC VECTOR'},
      {min: 2000, max: 2199, title: 'PARADOX SENTINEL'},
      {min: 2200, max: 2399, title: 'POLYMATHEMATICAL OVERLORD'},
      {min: 2400, max: 2699, title: 'ARCHIMEDEAN ARCHON'},
      {min: 2700, max: 2999, title: 'HILBERTIAN TRANSCENDENT'},
      {min: 3000, max: 9999, title: 'OMNI-OLYMPIAD SINGULARITY'},
    ],
  },
};

export type PortalCategoryKey = 'core' | 'arena' | 'competition' | 'platform';

export interface PortalSubsystem {
  name: string;
  scope: string;
  detail: string;
}

export interface PortalNode {
  id: string;
  indexNum: string;
  category: PortalCategoryKey;
  categoryLabel: string;
  tag: string;
  title: string;
  shortTitle: string;
  roleSummary: string;
  displayUrl: string;
  fullUrl: string;
  titleHeader: string;
  desc: string;
  architectureIntro: string;
  access: string;
  accentColor: string;
  themeLabel: string;
  schedule: string;
  eloTracks: string;
  aiSecurityStack: string;
  sdkSyncHooks: string[];
  keyCapabilities: string[];
  subsystems: PortalSubsystem[];
  arenaKey?: ArenaKey;
  launchStatus?: {
    label: string;
    isV1Live: boolean;
  };
  syllabusTopics?: string[];
  relatedDocPage: {
    href: PageId;
    label: string;
  };
}

export const PORTALS_14: PortalNode[] = [
  {
    id: 'core',
    indexNum: '00',
    category: 'core',
    categoryLabel: 'Core Infrastructure & Identity',
    tag: '00 · Core Portal',
    launchStatus: {
      label: 'V1.0 Genesis Live (Dec 16)',
      isV1Live: true,
    },
    shortTitle: 'Arithmo-Edge Core Portal',
    roleSummary: 'V1.0 Genesis Live (Dec 16) · Central Auth, @handle Governance & All-Rounder Telemetry',
    displayUrl: 'arithmo-edge.github.io/Arithmo-Edge/',
    fullUrl: 'https://arithmo-edge.github.io/Arithmo-Edge/',
    title: 'Core Portal: Arithmo-Edge Core Portal',
    titleHeader: 'Core Portal: Arithmo-Edge Core Portal',
    desc: 'Primary V1.0 Genesis hub launching Dec 16, 2026 alongside Flagship Mixed Mathematical Olympiad (#05). Orchestrates Gmail SSO, custom @handle registration (7-day 1-time free change; $2.99 once/year thereafter; permanent @handle tombstone upon deletion while anonymized Zero-PII data remains for AI training), Subscriptions & 7-day 1-time free trial, Closed-loop Personal Arithmo Wallet, Free Printable Guidebook, Overall All-Rounder Rating (Seed 300), and ☕ Support the 13-Year-Old System Architect / Buy Me a Coffee.',
    architectureIntro:
      'Serving as the V1.0 Genesis root entry point on Dec 16, 2026 alongside Flagship Mixed Olympiad (#05), the Core Portal orchestrates Firebase Authentication via Gmail SSO, mints unique @handle identities across all 13 downstream subsites, activates TRK-16 Overall All-Rounder telemetry (Seed 300 with 4 × 60 continuity for progressively unlocking Subject Arenas #01–#04), and hosts the centralized Personal Arithmo Wallet without exposing payment or PII keys to public arena repositories.',
    access: 'V1.0 Genesis Live (Dec 16) · Guest Browsing Permitted / @handle Required for Rated & Wallet',
    accentColor: '#00F0FF',
    themeLabel: '#00F0FF Electric Cyan (Obsidian Core)',
    schedule: 'V1.0 Genesis Live (Dec 16, 2026) · 24/7 Global Hub & Mixed-First Dispatch',
    eloTracks: '20-ELO System: 10 Core + 5 Weighted Arena (70% Expert + 30% General) + All-Rounder + Championship + Contribution + HQ + Academy ELO',
    aiSecurityStack: 'WalletLedger, TokenMeter, ComplianceGuard AI, Read-Shield Edge Cache',
    sdkSyncHooks: [
      'Firebase Gmail SSO session hydration & permanent @handle tombstone registry',
      'Subscription entitlement sync (Free, Plus, Pro, Singularity + 7-day 1-time trial)',
      'Atomic Closed-Loop Arithmo Wallet balance & +10% top-up bonus reconciliation',
      'Live cross-domain dispatch into Subsites #1–#13 with preserved auth tokens',
    ],
    keyCapabilities: [
      'Custom @handle onboarding with 7-day free rename window ($2.99 once/year thereafter)',
      'Zero Pay-to-Win subscription matrix & 8 permanent Pay-As-You-Go Token Packs',
      'Personal Arithmo Wallet supporting instant USD top-ups (+10% bonus) and @handle gifts',
      'Free Printable Community Guidebook download & ☕ Patronage portal for founders',
    ],
    subsystems: [
      {
        name: 'Identity & Tombstone Engine',
        scope: 'Gmail SSO · @handle Registry',
        detail:
          'Claims globally unique handles across all 14 domains; account deletion permanently locks the @handle against impersonation while scrubbing PII before Cold JSONL archival.',
      },
      {
        name: 'Closed-Loop Arithmo Wallet',
        scope: '+10% Top-Up · Non-Withdrawable',
        detail:
          'Stores closed-loop educational credits usable strictly for AI Token Packs, Subscriptions, Academy seats, and handle gifting with atomic Firestore ledger locks.',
      },
      {
        name: 'Overall All-Rounder Deck',
        scope: '5-Arena Cross Telemetry',
        detail:
          'Aggregates a competitor’s General & Expert ratings across all 5 Core Arenas (anchored on Mixed Olympiad, +35% Championship ELO bonus, +50% Member Academy ELO) and highlights Top 128 Annual World Cup qualification status.',
      },
      {
        name: 'Ecosystem Launcher & Support',
        scope: 'Zero-Friction Routing',
        detail:
          'Routes guests directly into unrated arenas or Standings without login while providing transparent sponsorship pathways via the Wall of Patrons.',
      },
    ],
    relatedDocPage: {
      href: 'pricing.html',
      label: 'Explore Plans, Store & Arithmo Wallet',
    },
  },
  {
    id: 'nt',
    indexNum: '01',
    category: 'arena',
    categoryLabel: 'Core Mathematical Arena',
    tag: '01 · Subsite #1',
    launchStatus: {
      label: 'Progressive Unlock (Post-V1.0)',
      isV1Live: false,
    },
    shortTitle: 'Number Theory Arena',
    roleSummary: 'Progressive Unlock (Post-V1.0) · Mon–Thu Rounds · #00F0FF Electric Cyan · Seed 60 Continuity',
    displayUrl: 'arithmo-edge.github.io/number-theory/',
    fullUrl: 'https://arithmo-edge.github.io/number-theory/',
    title: 'Subsite #1: Number Theory Arena',
    titleHeader: 'Subsite #1: Number Theory Arena',
    desc: 'Dedicated Number Theory arena operating on a fixed #00F0FF Electric Cyan dark theme. Unlocks progressively in post-V1.0 waves while preserving its Day-1 Seed 60 baseline (200 General / 0 Expert) inside Track #16 Overall All-Rounder.',
    architectureIntro:
      'Number Theory Arena isolates all divisibility, modular arithmetic, Diophantine equations, and analytic prime competition inside its own Electric Cyan micro-frontend. Under our Mixed-First Staged Rollout, Subsite #1 unlocks progressively post-V1.0 while holding a deterministic baseline Seed 60 (TRK-01 200 General / TRK-06 0 Expert) so Track #16 (Seed 300) experiences zero rating jump on unlock. Weighted Arena ELO = (0.70 × Expert) + (0.30 × General) governs 12 canonical titles, capping pure speed-grinders at 900 ELO (Tier 03 Scout) and protecting 1500+ Forge and 2000+ Sentinel gates.',
    access: 'Progressive Unlock (Post-V1.0) · Fixed #00F0FF Electric Cyan · Seed 60 Continuity',
    accentColor: '#00F0FF',
    themeLabel: '#00F0FF Electric Cyan (Locked Arena Theme)',
    schedule: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    eloTracks: '2 Isolated Tracks: NT General ELO + NT Expert ELO (12 Canonical Titles)',
    aiSecurityStack: 'SymPyVeritas, ProofGrader, TagArchitect, Browser BigInt Miller-Rabin',
    sdkSyncHooks: [
      'Deterministic BigInt Miller-Rabin primality & Brent-Pollard Rho integer checks locally',
      'TagArchitect strips #LTE, #Orders, and #Quadratic-Reciprocity during live windows',
      'Dual General & Expert leaderboard state dispatched to Subsite #7 Standings',
      'Golden Vault Segment 1–4 problem ingestion gated behind Cloudflare Worker proxy',
    ],
    keyCapabilities: [
      '12 exclusive Number Theory badges from Foundry Initiate (0–499) to Arithmetic Singularity (3000+)',
      'General Mode Touch Numpad, Overtime Attempts (+30s increment) & 3-Strike Tab Lock',
      'Expert 4-Segment Contracts (2–5 subs/Q, +1m increment) & Drag-and-Drop LaTeX proof blocks',
      '2–10 player Ranked Arena Duels (1–120 min, Unrated default + mutual Rated) & 15-min Rival links',
    ],
    subsystems: [
      {
        name: 'General Arithmetic Velocity Track',
        scope: 'Mon–Thu General · +30s Increment',
        detail:
          'Single-problem sequential sprint focused on modular remainders, totient evaluations, and prime bounds with Overtime Attempts (1 wrong / 2 skip) and T+3h settlement.',
      },
      {
        name: 'Expert 4-Segment Proof Track',
        scope: 'Mon–Thu Expert · 2–5 Subs/Q',
        detail:
          'Multi-segment Olympiad proof contest with 5-Min Contract, +1m increment, Photo Upload pause, and 6h Find the Flaw + 6h grading = T+12h settlement.',
      },
      {
        name: 'Strict No-Hint Tag Shield',
        scope: 'Zero-Fragmentation Policy',
        detail:
          'Suppresses all lemma hints (e.g., Zsigmondy, Hensel’s Lemma) until the final submission bell rings, cultivating authentic IMO problem recognition.',
      },
    ],
    arenaKey: 'nt',
    syllabusTopics: [
      'Modular Arithmetic & Chinese Remainder Theorem',
      'Fermat, Euler, Wilson & Orders Mod n',
      'Lifting the Exponent Lemma (LTE) & p-adic Valuations',
      'Diophantine Equations & Infinite Descent',
      'Quadratic Reciprocity & Legendre/Jacobi Symbols',
      'Primitive Roots & Multiplicative Functions',
    ],
    relatedDocPage: {
      href: 'arenas-elo.html',
      label: 'Simulate Number Theory ELO & 100 Tiers',
    },
  },
  {
    id: 'alg',
    indexNum: '02',
    category: 'arena',
    categoryLabel: 'Core Mathematical Arena',
    tag: '02 · Subsite #2',
    launchStatus: {
      label: 'Progressive Unlock (Post-V1.0)',
      isV1Live: false,
    },
    shortTitle: 'Algebra Arena',
    roleSummary: 'Progressive Unlock (Post-V1.0) · Mon–Thu Rounds · #8B5CF6 Vibrant Violet · Seed 60 Continuity',
    displayUrl: 'arithmo-edge.github.io/algebra/',
    fullUrl: 'https://arithmo-edge.github.io/algebra/',
    title: 'Subsite #2: Algebra Arena',
    titleHeader: 'Subsite #2: Algebra Arena',
    desc: 'Dedicated Algebra arena operating on a fixed #8B5CF6 Vibrant Violet dark theme. Unlocks progressively in post-V1.0 waves while holding its Seed 60 baseline (200 General / 0 Expert) across 12 tiers from Variable Initiate to Algebraic Singularity.',
    architectureIntro:
      'Algebra Arena provides a dedicated Vibrant Violet environment for polynomials, inequalities, functional equations, recurrences, and abstract algebraic structures. Unlocks progressively post-V1.0 under our Mixed-First rollout while preserving its Day-1 Seed 60 baseline (TRK-02 200 General / TRK-07 0 Expert) so Track #16 experiences zero rating jumps on activation—while Python SymPy sandboxes deterministically verify symbolic identities and counterexample boundary checks.',
    access: 'Progressive Unlock (Post-V1.0) · Fixed #8B5CF6 Vibrant Violet · Seed 60 Continuity',
    accentColor: '#8B5CF6',
    themeLabel: '#8B5CF6 Vibrant Violet (Locked Arena Theme)',
    schedule: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    eloTracks: '2 Isolated Tracks: Algebra General ELO + Algebra Expert ELO (12 Tiers)',
    aiSecurityStack: 'SymPyVeritas, TrapWeaver, ProofGrader, AdversarialRedTeam AI',
    sdkSyncHooks: [
      'Symbolic equivalence normalization via Cloudflare-proxied Python SymPy verification',
      'TrapWeaver blocks brute-force Lagrange interpolation leaks on multi-variable prompts',
      'Real-time General + Expert rank recomputation for Algebraic Singularity tiers',
      'Direct upsolve export into Subsite #8 (Arithmo Personal AI) after match lock release',
    ],
    keyCapabilities: [
      '12 Algebra titles spanning Variable Initiate (0–499) up to Algebraic Singularity (3000+)',
      'Dedicated LaTeX inequality, summation, and quantifier block composer in Expert Mode',
      'Boundary-case rigor checks catching missing injectivity/surjectivity or zero-domain branches',
      'Codeforces-Div domain rounds + 6h Find the Flaw hacking & 6h grading = T+12h settlement',
    ],
    subsystems: [
      {
        name: 'Functional Equation Auditor',
        scope: 'Domain & Branch Checking',
        detail:
          'Trains solvers to verify pointwise solutions like f(x) = x vs pathological piecewise families under ProofGrader + Find the Flaw scrutiny.',
      },
      {
        name: 'Inequality & Optimization Bench',
        scope: 'Tightness & Equality Cases',
        detail:
          'Enforces explicit verification of equality conditions across AM-GM, Cauchy-Schwarz, Hölder, and Jensen proofs.',
      },
      {
        name: 'Polynomial & Galois Track',
        scope: 'Irreducibility & Roots of Unity',
        detail:
          'Covers Eisenstein, complex root filters, Vieta relations, and symmetric polynomial decompositions up to Segment 4 Apex.',
      },
    ],
    arenaKey: 'alg',
    syllabusTopics: [
      'Functional Equations (Injectivity, Surjectivity, Cauchy)',
      'Olympiad Inequalities (AM-GM, Cauchy-Schwarz, Hölder, Schur)',
      'Polynomials, Irreducibility & Roots of Unity Filters',
      'Sequences, Linear & Non-Linear Recurrences',
      'Vieta Relations & Symmetric Polynomials',
      'Complex Numbers in Algebraic & Trigonometric Identities',
    ],
    relatedDocPage: {
      href: 'arenas-elo.html',
      label: 'Simulate Algebra ELO & 12 Progression Ranks',
    },
  },
  {
    id: 'geo',
    indexNum: '03',
    category: 'arena',
    categoryLabel: 'Core Mathematical Arena',
    tag: '03 · Subsite #3',
    launchStatus: {
      label: 'Progressive Unlock (Post-V1.0)',
      isV1Live: false,
    },
    shortTitle: 'Geometry Arena',
    roleSummary: 'Progressive Unlock (Post-V1.0) · Mon–Thu Rounds · #F59E0B Laser Amber · Seed 60 Continuity',
    displayUrl: 'arithmo-edge.github.io/geometry/',
    fullUrl: 'https://arithmo-edge.github.io/geometry/',
    title: 'Subsite #3: Geometry Arena',
    titleHeader: 'Subsite #3: Geometry Arena',
    desc: 'Dedicated Geometry arena operating on a fixed #F59E0B Laser Amber dark theme. Unlocks progressively post-V1.0 with Seed 60 baseline continuity (200 General / 0 Expert) and GeoGebra construction tools in Expert Mode.',
    architectureIntro:
      'Geometry Arena unifies synthetic Euclidean reasoning, projective transformations, and complex/barycentric methods inside a high-contrast Laser Amber workspace. Slated for progressive post-V1.0 unlock while maintaining a Seed 60 baseline (TRK-03 200 General / TRK-08 0 Expert) inside Track #16, Expert Column 2 embeds an interactive GeoGebra-style Geometry Construction Studio beside clock-paused photo diagram uploads protected by Rolling Last-6 watermarks.',
    access: 'Progressive Unlock (Post-V1.0) · Fixed #F59E0B Laser Amber · Seed 60 Continuity',
    accentColor: '#F59E0B',
    themeLabel: '#F59E0B Laser Amber (Locked Arena Theme)',
    schedule: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    eloTracks: '2 Isolated Tracks: Geometry General ELO + Geometry Expert ELO (12 Tiers)',
    aiSecurityStack: 'GeoGebra Sandbox, ProofGrader, AxiomCheck, AdversarialRedTeam AI',
    sdkSyncHooks: [
      'Interactive canvas diagram snapshots saved into IndexedDB local proof checkpoints',
      'Clock pauses automatically during handwritten diagram upload w/ Rolling Last-6 @handle check',
      'AxiomCheck verifies non-degeneracy assumptions (acute vs obtuse triangle configurations)',
      'General & Expert telemetry synced atomically to Subsite #7 Standings',
    ],
    keyCapabilities: [
      'Embedded GeoGebra-style interactive construction tool inside Expert Column 2',
      '12 canonical ranks from Euclidean Initiate (0–499) to Geometric Singularity (3000+)',
      'Configuration-blind problem statements guarding against obtuse/collinear blind spots',
      'Supports pure synthetic, inversion, projective, barycentric, and complex-plane proofs',
    ],
    subsystems: [
      {
        name: 'Interactive Diagram Studio',
        scope: 'Expert Column 2 Canvas',
        detail:
          'Construct perpendicular bisectors, radical centers, orthocenters, symmedians, and circle inversions directly in-browser with zero external tabs.',
      },
      {
        name: 'Configuration Degeneracy Guard',
        scope: 'Find the Flaw Ready',
        detail:
          'Explicitly tests directed angles and orientation assumptions so proofs hold identically across acute, right, and obtuse configurations.',
      },
      {
        name: 'Dual Calculation & Proof Split',
        scope: 'General vs Expert Mechanics',
        detail:
          'General mode scores exact length, angle, and area computation; Expert mode evaluates complete deductive geometric lemmas.',
      },
    ],
    arenaKey: 'geo',
    syllabusTopics: [
      'Directed Angles & Cyclic Quadrilateral Chasing',
      'Radical Axes, Power of a Point & Coaxal Circles',
      'Homothety, Spiral Similarity & Nine-Point Circle',
      'Circle Inversion & Mixtilinear / Excircle Configurations',
      'Projective Harmonic Bundles & Pascal/Brianchon Theorems',
      'Barycentric & Complex Number Coordinate Methods',
    ],
    relatedDocPage: {
      href: 'contests.html',
      label: 'Inspect GeoGebra Tool & Contest Engine',
    },
  },
  {
    id: 'comb',
    indexNum: '04',
    category: 'arena',
    categoryLabel: 'Core Mathematical Arena',
    tag: '04 · Subsite #4',
    launchStatus: {
      label: 'Progressive Unlock (Post-V1.0)',
      isV1Live: false,
    },
    shortTitle: 'Combinatorics & Permutation',
    roleSummary: 'Progressive Unlock (Post-V1.0) · Mon–Thu Rounds · #10B981 Mint Emerald · Seed 60 Continuity',
    displayUrl: 'arithmo-edge.github.io/combinatorics/',
    fullUrl: 'https://arithmo-edge.github.io/combinatorics/',
    title: 'Subsite #4: Combinatorics & Permutation Arena',
    titleHeader: 'Subsite #4: Combinatorics & Permutation Arena',
    desc: 'Dedicated Combinatorics & Permutation arena operating on a fixed #10B981 Mint Emerald dark theme. Unlocks progressively post-V1.0 while holding Seed 60 continuity (200 General / 0 Expert) from Counting Initiate to Combinatorial Singularity.',
    architectureIntro:
      'Combinatorics & Permutation Arena centers on discrete ingenuity where brute-force CAS bashing fails—spanning extremal principles, invariants, graph theory, combinatorial games, and probabilistic existence proofs. Unlocks progressively post-V1.0 while holding its Day-1 Seed 60 baseline (TRK-04 200 General / TRK-09 0 Expert) so Track #16 remains jump-free upon activation.',
    access: 'Progressive Unlock (Post-V1.0) · Fixed #10B981 Mint Emerald · Seed 60 Continuity',
    accentColor: '#10B981',
    themeLabel: '#10B981 Mint Emerald (Locked Arena Theme)',
    schedule: 'Progressive Unlock (Post-V1.0) · Mon–Thu Codeforces-Div Rounds',
    eloTracks: '2 Isolated Tracks: Combinatorics General ELO + Expert ELO (12 Tiers)',
    aiSecurityStack: 'IntuitionForge AI, ProofGrader, SymPyVeritas, PlagioGuard',
    sdkSyncHooks: [
      'Discrete bijection & recurrence sanity verification on finite test bounds',
      'Strict anti-LLM phrasing checks eliminating standard textbook pigeonhole clones',
      'Supports constructive game strategy & algorithmic bound proofs in Expert Mode',
      'Synchronizes Mon–Thu General & Expert rating deltas across 20-ELO Standings',
    ],
    keyCapabilities: [
      '12 progression tiers from Counting Initiate (0–499) to Combinatorial Singularity (3000+)',
      'Dedicated constructive-existence & extremal-bound rubric for Segment 1–4 proofs',
      'Zero-fragmentation tag masking preventing premature hints on Generating Functions or Hall’s Theorem',
      'Seamless post-contest export into WeaknessTargetedGen AI combinatorial drill decks',
    ],
    subsystems: [
      {
        name: 'Invariant & Monovariant Track',
        scope: 'Process & Game Analysis',
        detail:
          'Evaluates coloring arguments, parity invariants, and winning-strategy constructions in combinatorial grid and token games.',
      },
      {
        name: 'Extremal & Graph Synthesis',
        scope: 'Turán, Ramsey & Matchings',
        detail:
          'Challenges advanced contenders on directed graphs, planar Euler bounds, Hall’s Marriage Theorem, and probabilistic existence.',
      },
      {
        name: 'Enumerative Velocity Mode',
        scope: 'Mon–Thu General Sprint',
        detail:
          'Tests inclusion-exclusion, Burnside lemma counts, and generating function coefficients via fast Touch Numpad entry & +30s increment.',
      },
    ],
    arenaKey: 'comb',
    syllabusTopics: [
      'Bijective Counting, Inclusion-Exclusion & Generating Functions',
      'Pigeonhole Principle & Extremal Set Systems',
      'Invariants, Monovariants & Tiling/Coloring Arguments',
      'Graph Theory (Trees, Matchings, Ramsey & Turán Bounds)',
      'Combinatorial Game Theory & Winning Strategies',
      'Probabilistic Method & Double Counting Proofs',
    ],
    relatedDocPage: {
      href: 'arenas-elo.html',
      label: 'Explore Combinatorics Tiers & ELO Calculator',
    },
  },
  {
    id: 'mixed',
    indexNum: '05',
    category: 'arena',
    categoryLabel: 'Flagship Synthesis Arena',
    tag: '05 · Subsite #5',
    launchStatus: {
      label: 'V1.0 Genesis Live (Dec 16)',
      isV1Live: true,
    },
    shortTitle: 'Mixed Mathematical Olympiad',
    roleSummary: 'V1.0 Genesis Live (Dec 16) · Friday Flagship + Periodic Sunday Mega · #F43F5E Nebula Rose',
    displayUrl: 'arithmo-edge.github.io/mixed-olympiad/',
    fullUrl: 'https://arithmo-edge.github.io/mixed-olympiad/',
    title: 'Subsite #5: Mixed Mathematical Olympiad Arena',
    titleHeader: 'Subsite #5: Mixed Mathematical Olympiad Arena',
    desc: 'V1.0 Genesis Flagship arena launching active on Dec 16, 2026 alongside Core Portal (#00) on a fixed #F43F5E Nebula Rose dark theme. Powers Day-1 TRK-05 (Seed 200), TRK-10 (Seed 0), TRK-15 (Seed 60), and TRK-16 (Seed 300), Friday Flagships, and Periodic Sunday Mega.',
    architectureIntro:
      'Mixed Mathematical Olympiad launches active on Day 1 (Dec 16, 2026 V1.0 Genesis) alongside Core Portal (#00) as Arithmo-Edge’s flagship polymathic proving ground. Day-1 telemetry activates TRK-05 Mixed General (Seed 200), TRK-10 Mixed Expert (Seed 0), and TRK-15 Weighted Arena ELO = (0.70 × Expert) + (0.30 × General) (Seed 60), combining with the 4 × 60 locked-arena seeds (#01–#04) for a jump-free Track #16 Overall All-Rounder starting seed of 300. Every Friday hosts the guaranteed Mixed Flagship, while Periodic Sunday Mega feeds +35% Championship ELO for Top 128 World Cup seeding.',
    access: 'V1.0 Genesis Live (Dec 16) · Fixed #F43F5E Nebula Rose · Primary All-Rounder Anchor',
    accentColor: '#F43F5E',
    themeLabel: '#F43F5E Nebula Rose (Flagship Arena Theme)',
    schedule: 'V1.0 Genesis Live (Dec 16) · Friday Flagship + Periodic Sunday Mega',
    eloTracks: 'Day-1 Active: TRK-05 (Seed 200) + TRK-10 (Seed 0) + TRK-15 (Seed 60) → TRK-16 (Seed 300)',
    aiSecurityStack: 'TheoremFusion, Module 7 Proctoring, MBTS Clustering, QPRT-4 ChronoVault',
    sdkSyncHooks: [
      'Dispatches Friday Mixed & +35% Championship ELO weight into Overall All-Rounder ratings',
      'Enforces dynamic setter-controlled Sunday Mega rules & optional 3–6h room hacking',
      'Executes 4-Stage Total + 1 Backup Problem audit & Tier 4/5 ratification',
      'Tracks World Cup 128 → 64 → 32 → 16 → 8 → Final 4 progressive halving elimination',
    ],
    keyCapabilities: [
      '12 elite titles from Olympiad Initiate (0–499) to Omni-Olympiad Singularity (3000+)',
      'Guaranteed weekly Friday Mixed Olympiad Flagship across General & Expert tracks',
      'Periodic Sunday Mega Contest & Sunday Mega #01: The Infinite Gauntlet (60m zero-dashboard speed-run)',
      'Feeds Championship ELO (+35% Overall All-Rounder bonus) + Top 3 stacking profile medals (×N)',
    ],
    subsystems: [
      {
        name: 'TheoremFusion Synthesis Pool',
        scope: 'Multi-Domain Problems',
        detail:
          'Pairs two or more mathematical branches in single prompts (e.g., Vieta jumping on lattice configurations or graph spectra via linear algebra).',
      },
      {
        name: 'Periodic Sunday Mega Contest',
        scope: 'Dynamic Setter Rules · Total + 1 Audit',
        detail:
          'Dynamic duration, point weights, ELO bounds & 3–6h room hacking toggle; opens with Sunday Mega #01: The Infinite Gauntlet (60m sequential, Checkpoints + MCQ, max 3 attempts/Q, Point-of-No-Return Skip).',
      },
      {
        name: 'World Cup Qualification Feed',
        scope: '128 → 64 → 32 → 16 → 8 → Final 4',
        detail:
          'Feeds Championship ELO (+35% All-Rounder bonus) and seeds the progressive halving elimination bracket (Top 128 medals; Top 8 printable digital certificates).',
      },
    ],
    arenaKey: 'mixed',
    syllabusTopics: [
      'Cross-Domain Synthesis (NT + Combinatorics / Algebra + Geometry)',
      'Vieta Jumping & Extremal Diophantine Descent',
      'Full 6-Problem IMO & Putnam Mock Paper Architecture',
      'Constructive Existence & Multi-Stage Lemma Chains',
      'Polynomial Method in Discrete Geometry & Graph Coloring',
      'Invariant + Modular Hybrid Proof Writing',
    ],
    relatedDocPage: {
      href: 'contests.html',
      label: 'Inspect Sunday Mega & World Cup Engine',
    },
  },
  {
    id: 'contests',
    indexNum: '06',
    category: 'competition',
    categoryLabel: 'Live Tournament & Audit Runtime',
    tag: '06 · Subsite #6',
    shortTitle: 'Contest Section Portal',
    roleSummary: 'Mon–Thu / Fri Flagship / Sat Window / Periodic Sunday Mega · 5-Min Contract & Find the Flaw',
    displayUrl: 'arithmo-edge.github.io/contests/',
    fullUrl: 'https://arithmo-edge.github.io/contests/',
    title: 'Subsite #6: Contest Section Portal',
    titleHeader: 'Subsite #6: Contest Section Portal',
    desc: 'Hosts live contests across the canonical weekly schedule, 5-Minute Pre-Contest Contract, General Overtime & +30s Increment, Expert 2–5 subs & 10–50 pts decay, 6h Find the Flaw + 6h grading (T+12h), and Prime Sovereign Supreme Appeals.',
    architectureIntro:
      'While Subsites #1–#5 host 2–10 player Ranked Arena Duels (1–120 min) and Shadow Bots, Subsite #6 operates the live tournament execution engine: Mon–Thu Codeforces-Div isolated rounds (#01–#04), Friday Flagship Mixed Olympiad (#05), Saturday Rest Day & Special Window (National Championships & Inter-Academy Clashes), and Periodic Sunday Mega Contests. Enforces the 5-Minute Pre-Contest Contract, General Overtime + 3-Strike / T+3h Answer-Key Appeals, Expert 2–5 subs + Photo Upload Pause + 5-Level Tie-Breaker, 6h Find the Flaw + 6h grading (T+12h), and 12h Prime Sovereign Supreme Appeals.',
    access: 'Guests Unrated (0 ELO) + Find the Flaw · @handle Rated Official Rounds',
    accentColor: '#22D3EE',
    themeLabel: '#22D3EE Tournament Cyan',
    schedule: 'Mon–Thu Div Rounds · Fri Flagship · Sat Rest & Special · Periodic Sunday Mega',
    eloTracks: 'Updates 20-ELO Tracks (10 Core + Championship + Dual Academy + Virtual #/Virtual)',
    aiSecurityStack: 'ChronoVault, LogicMutator (30s Hot-Swap), PulseWatcher, Gemini + 42-Node Audit AI',
    sdkSyncHooks: [
      'Engages immediate Hard-Lock on Subsite #8 (Arithmo Personal AI) at T-0 launch',
      'Enforces 5-Min Contract close & 1-min mandatory latecomer Contract read inside active clock',
      'Pauses Expert clock automatically during photo proof upload w/ Rolling Last-6 watermark check',
      'Streams instant Gemini + 42-Node AI Find the Flaw verdicts across 6h hacking + 6h grading',
    ],
    keyCapabilities: [
      '5-Minute Pre-Contest Contract, General +30s Increment / 3-Strike lock, Expert +1m / 5-Strike / 2–5 Subs',
      'Expert 10–50 pt dynamic scoring with decay (1st: 100%, 2nd: 50%, 3rd–5th: 1/3) & 5-Level Tie-Breaker',
      'Room-based Find the Flaw (6h hack + 6h grading = T+12h): +5..+20 pts hack; -5 hacker -> +5 victim',
      '12h Dual-Track Prime Sovereign Supreme Appeal (Tier 5 final; negligent HQ officer penalties)',
    ],
    subsystems: [
      {
        name: '5-Min Contract & Hot-Swap Guard',
        scope: '5-Min Registration Close · 1-Min Read Rule',
        detail:
          'Closes registration 5 mins before start; latecomers must read the Contract Page for 1 full minute inside their active clock alongside 30s reserve problem hot-swaps.',
      },
      {
        name: 'Find the Flaw & Supreme Appeals',
        scope: '6h Hack + 6h Grade = T+12h · 12h Appeals',
        detail:
          'Instant Gemini + 42-Node AI hack verdicts (+5 to +20 pts / -5 to hacker -> +5 to victim), followed by 12h Dual-Track Prime Sovereign Supreme Appeals.',
      },
      {
        name: 'BdMO Dec 21–22 & World Cup',
        scope: '4 Academic Brackets · 128 → Final 4',
        detail:
          'Hosts BdMO Warm-Up (Primary 60m, Junior 75m, Secondary 100m, HS 120m w/ 2m grace; Top 10 medals + certs) and World Cup 128 → 64 → 32 → 16 → 8 → Final 4 (Top 128/Top 8 awards).',
      },
      {
        name: 'Virtual Gym Ghost Mode',
        scope: '#/Virtual Historical Replay',
        detail:
          'Simulates historical contest runs under original round rules and timing alongside archived participants without altering official standings.',
      },
    ],
    relatedDocPage: {
      href: 'contests.html',
      label: 'Open Contest Engine & Find the Flaw Demo',
    },
  },
  {
    id: 'standings',
    indexNum: '07',
    category: 'competition',
    categoryLabel: 'Public Read-Shield Telemetry',
    tag: '07 · Subsite #7',
    shortTitle: 'Standings Portal',
    roleSummary: '100% Public Without Login · 20-ELO Leaderboards, Dual Academy, Championship & Patrons',
    displayUrl: 'arithmo-edge.github.io/standings/',
    fullUrl: 'https://arithmo-edge.github.io/standings/',
    title: 'Subsite #7: Standings Portal',
    titleHeader: 'Subsite #7: Standings Portal',
    desc: 'Public without login. Renders the complete 20-ELO System (10 Core General/Expert + 5 Weighted Arena ELOs [70% Expert + 30% General] + All-Rounder + Championship ELO + Contribution + HQ + 20th Dual-Layer Academy ELO), 3 Academy Divisions, 👑 Sovereign Council, and Wall of Patrons.',
    architectureIntro:
      'Standings Portal is the public transparency engine of Arithmo-Edge—100% readable without creating an account. Using the Read-Shield Snapshot Pattern via Cloudflare Workers, it compiles all 20 ELO tracks into static edge JSON snapshots that cut Firestore reads by 98%, while surfacing Country/Org/Academy filters, Championship ELO (+35% All-Rounder bonus), Dual-Layer Academy Standings across 3 upper-capped divisions, and the immutable ☕ Wall of Patrons ledger.',
    access: '100% Public Without Login · 20-ELO System Live Leaderboards',
    accentColor: '#22D3EE',
    themeLabel: '#22D3EE Telemetry Cyan',
    schedule: 'Live Contest Tick + Read-Shield Edge Snapshot Refresh',
    eloTracks: '20-ELO System: 10 Core + 5 Weighted Arena (70% Expert + 30% General) + All-Rounder + Championship + Contribution + HQ + Academy ELO',
    aiSecurityStack: 'Read-Shield Edge Snapshotter, MBTS Pending Lock, BanAudit Rollback Sync',
    sdkSyncHooks: [
      'Serves static Read-Shield JSON snapshots for 98% Firestore free-tier read reduction',
      'Hides shadow-sandboxed 11-Flag Blackhole accounts cleanly from public top ranks',
      'Synchronizes ★ My Friends starred @handles & Top 3 stacking profile medals (×N)',
      'Reflects Dual-Layer Academy ELO (Group + Member) across 3 upper-capped divisions',
    ],
    keyCapabilities: [
      '20-ELO System: 10 Core + 5 Weighted Arena (70% Expert + 30% General) + All-Rounder + Championship + Contribution + HQ + Academy ELO',
      '3 Academy Divisions (Rising Guild ≤5499, Premier League ≤8999, Sovereign Citadel Unlimited)',
      'Dedicated 👑 Honorary Prime Sovereign Council (@handle | HQ ELO | Honorary Title)',
      'Permanent ☕ Wall of Patrons ledger proving Zero ELO Advantage for donors',
    ],
    subsystems: [
      {
        name: '10 Core + 5 Weighted Arena + All-Rounder Boards',
        scope: '20-ELO Telemetry · 70% Expert / 30% General',
        detail:
          'Separates General velocity (30% weight) from Expert proof ratings (70% weight) across 5 Weighted Arena ELOs (Day-1 baseline 60 from 200 General / 0 Expert) while folding +35% Championship ELO & +50% Member Academy ELO into Overall All-Rounder standings (Day-1 Seed 300.0).',
      },
      {
        name: 'Dual-Layer Academy Rankings',
        scope: 'Group + Member ELO · 3 Divisions',
        detail:
          'Publishes Group Academy ELO (Rising Guild ≤5499, Premier League ≤8999, Sovereign Citadel Unlimited) alongside Member Academy ELO (50% All-Rounder / 10% Contribution).',
      },
      {
        name: 'HQ & Contribution Boards',
        scope: 'Strict Positional Chronology',
        detail:
          'Publishes Contribution ELO (Blogs +5, Guidebooks +2, +10% Member Academy ELO) alongside the monotonic HQ ELO Ladder governed by chronological seniority.',
      },
      {
        name: 'Dual Settlement Window',
        scope: 'T+3h General / T+12h Expert',
        detail:
          'Runs Answer-Key Appeals + gradual ELO updates across T+30m–T+3h for General Mode, and 6h Find the Flaw + 6h grading = T+12h total settlement for Expert Mode.',
      },
    ],
    relatedDocPage: {
      href: 'governance.html',
      label: 'View HQ Ladder, Council & Wall of Patrons',
    },
  },
  {
    id: 'ai',
    indexNum: '08',
    category: 'platform',
    categoryLabel: 'AI Tutoring & Anti-Cheat Hard-Lock',
    tag: '08 · Subsite #8',
    shortTitle: 'Arithmo Personal AI',
    roleSummary: 'Socratic Mentor (Gemini + Qwen-Math + SymPy) · Contest Hard-Locked + Soft-Pinch',
    displayUrl: 'arithmo-edge.github.io/arithmo-ai/',
    fullUrl: 'https://arithmo-edge.github.io/arithmo-ai/',
    title: 'Subsite #8: Arithmo Personal AI',
    titleHeader: 'Subsite #8: Arithmo Personal AI',
    desc: 'Personal Olympiad AI mentor powered by Gemini (Pro & Flash) + Qwen-Math + SymPy sandbox. Hard-locked during live rated matches and displays non-accusatory Soft-Pinch Warnings.',
    architectureIntro:
      'Arithmo Personal AI delivers post-contest upsolving, Socratic lemma hints, and automated Python/SymPy verification—engineered specifically never to spoil the Olympiad struggle. The moment a user enters any active contest on Subsite #6, Arithmo-Core-SDK engages a strict client + Cloudflare Worker Hard-Lock on Subsite #8, while Arithmo Alert AI delivers non-accusatory AES-256 Soft-Pinch habit nudges when atypical prompt patterns appear.',
    access: '@handle Required · Hard-Locked During Live Rated Contests',
    accentColor: '#8B5CF6',
    themeLabel: '#8B5CF6 Neural Violet',
    schedule: '24/7 Upsolving & Practice · Automatically Locked During Live Rounds',
    eloTracks: 'Zero ELO Grant · WeaknessTargetedGen Practice Feedback Loop',
    aiSecurityStack: 'Gemini Pro & Flash, Qwen-Math + SymPy, TokenMeter, Arithmo Alert AI',
    sdkSyncHooks: [
      'Listens to active match lease from engine.js to trigger immediate UI + API Hard-Lock',
      'Executes TokenMeter semantic billing (0 greetings, -1 duplicates, -N multi-query, -2x Hybrid)',
      'Receives AES-256 encrypted Soft-Pinch nudge dispatches without leaking detector rules',
      'Imports contest mistakes into Mistake Deck & WeaknessTargetedGen AI drill sets',
    ],
    keyCapabilities: [
      'Hybrid AI routing uniting Gemini Pro/Flash reasoning with Qwen-Math + Python SymPy checks',
      'Fair Semantic Token Meter: 0 tokens for greetings/typos; -2x exclusively for full Hybrid synthesis',
      'Zero-Latency Contest Hard-Lock preventing live problem solving during rated hours',
      'Non-accusatory Soft-Pinch habit nudges + Mistake Deck spaced-repetition upsolving',
    ],
    subsystems: [
      {
        name: 'Gemini + Qwen-Math + SymPy Router',
        scope: 'Hybrid Symbolic Execution',
        detail:
          'Routes quick Socratic nudges through Gemini Flash and deep multi-step Olympiad proof synthesis through Gemini Pro + Qwen-Math verified in SymPy.',
      },
      {
        name: 'Semantic TokenMeter Guard',
        scope: 'Transparent Billing Rules',
        detail:
          'Protects student token balances by charging 0 tokens on greetings or phrasing edits, billing only genuine mathematical compute.',
      },
      {
        name: 'Instant Contest Hard-Lock',
        scope: 'T-0 to Final Submission',
        detail:
          'Syncs live contest session tokens via Cloudflare Worker so active contenders cannot query Personal AI until rounds finish.',
      },
      {
        name: 'Soft-Pinch Behavioral Advisory',
        scope: 'Arithmo Alert AI',
        detail:
          'Encourages organic LaTeX practice and independent lemma formulation privately via AES-256 signed prompts.',
      },
    ],
    relatedDocPage: {
      href: 'ai-core.html',
      label: 'Inspect All 42 AI Engines & Token Meter',
    },
  },
  {
    id: 'academy',
    indexNum: '09',
    category: 'platform',
    categoryLabel: 'Institutional B2B SaaS Portal',
    tag: '09 · Subsite #9',
    shortTitle: 'Arithmo Academy Arena',
    roleSummary: 'KYB Schools & Math Guilds · 20th Dual-Layer Academy ELO, 3 Divisions & Lockout Clashes',
    displayUrl: 'arithmo-edge.github.io/academy/',
    fullUrl: 'https://arithmo-edge.github.io/academy/',
    title: 'Subsite #9: Arithmo Academy Arena',
    titleHeader: 'Subsite #9: Arithmo Academy Arena',
    desc: 'Institutional portal introducing the 20th ELO System — Dual-Layer Academy ELO (Group + Member ELO) across 3 Upper-Capped Divisions, Fastest First-Solve Lockout clashes, Dual-Handle routing, Guild AI, Task tab, and KYB Anti-Reselling Shield.',
    architectureIntro:
      'Arithmo Academy Arena is a full multi-tenant B2B workspace built for schools, Olympiad coaching institutes, and university math clubs scaling from 100 to 2,000+ students. It introduces the 20th ELO System — Dual-Layer Academy ELO (Group Academy ELO across Rising Guild <=5499, Premier League <=8999 & Sovereign Citadel Unlimited; plus Member Academy ELO feeding 50% into Overall All-Rounder and 10% into Contribution ELO), Fastest First-Solve Lockout group clashes, and internal contests feeding Arithmo Database (#13).',
    access: 'Institutional KYB Onboarding · Dual-Handle Context & 3 Academy Divisions',
    accentColor: '#22D3EE',
    themeLabel: '#22D3EE Institutional Cyan',
    schedule: 'Class Tasks + Internal Contests (#13 Archive) + Saturday Inter-Academy Clashes',
    eloTracks: '20th ELO System: Group Academy ELO + Member Academy ELO (50% All-Rounder / 10% Contribution)',
    aiSecurityStack: 'Arithmo Guild AI, AcademyKYB, BatchRadar, ResellerShield (5 Layers)',
    sdkSyncHooks: [
      'Switches workspace identity atomically between @handle and @handle-academy context',
      'Updates Dual-Layer Academy ELO across 3 Upper-Capped Divisions & Fastest First-Solve Clashes',
      'Runs 5-Layer Anti-Reselling telemetry (KYB Bind, Churn Throttle, Geo-IP, Watermark, Revoke)',
      'Exports approved internal academy contests into Arithmo Database (Subsite #13)',
    ],
    keyCapabilities: [
      '4 Institutional Tiers: General ($29.99), Premium ($49.99), Supreme ($79.99), Enterprise ($149.99 1st mo)',
      'Dual-Layer Academy ELO: Group Academy ELO (3 Divisions ≤5499 / ≤8999 / Unlimited) + Member Academy ELO',
      'Fastest First-Solve Lockout group clashes on Saturday Special Window & Task homework tab',
      'Internal Academy Contests feeding Arithmo Database (#13) + 5-Layer Anti-Reselling Shield',
    ],
    subsystems: [
      {
        name: 'Dual-Layer Academy ELO & 3 Divisions',
        scope: 'Group + Member ELO · 20th System',
        detail:
          'Separates Group Academy ELO (Rising Guild ≤5499, Premier League ≤8999, Sovereign Citadel Unlimited) from Member Academy ELO (50% All-Rounder, 10% Contribution).',
      },
      {
        name: 'Fastest First-Solve Lockout Clashes',
        scope: 'Saturday Special Window · $4.99 / Free Supreme+',
        detail:
          'Team-vs-team school battles where the first squad to lock a verified solution claims full board points cleanly.',
      },
      {
        name: 'Guild AI, BatchRadar & Internal Archive',
        scope: 'Cohort Radar + DB #13 Feed',
        detail:
          'Diagnoses roster weaknesses across 100–2,000+ seats and feeds concluded internal academy rounds into Arithmo Database (#13).',
      },
      {
        name: 'Pop-Up KYB & 5-Layer ResellerShield',
        scope: 'Seat Integrity Enforcement',
        detail:
          'Verifies school registration documents and blocks gray-market seat brokers via churn throttling and subnet coherence checks.',
      },
    ],
    relatedDocPage: {
      href: 'academies.html',
      label: 'Launch Interactive Academy Roster Calculator',
    },
  },
  {
    id: 'forge',
    indexNum: '10',
    category: 'platform',
    categoryLabel: 'Problemsetting Studio & Vault',
    tag: '10 · Subsite #10',
    shortTitle: 'Arithmo Forge',
    roleSummary: '1500+ ELO Problemsetting Studio · 5-Pillar Validation & Private Golden Vault',
    displayUrl: 'arithmo-edge.github.io/arithmo-forge/',
    fullUrl: 'https://arithmo-edge.github.io/arithmo-forge/',
    title: 'Subsite #10: Arithmo Forge',
    titleHeader: 'Subsite #10: Arithmo Forge',
    desc: "Isolated problemsetting studio (unlocked at 1500+ ELO + 6 clean matches) featuring the 5-Pillar engine and Co-Founders' Private Golden Vault (5 Core Arenas -> 4 Expert Segments -> .json sets of 10 problems).",
    architectureIntro:
      'Arithmo Forge isolates problem authoring inside a strict meritocratic studio unlocked only once a competitor reaches 1500+ Arena ELO with 6 consecutive clean matches. Every candidate draft must survive the 5-Pillar Legal Problem Engine—AoPS >75% similarity rejection, AdversarialRedTeam boundary attacks, Python SymPy proof verification, DifficultyCalibrator curving, and legal authorship transfer—complementing the Co-Founders’ Private 5×4 Golden Vault curated via JSON-Converter Schema v1.2.',
    access: '1500+ ELO + 6 Clean Matches · Golden Vault Isolated',
    accentColor: '#F59E0B',
    themeLabel: '#F59E0B Forge Amber',
    schedule: 'Rolling Authoring Pipeline · Contest Pool + Emergency Reserve Feeds',
    eloTracks: 'Contribution ELO Rewards (+Draft Acceptance) + Conflict-of-Interest Lock',
    aiSecurityStack: 'PlagioGuard, AdversarialRedTeam AI, SymPyVeritas, GoldenVault Miner',
    sdkSyncHooks: [
      'Verifies 1500+ ELO & 6-match clean HonestyScore before enabling draft submission',
      'Enforces Conflict-of-Interest lockout barring authors/testers from competing in their rounds',
      'Compiles Schema v1.2 validated sets compatible with JSON-Converter CLI rules',
      'Fetches read-only Co-Founders’ Golden Vault sets via Cloudflare Worker PAT proxy',
    ],
    keyCapabilities: [
      'Strict 1500+ ELO + 6 clean matches unlock preventing low-quality spam submissions',
      '5-Pillar Problem Engine: Similarity Block, Red-Team Attack, SymPy Veritas, ELO Calibrator, Legal Transfer',
      'Schema v1.2 JSON authoring aligned with github.com/Arithmo-Edge/JSON-Converter',
      'Co-Founders’ 5×4 Private Golden Vault (5 Arenas × 4 Expert Segments × 10-problem sets)',
    ],
    subsystems: [
      {
        name: 'Pillar 1–2: PlagioGuard & RedTeam',
        scope: '>75% Similarity Block',
        detail:
          'Rejects cloned AoPS/shortlist problems automatically while red-teaming drafts for small-case degeneracy (p=2, n=0) and LLM bypasses.',
      },
      {
        name: 'Pillar 3–4: SymPyVeritas & Calibrator',
        scope: 'Symbolic Proof & ELO Fit',
        detail:
          'Executes deterministic algebraic/numeric checks and calibrates difficulty placement across General and Segment 1–4 Expert tiers.',
      },
      {
        name: 'Co-Founders’ 5×4 Golden Vault',
        scope: 'Schema v1.2 · Zero Live Tags',
        detail:
          'Private repository co-authored by Rayaan Tasnim & Jalees Habib storing hidden-tag Expert sets served exclusively through Cloudflare Worker proxy.',
      },
    ],
    relatedDocPage: {
      href: 'socials-forge.html',
      label: 'Inspect 5-Pillar Forge & Golden Vault JSON',
    },
  },
  {
    id: 'socials',
    indexNum: '11',
    category: 'platform',
    categoryLabel: 'Scholarly Publishing & Appeals',
    tag: '11 · Subsite #11',
    shortTitle: 'Arithmo Socials',
    roleSummary: 'KaTeX Proof Blogs (+5 ELO), 2000+ Expert Q&A, Guidebooks & 7-Day Forensic Appeals',
    displayUrl: 'arithmo-edge.github.io/socials/',
    fullUrl: 'https://arithmo-edge.github.io/socials/',
    title: 'Subsite #11: Arithmo Socials',
    titleHeader: 'Subsite #11: Arithmo Socials',
    desc: 'KaTeX topic blogs, AI-curated Blog-to-Lab (+5 Contribution ELO), 2000+ ELO Expert Q&A, @handle DMs, and Forensic Appeal Portal (7-day post-ban access).',
    architectureIntro:
      'Arithmo Socials replaces noisy algorithmic social feeds with high-signal, KaTeX-rendered mathematical discourse. Articles are categorized strictly by arena and theorem focus so BlogScout AI can promote standout derivations into Blog-to-Lab training modules (+5 Contribution ELO), while write permissions on Expert Q&A threads remain gated at 2000+ ELO Sentinels. Socials also hosts the Dual Guidebooks and serves as the sole 7-day read/submit lifeline for penalized accounts inside the Forensic Appeal Portal.',
    access: '@handle Required · 7-Day Post-Ban Forensic Appeal Access',
    accentColor: '#22D3EE',
    themeLabel: '#22D3EE Discourse Cyan',
    schedule: 'Continuous Scholarly Stream · 7-Day Post-Ban Appeal SLA',
    eloTracks: 'Contribution ELO (+5 Blog-to-Lab · +2 Verified Guidebook Notes)',
    aiSecurityStack: 'BlogScout, ForumModerator, GuideCurator, AppealTriage',
    sdkSyncHooks: [
      'Enforces 2000+ Arena ELO write-gate on Expert Q&A answers while keeping reads open',
      'Grants +5 Contribution ELO on Blog-to-Lab promotion & +2 on Guidebook notes',
      'Maintains 7-day read-only Appeal Portal session access for suspended @handles',
      'Suppresses live round solution spoilers via ForumModerator during active contest windows',
    ],
    keyCapabilities: [
      'Topic-segmented KaTeX mathematical exposition blogs with AI-curated Blog-to-Lab promotion',
      'Strictly gated 2000+ ELO Expert Q&A forum moderated by ForumModerator & ProofGrader AI',
      'Dual Guidebooks: Free Community Guidebook & $14.99/mo Academy Guidebook (Free on Supreme+)',
      'Direct @handle peer messaging + 4-Step Forensic Appeal Portal (5-min Live Skill Audit path)',
    ],
    subsystems: [
      {
        name: 'Blog-to-Lab Promotion Pipeline',
        scope: '+5 Contribution ELO',
        detail:
          'Likes never buy rank—only original derivations audited by BlogScout AI and Problem Architects convert into interactive Labs.',
      },
      {
        name: '2000+ ELO Expert Q&A Gate',
        scope: 'Universal Read · Sentinel Write',
        detail:
          'Allows every student to study proof methodology while restricting authoritative responses to verified 2000+ ELO Sentinels.',
      },
      {
        name: 'Dual Community & Academy Guidebooks',
        scope: 'GuideCurator Verified (+2 ELO)',
        detail:
          'Verified theorem notes earn +2 personal Contribution ELO; approved Academy contributions publish across all institutions globally.',
      },
      {
        name: 'Forensic Appeal Portal',
        scope: '7-Day Post-Ban Access',
        detail:
          'Permits flagged contenders to inspect evidence packets and complete a monitored 5-minute Chief Arbiter Live Skill Audit.',
      },
    ],
    relatedDocPage: {
      href: 'socials-forge.html',
      label: 'Read Socials, Expert Q&A & Guidebook Docs',
    },
  },
  {
    id: 'hq',
    indexNum: '12',
    category: 'core',
    categoryLabel: 'Constitutional Command Portal',
    tag: '12 · Subsite #12',
    shortTitle: 'Headquarters Core',
    roleSummary: 'HQ-Only War-Room · 5-Tier Monotonic Ladder, Strict Chronology & Supreme HQ AI',
    displayUrl: 'arithmo-edge.github.io/hq-core/',
    fullUrl: 'https://arithmo-edge.github.io/hq-core/',
    title: 'Subsite #12: Arithmo Edge: Headquarters Core',
    titleHeader: 'Subsite #12: Arithmo Edge: Headquarters Core',
    desc: 'HQ-only command portal with war-room chat, 5-Tier Monotonic Headquarters escalation, and Supreme Headquarters AI accessible ONLY to Prime Sovereign & Chief Arbiter.',
    architectureIntro:
      'Headquarters Core is a completely isolated operational portal inaccessible to general traffic, subscriptions, or donors. Authority follows the 5-Tier Monotonic HQ ELO Ladder—Core Sentinel (100+), Problem Architect (300+), Round Coordinator (500+), Chief Arbiter (750+), and Prime Sovereign (1000+ Top 3)—protected by Strict Positional Chronology and dual Prime Sovereign Certificate endorsement so authority can never be purchased or bypassed.',
    access: 'HQ ELO 100+ Only · Headquarters AI Restricted to Chief Arbiter & Prime Sovereign',
    accentColor: '#F43F5E',
    themeLabel: '#F43F5E Sovereign Rose',
    schedule: '24/7 Operations War-Room · 4-Stage Total+1 Audit & Supreme Appeals',
    eloTracks: 'Monotonic HQ ELO (100 -> 300 -> 500 -> 750 -> 1000+ Top 3)',
    aiSecurityStack: 'Headquarters AI (Supreme Overlord), HQStrategist, BanAudit, AppealTriage',
    sdkSyncHooks: [
      'Hard rejects non-HQ tokens at edge route guard before bundle hydration',
      'Restricts Supreme Headquarters AI endpoint exclusively to 750+ Arbiter / 1000+ Sovereign',
      'Enforces Tier 4/5 ratification on Sunday Mega Total + 1 audits & Prime Sovereign Supreme Appeals',
      'Tracks officer ruling accuracy — negligent HQ officers lose HQ ELO, drop Tier, or face expulsion',
    ],
    keyCapabilities: [
      'Strict 3-Gate Induction: +200 Contribution ELO + 6 Clean Matches + Prime Sovereign Certificate',
      'HQ Competitor Privilege: Full rated public competing in all conflict-free rounds',
      '4-Stage Sunday Mega Audit (Gemini AI -> Human -> Tier 4/5 Ratification) & Total + 1 Backup Rule',
      '12h Dual-Track Supreme Appeal (2 officers Tiers 1–3, 1 for 4–5; Tier 5 Prime Sovereign final)',
    ],
    subsystems: [
      {
        name: '5-Tier Monotonic HQ Ladder',
        scope: 'Core Sentinel to Prime Sovereign',
        detail:
          'Maps clear authority levels (triage -> Forge auditing -> 5-Min Contract round ops -> forensic arbitration -> final Prime Sovereign stewardship).',
      },
      {
        name: 'Supreme Appeal & Officer Accountability',
        scope: '12h Dual-Track · Tier 5 Finality',
        detail:
          'Tier 5 Prime Sovereign decisions are final; Tiers 1–4 are appealable to Prime Sovereigns, and negligent HQ officers lose HQ ELO, drop Tier, or face permanent expulsion.',
      },
      {
        name: 'Supreme Headquarters AI',
        scope: '750+ Arbiter & Sovereign Only',
        detail:
          'Synthesizes cross-round MBTS anomalies, reserves balance, and systemic QPRT-4 telemetry inside the command console.',
      },
    ],
    relatedDocPage: {
      href: 'governance.html',
      label: 'Explore 5-Tier HQ Ladder & Induction Charter',
    },
  },
  {
    id: 'database',
    indexNum: '13',
    category: 'competition',
    categoryLabel: 'Global Archive & Editorial Vault',
    tag: '13 · Subsite #13 (14th Site)',
    shortTitle: 'Arithmo Database',
    roleSummary: 'Launches Post #1–#12 · Historical Contests, Internal Academy Rounds & AI Editorials',
    displayUrl: 'arithmo-edge.github.io/arithmo-database/',
    fullUrl: 'https://arithmo-edge.github.io/arithmo-database/',
    title: 'Subsite #13 (14th Website): Arithmo Database',
    titleHeader: 'Subsite #13 (14th Website): Arithmo Database',
    desc: 'Launches after Subsites #1–#12. Houses all past Arithmo contests across the 5 Core Arenas, internal Academy rounds, world Olympiad archives (IMO, Putnam, RMM, BMO, BdMO), and AI-Generated Step-by-Step Editorials.',
    architectureIntro:
      'Deployed intentionally as the 14th and final portal once Subsites #1–#12 reach full production, Arithmo Database serves as the permanent Olympiad knowledge library of the federation. It unlocks all hidden topic tags after live contests close, indexes historical IMO, Putnam, RMM, BMO, BdMO problems alongside concluded Arithmo rounds and internal Academy contests, and pairs every item with AI-Generated Step-by-Step Editorials and Virtual Gym replay hooks.',
    access: 'Launches Post Subsites #1–#12 · Full Archive + AI Step-by-Step Editorials',
    accentColor: '#10B981',
    themeLabel: '#10B981 Archive Emerald',
    schedule: 'Phase II Rollout Post-#1–#12 · Continuous Post-Contest Indexing',
    eloTracks: 'Unrated Practice & Virtual Gym #/Virtual Replay (Tags Unlocked)',
    aiSecurityStack: 'ArchiveSynthesizer, WeaknessTargetedGen AI, SymPyVeritas, GuideCurator',
    sdkSyncHooks: [
      'Re-attaches stripped #topic tags cleanly once live contest windows close',
      'Serves Read-Shield precompiled static JSON indexes for instant multi-arena search',
      'Ingests internal Academy contests from Subsite #9 alongside concluded Arena rounds',
      'Feeds user Mistake Deck & WeaknessTargetedGen AI spaced-repetition drills',
    ],
    keyCapabilities: [
      'Complete historical Arithmo round & Internal Academy catalog across all 5 Core Arenas',
      'World Olympiad repositories covering IMO, Putnam, RMM, BMO, and BdMO archives',
      'AI-Generated Step-by-Step Editorials with verified lemma intuitions & alternate proofs',
      'Unlocked topic-tag search, difficulty filtering, offline PWA caching & Mistake Deck export',
    ],
    subsystems: [
      {
        name: '5-Arena & Academy Historical Vault',
        scope: 'Post-Contest Tag Unlock',
        detail:
          'Indexes concluded Mon–Thu, Friday Flagship, Saturday Championship, Periodic Sunday Mega, and Internal Academy sets (<3 quorum sets remain permanently sealed).',
      },
      {
        name: 'World Olympiad Compendium',
        scope: 'IMO · Putnam · RMM · BMO · BdMO',
        detail:
          'Standardizes classic international and national Olympiad archives into searchable Schema v1.2 KaTeX records.',
      },
      {
        name: 'AI Step-by-Step Editorial Engine',
        scope: 'Intuition -> Lemma -> Proof',
        detail:
          'Walks learners through motivation, dead-end warnings, and formal SymPy-checked steps on every unrated and archived problem.',
      },
    ],
    relatedDocPage: {
      href: 'roadmap.html',
      label: 'Inspect Database Evolution & Platform Roadmap',
    },
  },
];

export const GOLDEN_VAULT_SAMPLES: Record<ArenaKey, {path: string; json: string; label: string}> = {
  nt: {
    label: 'Number Theory',
    path: 'Arithmo-Edge-Golden-Vault/Number_Theory/Segment_4_Apex/set_001.json',
    json: JSON.stringify(
      {
        schema_version: '1.2',
        ecosystem: 'Arithmo-Edge',
        mode: 'Expert',
        segment: 'Segment_4_Apex',
        set_id: '001',
        hub: 'Number Theory',
        tags_visibility: 'unrated_practice_only',
        hidden_during_live_contest: true,
        problem_count: 10,
        problems: [
          {
            q_index: 1,
            statement_plain: 'Find all primes p such that p^2 + 2^p is prime.',
            statement_latex: 'Find all primes $p$ such that $p^2 + 2^p$ is prime.',
            tags: ['Modular Arithmetic', 'Parity', 'LTE'],
            answer: 'p = 3',
          },
        ],
      },
      null,
      2
    ),
  },
  alg: {
    label: 'Algebra',
    path: 'Arithmo-Edge-Golden-Vault/Algebra/Segment_3_Master/set_002.json',
    json: JSON.stringify(
      {
        schema_version: '1.2',
        ecosystem: 'Arithmo-Edge',
        mode: 'Expert',
        segment: 'Segment_3_Master',
        set_id: '002',
        hub: 'Algebra',
        tags_visibility: 'unrated_practice_only',
        hidden_during_live_contest: true,
        problem_count: 10,
        problems: [
          {
            q_index: 1,
            statement_plain:
              'Find all functions f: R -> R satisfying f(x^2 + f(y)) = y + f(x)^2.',
            statement_latex:
              'Find all functions $f: \\mathbb{R} \\to \\mathbb{R}$ satisfying $f(x^2 + f(y)) = y + (f(x))^2$.',
            tags: ['Functional Equations', 'Injectivity', 'Fixed Points'],
            answer: 'f(x) = x',
          },
        ],
      },
      null,
      2
    ),
  },
  geo: {
    label: 'Geometry',
    path: 'Arithmo-Edge-Golden-Vault/Geometry/Segment_4_Apex/set_001.json',
    json: JSON.stringify(
      {
        schema_version: '1.2',
        ecosystem: 'Arithmo-Edge',
        mode: 'Expert',
        segment: 'Segment_4_Apex',
        set_id: '001',
        hub: 'Geometry',
        tags_visibility: 'unrated_practice_only',
        hidden_during_live_contest: true,
        problem_count: 10,
        problems: [
          {
            q_index: 1,
            statement_plain:
              'In acute triangle ABC, let H be the orthocenter and O the circumcenter. If angle AHB = 2*angle AOB, find angle ACB in degrees.',
            statement_latex:
              'In acute $\\triangle ABC$, let $H$ be the orthocenter and $O$ the circumcenter. If $\\angle AHB = 2\\angle AOB$, find $\\angle ACB$.',
            tags: ['Orthocenter', 'Circumcircle', 'Angle Chasing'],
            answer: '45 degrees',
          },
        ],
      },
      null,
      2
    ),
  },
  comb: {
    label: 'Combinatorics',
    path: 'Arithmo-Edge-Golden-Vault/Combinatorics_and_Permutation/Segment_2_Vanguard/set_003.json',
    json: JSON.stringify(
      {
        schema_version: '1.2',
        ecosystem: 'Arithmo-Edge',
        mode: 'Expert',
        segment: 'Segment_2_Vanguard',
        set_id: '003',
        hub: 'Combinatorics & Permutation',
        tags_visibility: 'unrated_practice_only',
        hidden_during_live_contest: true,
        problem_count: 10,
        problems: [
          {
            q_index: 1,
            statement_plain:
              'Determine the minimum number of subsets of size 3 needed from {1..7} so every pair appears in at least one subset.',
            statement_latex:
              'Find the minimum number of $3$-element subsets of $\\{1,2,\\dots,7\\}$ covering all pairs.',
            tags: ['Fano Plane', 'Block Designs', 'Pigeonhole'],
            answer: '7',
          },
        ],
      },
      null,
      2
    ),
  },
  mixed: {
    label: 'Mixed Olympiad',
    path: 'Arithmo-Edge-Golden-Vault/Mixed_Mathematical_Olympiad/Segment_4_Apex/set_001.json',
    json: JSON.stringify(
      {
        schema_version: '1.2',
        ecosystem: 'Arithmo-Edge',
        mode: 'Expert',
        segment: 'Segment_4_Apex',
        set_id: '001',
        hub: 'Mixed Mathematical Olympiad',
        tags_visibility: 'unrated_practice_only',
        hidden_during_live_contest: true,
        problem_count: 10,
        problems: [
          {
            q_index: 1,
            statement_plain:
              'Let a, b be positive integers with (a^2 + b^2) divisible by ab + 1. Evaluate (a^2 + b^2)/(ab + 1) when gcd(a, b) = 1 and a = 2, b = 8.',
            statement_latex:
              'Let $a,b \\in \\mathbb{Z}^+$ satisfy $(ab+1) \\mid (a^2+b^2)$. Compute $\\frac{a^2+b^2}{ab+1}$ for $(a,b) = (2,8)$.',
            tags: ['Vieta Jumping', 'Mixed Synthesis', 'Diophantine'],
            answer: '4',
          },
        ],
      },
      null,
      2
    ),
  },
};

export interface AiEngineEntry {
  group: 'public' | 'foundation' | 'guardians' | 'forge' | 'deterrence' | 'supreme';
  badge: string;
  name: string;
  desc: string;
  borderClass: string;
  badgeClass: string;
}

export const AI_ENGINES_42: AiEngineEntry[] = [
  // Group 1: 2 Public Mentor AIs
  {
    group: 'public',
    badge: 'Public Mentor AI · 01/02 · Subsite #8',
    name: 'Arithmo Personal AI',
    desc: 'Individual Socratic mathematics mentor on Subsite #8 offering guided discovery, post-contest upsolving, and AES-256 Soft-Pinch habit nudges with strict live-contest lockout.',
    borderClass: 'border-violet-400/25',
    badgeClass: 'text-violet-300',
  },
  {
    group: 'public',
    badge: 'Public Mentor AI · 02/02 · Subsite #9',
    name: 'Arithmo Guild AI',
    desc: 'Institutional cohort tutor on Subsite #9 supporting Academy Edu Labs, syllabus drills, Fastest First-Solve Lockout clashes, and Dual-Layer Academy ELO preparation.',
    borderClass: 'border-violet-400/25',
    badgeClass: 'text-violet-300',
  },
  // Group 2: 2 Foundation Hybrid Models
  {
    group: 'foundation',
    badge: 'Foundation Hybrid Model · 01/02',
    name: 'Google Gemini (Pro & Flash)',
    desc: 'Dual-tier neural backbone combining Gemini Pro deep proof synthesis with low-latency Gemini Flash Socratic routing behind Cloudflare Workers.',
    borderClass: 'border-sky-400/25',
    badgeClass: 'text-sky-300',
  },
  {
    group: 'foundation',
    badge: 'Foundation Hybrid Model · 02/02',
    name: 'Qwen-Math (+ Python/SymPy Sandbox)',
    desc: 'Competition mathematics specialist model paired directly with an isolated Python / SymPy symbolic execution sandbox for deterministic math verification.',
    borderClass: 'border-sky-400/25',
    badgeClass: 'text-sky-300',
  },
  // Group 3: 24 QPRT-4 Guardians
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 01/24',
    name: 'PlagioGuard',
    desc: 'Scans Forge drafts and live proof submissions against AoPS and historical corpora, blocking >75% similarity contamination.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 02/24',
    name: 'AxiomCheck',
    desc: 'Verifies mathematical consistency, domain constraints, and boundary conditions before any problem or proof enters scoring.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 03/24',
    name: 'PulseWatcher',
    desc: 'Monitors real-time keystroke cadence, focus switches, and Module 7 telemetry streams during live rated rounds.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 04/24',
    name: 'NightWarden',
    desc: 'Runs continuous off-peak integrity sweeps, cross-round anomaly correlation, and silent overnight queue audits.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 05/24',
    name: 'GridShield',
    desc: 'Hardens Cloudflare Worker edge proxies against DDoS bursts, payload tampering, and malformed KaTeX/DOM injections.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 06/24',
    name: 'ChronoVault',
    desc: 'Locks server-signed SHA-256 submission timestamps, pauses Expert timers automatically during photo upload, and supports post-contest SymPy Global Rejudges.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 07/24',
    name: 'AppealTriage',
    desc: 'Assembles evidence packets and routes contestant anti-cheat disputes through the 4-Step Forensic Appeal pipeline.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 08/24',
    name: 'HonestyScore',
    desc: "Maintains each participant's longitudinal trust index across clean matches, Module 7 checks, and 11-Flag thresholds.",
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 09/24',
    name: 'CollusionHunter',
    desc: 'Detects coordinated solution sharing, synchronized 2–10 player Arena Duel win-trading, and multi-account boosting rings.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 10/24',
    name: 'ResellerShield',
    desc: 'Enforces the 5-Layer Anti-Reselling Shield across Academy rosters by auditing seat transfers, device churn, and IP dispersion.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 11/24',
    name: 'BanAudit',
    desc: 'Reviews permanent disqualifications, ELO rollbacks, and 4-Signal Alt Neutralization evidence before immutable ledger commits.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 12/24',
    name: 'GuideCurator',
    desc: 'Curates verified Community & Institutional Guidebooks and awards +2 Contribution ELO for accepted mathematical tips.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 13/24',
    name: 'SuggestionMiner',
    desc: 'Clusters student feedback, feature proposals, and post-contest errata signals into prioritized Headquarters action queues.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 14/24',
    name: 'BlogScout',
    desc: 'Evaluates community KaTeX articles on Arithmo Socials for originality and promotes standout posts via Blog-to-Lab (+5 ELO).',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 15/24',
    name: 'ForumModerator',
    desc: 'Protects signal-to-noise on 2000+ Expert Q&A threads and suppresses spam, spoilers during active windows, and abuse.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 16/24',
    name: 'ProofGrader',
    desc: 'Evaluates Drag-and-Drop LaTeX proofs on an Olympiad rubric alongside Gemini + 42-Node AI for instant Find the Flaw verdicts (+5 to +20 pts hack; -5 hacker -> +5 victim across 6h hack + 6h grading = T+12h).',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 17/24',
    name: 'TagArchitect',
    desc: 'Enforces the Zero-Fragmentation Olympiad Tag policy across the 5 Core Arenas and Schema v1.2 problem metadata.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 18/24',
    name: 'AcademyKYB',
    desc: 'Verifies institutional Know-Your-Business credentials and manages Dual-Handle routing plus the 20th ELO System — Dual-Layer Academy ELO (Group + Member ELO) across 3 divisions (≤5499, ≤8999, Unlimited) and internal DB #13 exports.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 19/24',
    name: 'BatchRadar',
    desc: 'Diagnoses cohort-wide conceptual gaps across 100 to 2,000+ Academy student rosters for mentor intervention.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 20/24',
    name: 'TokenMeter',
    desc: 'Governs fair Semantic Token billing: 0 tokens for greetings, -1 for duplicate clarifications, -N for multi-queries, and -2x for Hybrid mode.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 21/24',
    name: 'WalletLedger',
    desc: 'Reconciles Arithmo Wallet +10% top-up bonuses, Pay-As-You-Go packs, and Academy billing transactions atomically.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 22/24',
    name: 'ShadowBot',
    desc: 'Neutralizes suspected bot scripts and 11-Flag Blackhole accounts inside silent shadow-graded sandboxes without tipping off cheaters.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 23/24',
    name: 'HQStrategist',
    desc: 'Assists Headquarters operations with Mon–Thu / Fri Flagship / Sat Special / Periodic Sunday Mega scheduling, Total + 1 audits, and Supreme Appeal triage.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  {
    group: 'guardians',
    badge: 'QPRT-4 Guardian · 24/24',
    name: 'ComplianceGuard AI',
    desc: 'Enforces the 14-Point Legal Shield, COPPA/GDPR-K underage data minimization, and 24-hour Zero-PII Data Lake scrubbing.',
    borderClass: 'border-cyan-400/25',
    badgeClass: 'text-cyan-300',
  },
  // Group 4: 12 Question-Forge & Anti-LLM Agents
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 01/12',
    name: 'GoldenVault Miner',
    desc: "Ingests the Co-Founders' private 5×4 Golden Vault via Read-Only GitHub PAT & Cloudflare Worker Proxy to serve Schema v1.2 sets.",
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 02/12',
    name: 'ArchiveSynthesizer',
    desc: 'Extracts structural problem motifs from public Olympiad archives to seed contamination-free original authoring templates.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 03/12',
    name: 'TheoremFusion',
    desc: 'Composes multi-domain Olympiad lemmas across Number Theory, Algebra, Geometry, and Combinatorics for Mixed rounds.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 04/12',
    name: 'AdversarialRedTeam AI',
    desc: 'Attacks draft Forge statements for edge cases (e.g., p=2, n=0, degenerate geometry) and tests resistance against frontier LLMs.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 05/12',
    name: 'IntuitionForge AI',
    desc: 'Designs problems prioritizing genuine human mathematical insight over brute-force algebraic expansion or pattern memorization.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 06/12',
    name: 'LogicMutator',
    desc: 'Produces clean parametric problem mutations and 30-second emergency reserve hot-swaps during live contest disruptions.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 07/12',
    name: 'TrapWeaver',
    desc: 'Embeds anti-LLM structural traps and eliminates accidental computational shortcuts or bashable small-modulus leaks.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 08/12',
    name: 'SymPyVeritas',
    desc: 'Runs deterministic Python/SymPy proof and answer-key verification on Forge Total + 1 candidates and post-contest global rejudges.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 09/12',
    name: 'DifficultyCalibrator',
    desc: 'Calibrates 5-problem difficulty curves and expected solve latencies against the 0–3000+ segmented ELO ladder.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 10/12',
    name: 'QuantumShuffler',
    desc: 'Randomizes isomorphic variable bindings and symbolic presentation order per session to thwart copy-paste lookup.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 11/12',
    name: 'TelemetryReshaper',
    desc: 'Adapts problem phrasing and interactive GeoGebra/LaTeX scaffolding without altering mathematical equivalence.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  {
    group: 'forge',
    badge: 'Question-Forge & Anti-LLM · 12/12',
    name: 'WeaknessTargetedGen AI',
    desc: 'Synthesizes unrated practice sets targeting individual or cohort Arena tag weaknesses without contaminating rated pools.',
    borderClass: 'border-emerald-400/25',
    badgeClass: 'text-emerald-300',
  },
  // Group 5: 1 Psychological Deterrence Agent
  {
    group: 'deterrence',
    badge: 'Psychological Deterrence Agent · 01/01',
    name: 'Arithmo Alert AI',
    desc: 'Issues AES-256 encrypted soft-pinch warnings—nudging focus and organic LaTeX habits without exposing internal anti-cheat logic.',
    borderClass: 'border-amber-400/35',
    badgeClass: 'text-amber-300',
  },
  // Group 6: 1 Supreme Command Overlord AI
  {
    group: 'supreme',
    badge: 'Supreme Command Overlord AI · 01/01 · Subsite #12',
    name: 'Headquarters AI',
    desc: 'Root ecosystem command authority on Subsite #12, strictly exclusive to 750+ Chief Arbiters and 1000+ Prime Sovereigns.',
    borderClass: 'border-rose-400/35',
    badgeClass: 'text-rose-300',
  },
];

/* Deterministic Client-Side Math Engine (Miller-Rabin + Brent-Pollard's Rho) */
function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) result = (result * b) % mod;
    e >>= 1n;
    b = (b * b) % mod;
  }
  return result;
}

export function isMillerRabinPrime(n: bigint): boolean {
  if (n < 2n) return false;
  const small = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
  for (const p of small) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
  let d = n - 1n;
  let s = 0n;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    s += 1n;
  }
  for (const a of [2n, 325n, 9375n, 28178n, 450775n, 9780504n, 1795265022n]) {
    if (a % n === 0n) continue;
    let x = modPow(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let composite = true;
    for (let r = 1n; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        composite = false;
        break;
      }
    }
    if (composite) return false;
  }
  return true;
}

function gcdBig(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

function brentPollardRho(n: bigint): bigint {
  if (n % 2n === 0n) return 2n;
  let c = 1n;
  while (true) {
    let y = 2n;
    let r = 1n;
    let q = 1n;
    let g = 1n;
    let x = 2n;
    let ys = 2n;
    const f = (v: bigint) => (v * v + c) % n;
    while (g === 1n) {
      x = y;
      for (let i = 0n; i < r; i++) y = f(y);
      let k = 0n;
      while (k < r && g === 1n) {
        ys = y;
        const lim = r - k < 64n ? r - k : 64n;
        for (let i = 0n; i < lim; i++) {
          y = f(y);
          const diff = x > y ? x - y : y - x;
          q = (q * diff) % n;
        }
        g = gcdBig(q, n);
        k += 64n;
      }
      r <<= 1n;
    }
    if (g === n) {
      do {
        ys = f(ys);
        const diff = x > ys ? x - ys : ys - x;
        g = gcdBig(diff, n);
      } while (g === 1n);
    }
    if (g !== n) return g;
    c += 1n;
  }
}

export function factorizeBigInt(n: bigint): bigint[] {
  const factors: bigint[] = [];
  function rec(v: bigint) {
    if (v <= 1n) return;
    if (isMillerRabinPrime(v)) {
      factors.push(v);
      return;
    }
    const d = brentPollardRho(v);
    rec(d);
    rec(v / d);
  }
  rec(n);
  return factors.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

export interface ShadowBotPersona {
  tierNum: number;
  name: string;
  minElo: number;
  maxElo: number;
  exampleElo: number;
  style: string;
  telemetryProfile: string;
  accentColor: string;
}

export const SHADOW_BOT_PERSONAS: ShadowBotPersona[] = [
  {
    tierNum: 1,
    name: 'Spark',
    minElo: 0,
    maxElo: 499,
    exampleElo: 380,
    style: 'Foundational arithmetic & modular residue warmup',
    telemetryProfile: '42s avg solve cadence · gentle pacing',
    accentColor: '#94A3B8',
  },
  {
    tierNum: 2,
    name: 'Novice',
    minElo: 500,
    maxElo: 899,
    exampleElo: 740,
    style: 'Introductory number patterns, linear systems & angle chasing',
    telemetryProfile: '36s avg solve cadence · clean step checks',
    accentColor: '#38BDF8',
  },
  {
    tierNum: 3,
    name: 'Scout',
    minElo: 900,
    maxElo: 1199,
    exampleElo: 1080,
    style: 'Binomial identities, chord geometry & modular orders',
    telemetryProfile: '31s avg solve cadence · steady tempo',
    accentColor: '#22D3EE',
  },
  {
    tierNum: 4,
    name: 'Tactician',
    minElo: 1200,
    maxElo: 1399,
    exampleElo: 1310,
    style: 'Pigeonhole bounds, cevian ratios & polynomial roots',
    telemetryProfile: '27s avg solve cadence · trap-aware',
    accentColor: '#10B981',
  },
  {
    tierNum: 5,
    name: 'Striker',
    minElo: 1400,
    maxElo: 1599,
    exampleElo: 1520,
    style: 'Cyclic quadrilaterals, AM-GM equality cases & CRT',
    telemetryProfile: '23s avg solve cadence · rapid finish',
    accentColor: '#34D399',
  },
  {
    tierNum: 6,
    name: 'Strategist',
    minElo: 1600,
    maxElo: 1799,
    exampleElo: 1715,
    style: 'Radical axes, recurrences & extremal set arguments',
    telemetryProfile: '20s avg solve cadence · multi-lemma chains',
    accentColor: '#A78BFA',
  },
  {
    tierNum: 7,
    name: 'Vector',
    minElo: 1800,
    maxElo: 1999,
    exampleElo: 1905,
    style: 'Homothety, functional equations & bipartite matchings',
    telemetryProfile: '18s avg solve cadence · zero-error edge cases',
    accentColor: '#8B5CF6',
  },
  {
    tierNum: 8,
    name: 'Sentinel',
    minElo: 2000,
    maxElo: 2199,
    exampleElo: 2110,
    style: 'Circle inversion, Cauchy-Schwarz & generating functions',
    telemetryProfile: '15s avg solve cadence · Sentinel peer grade',
    accentColor: '#F59E0B',
  },
  {
    tierNum: 9,
    name: 'Overlord',
    minElo: 2200,
    maxElo: 2399,
    exampleElo: 2315,
    style: 'Vieta jumping, barycentric coordinates & Ramsey bounds',
    telemetryProfile: '13s avg solve cadence · ruthless counterexamples',
    accentColor: '#FB923C',
  },
  {
    tierNum: 10,
    name: 'Archon',
    minElo: 2400,
    maxElo: 2699,
    exampleElo: 2560,
    style: 'Projective harmonic bundles, Galois roots & Dirichlet orders',
    telemetryProfile: '11s avg solve cadence · IMO Gold simulation',
    accentColor: '#F43F5E',
  },
  {
    tierNum: 11,
    name: 'Vanguard',
    minElo: 2700,
    maxElo: 2999,
    exampleElo: 2885,
    style: 'Mixtilinear inversion, Turán extremal & Riemann bounds',
    telemetryProfile: '9s avg solve cadence · e.g., 2885 · Vanguard BOT',
    accentColor: '#EC4899',
  },
  {
    tierNum: 12,
    name: 'Apex',
    minElo: 3000,
    maxElo: 3600,
    exampleElo: 3140,
    style: 'Omni-Olympiad synthesis, Putnam/RMM Gold ceiling calibration',
    telemetryProfile: '7s avg solve cadence · 3000+ · Apex BOT',
    accentColor: '#00F0FF',
  },
];

export function resolveShadowBotPersona(elo: number): ShadowBotPersona {
  return (
    SHADOW_BOT_PERSONAS.find((b) => elo >= b.minElo && elo <= b.maxElo) ??
    SHADOW_BOT_PERSONAS[SHADOW_BOT_PERSONAS.length - 1]
  );
}

export interface ShadowBotPack {
  id: string;
  name: string;
  price: number;
  quotaUnit: string;
  summary: string;
  perks: string[];
  accent: string;
}

export const SHADOW_BOT_PACKS: ShadowBotPack[] = [
  {
    id: 'shadow-sparring-10',
    name: 'Shadow Sparring 10-Pack',
    price: 0.99,
    quotaUnit: '10 Gauntlet Entries',
    summary: '10 permanent non-expiring Shadow Bot Gauntlet entries across all 5 Core Arenas.',
    perks: ['10 Gauntlet duels (zero expiration)', 'Supports Rated ≥ User ELO or Unrated sparring', 'Full post-match SymPy step log'],
    accent: '#00F0FF',
  },
  {
    id: '24h-unlimited-shadow',
    name: '24h Unlimited Shadow Pass',
    price: 1.99,
    quotaUnit: '24 Hours Unlimited',
    summary: '24 hours of unrestricted Shadow Bot Gauntlet runs with zero daily or hourly cap.',
    perks: ['Unlimited Shadow Bot runs for 24h', 'Instant slider sweep across 0–3200+ personas', 'Auto-exports misses to Mistake Deck'],
    accent: '#8B5CF6',
  },
  {
    id: '7d-unbounded-calibration',
    name: '7-Day Unbounded Calibration Key',
    price: 1.49,
    quotaUnit: '7 Days Unbounded',
    summary: 'Removes the ±200 ELO band restriction on Free/Plus tiers for 7 consecutive days.',
    perks: ['Unlocks 0–3200+ Unbounded ELO slider for 7 days', 'Challenge Vanguard (2885) & Apex (3000+) bots', 'Zero ELO risk on Unrated (< User ELO) runs'],
    accent: '#10B981',
  },
  {
    id: 'grandmaster-gauntlet-25',
    name: 'Grandmaster Gauntlet 25-Pack',
    price: 2.49,
    quotaUnit: '25 Gauntlet Entries',
    summary: '25 permanent high-volume gauntlet keys engineered for Olympiad pre-camp sprints.',
    perks: ['25 permanent Gauntlet entries', 'Unlocks multi-arena consecutive sparring', 'Compatible with @handle friend gifting'],
    accent: '#F59E0B',
  },
  {
    id: '72h-weekend-marathon',
    name: '72h Weekend Bot Marathon',
    price: 3.49,
    quotaUnit: '72 Hours Unlimited',
    summary: '72-hour continuous Shadow Bot endurance pass covering Friday Mixed through Sunday Mega prep.',
    perks: ['72 hours Unlimited Unbounded Gauntlet access', 'Includes 3x Arena Duel Telemetry Replay exports', 'Ideal for BdMO / IMO final weekend tuning'],
    accent: '#F43F5E',
  },
];

export interface EarlyBirdPerk {
  badge: string;
  title: string;
  allocation: string;
  detail: string;
  accentColor: string;
}

export const GENESIS_EARLY_BIRD_PERKS: EarlyBirdPerk[] = [
  {
    badge: 'Founding Singularity 50 · First 50 of 500 Wave',
    title: '3 Months FREE Singularity',
    allocation: 'Must complete ≥2 Rated Contests (≥2 solves each)',
    detail: 'First 50 qualified @handles inside the 500 Early-Bird wave who participate in at least 2 Rated contests with ≥2 successful solves in each unlock 3 months FREE Singularity ($12.99/mo value) + Founding Badge.',
    accentColor: '#F59E0B',
  },
  {
    badge: 'Pro 100 Cohort · Next 100 of 500 Wave',
    title: '3 Months FREE Pro',
    allocation: 'Must complete ≥2 Rated Contests (≥2 solves each)',
    detail: 'Next 100 qualified @handles inside the 500 Early-Bird wave who participate in at least 2 Rated contests with ≥2 successful solves in each unlock 3 months FREE Pro ($5.99/mo value) + Pioneer Badge.',
    accentColor: '#8B5CF6',
  },
  {
    badge: 'Genesis Wave 500 & First 5 Founding Academies',
    title: 'Plus Perks / 25% OFF Academies',
    allocation: 'Genesis Wave 500 + 5 KYB Academies',
    detail: 'Remaining Genesis Wave 500 entrants (up to handle #500 with ≥2 Rated contests & ≥2 solves each) unlock early Pioneer badges & perks; first 5 KYB-approved Founding Academies receive 25% OFF for 3 months.',
    accentColor: '#00F0FF',
  },
  {
    badge: 'Referral Milestone · Invite 3 Friends',
    title: '+$2.00 Arithmo Wallet Credit',
    allocation: 'Verified @handle Referrals',
    detail: 'When 3 invited friends verify Gmail SSO + complete ≥2 Rated contests (≥2 solves each), +$2.00 closed-loop Wallet Credit posts instantly without influencing ELO.',
    accentColor: '#10B981',
  },
];

export interface DecimalRolloutPhase {
  version: string;
  title: string;
  window: string;
  scope: string;
  deliverables: string[];
  accentColor: string;
}

export const DECIMAL_ROLLOUT_PHASES: DecimalRolloutPhase[] = [
  {
    version: 'V1.0 – V1.3',
    title: 'Mixed-First Genesis Core (#00 + #05), Progressive #01–#04 & Shadow Bots',
    window: 'Dec 16 – Dec 19, 2026',
    scope: 'V1.0 Active: Core (#00) + Mixed (#05) · Progressive #01–#04 + Standings (#7)',
    deliverables: [
      'V1.0 (Dec 16): Mixed-First Genesis Launch — Core Portal (#00) + Flagship Mixed Olympiad (#05) active Day-1 (TRK-05 Seed 200, TRK-10 Seed 0, TRK-15 Weighted Seed 60, TRK-16 Seed 300); #01–#04 hold Seed 60 continuity for progressive unlock',
      'V1.1 (Dec 17): 2–10p Arena Duels (#05 Live, #01–#04 progressive · 1–120 min, 15-min URL, 0 quota loss, Unrated default + mutual Rated)',
      'V1.2 (Dec 18): Shadow Bot Gauntlet (12 personas, 0–3200+) & Public Standings (Subsite #7 — 20-ELO System)',
      'V1.3 (Dec 19): Free Printable Guidebook (KaTeX renderer) and cross-site global notification bell',
    ],
    accentColor: '#00F0FF',
  },
  {
    version: 'V2.0 – V2.3',
    title: 'Live Contests, BdMO Warm-Ups, Find the Flaw & Socials',
    window: 'Dec 20 – Dec 24, 2026',
    scope: 'Subsite #6 Contests + BdMO Warm-Up + Subsites #11–#12',
    deliverables: [
      'V2.0 (Dec 20): Contest Portal (#6) — Mon–Thu / Fri Flagship / Sat Special / Periodic Sunday Mega & 5-Min Contract',
      'V2.1 (Dec 21): General (Overtime 1/2 + +30s + 3-Strike + T+3h) & Expert (2–5 subs, 10–50 pts, +1m, Photo Pause, Last-6, 5-Level Tie)',
      'V2.1–2.2 (Dec 21–22): BdMO Special Warm-Up (Primary 60m, Junior 75m, Sec 100m, HS 120m; Top 10 medals + certs) & 6h Find the Flaw + 6h grading (T+12h)',
      'V2.3 (Dec 24): Arithmo Socials (#11) + HQ Core (#12) w/ 12h Prime Sovereign Supreme Appeals & officer accountability',
    ],
    accentColor: '#8B5CF6',
  },
  {
    version: 'V3.0 – V3.3',
    title: 'Arithmo AI, Academy Arena, Forge & Wallet Checkout',
    window: 'Dec 26 – Dec 30, 2026',
    scope: 'Subsites #8–#10 + PWA + Mistake Deck',
    deliverables: [
      'V3.0 (Dec 26): Arithmo Personal AI (#8) dual-model selector & semantic metering + QPRT-4 & Alert AI Soft-Pinch',
      'V3.1 (Dec 27): Arithmo Academy Arena (#9) — 20th Dual-Layer Academy ELO, 3 Divisions, Fastest First-Solve Lockout & DB #13 feed',
      'V3.2 (Dec 29): Arithmo Forge (#10), Plus/Pro/Singularity, 8 Core + 5 Shadow Packs, 100% Wallet + 60s Grace Cancel',
      'V3.3 (Dec 30): Offline-First Installable PWA (Service Workers + IndexedDB) & AI Smart Mistake Deck (7-day)',
    ],
    accentColor: '#10B981',
  },
  {
    version: 'V4.0',
    title: 'Grand Singularity & Arithmo Database Launch',
    window: 'Dec 31, 2026 — 12:00 Midnight',
    scope: 'Countdown 00:00:00:00 · 14th Portal (#13) + World Cup',
    deliverables: [
      'Synchronized with global countdown hitting 00:00:00:00 at December 31, 2026 12:00 Midnight',
      'Unlocks 14th website Arithmo Database (Subsite #13) + IMO, Putnam, RMM, BMO, BdMO & Internal Academy archives',
      'Launches Periodic Sunday Mega (#01 Infinite Gauntlet 60m, Total+1 4-Stage Audit, 35% Championship ELO) & World Cup (128 → Final 4)',
      'Custom .com domain rollout joining permanent arithmo-edge.github.io infrastructure in 2 months',
    ],
    accentColor: '#F59E0B',
  },
];

export type RolloutSeriesId = 'all' | 'phase-0' | 'series-1' | 'series-2' | 'series-3' | 'series-4';

export interface RolloutStepItem {
  code: string;
  date: string;
  title: string;
  summary: string;
  highlights: string[];
  accentColor: string;
}

export interface RolloutSeriesBlock {
  id: Exclude<RolloutSeriesId, 'all'>;
  filterLabel: string;
  badge: string;
  title: string;
  dateRange: string;
  tagline: string;
  accentColor: string;
  steps: RolloutStepItem[];
}

export const DECIMAL_ROLLOUT_SERIES: RolloutSeriesBlock[] = [
  {
    id: 'phase-0',
    filterLabel: 'Phase 0: Core Build',
    badge: 'Phase 0',
    title: 'The 10-Day Core Build & Internal Audit',
    dateRange: 'Dec 6 – Dec 15, 2026',
    tagline: 'Foundational SDK, Unified Firebase, Zero-Actions Edge Workers & Golden Vault Architecture',
    accentColor: '#94A3B8',
    steps: [
      {
        code: 'Phase 0 · Sprint',
        date: 'Dec 6 – Dec 15, 2026',
        title: '10-Day Core Build & Internal Audit',
        summary:
          'Full-stack engineering sprint building Arithmo-Core-SDK, Unified Firebase (Auth + Firestore), Cloudflare Workers edge automation (Zero GitHub Actions), Core Portal (#00) + Flagship Mixed Olympiad (#05) for Dec 16 V1.0, progressive Subject Arenas (#01–#04), Contest Engine, and Co-Founders’ 5 × 4 Golden Question Bank Vault (Rayaan Tasnim & Jalees Habib).',
        highlights: [
          'Arithmo-Core-SDK & Unified Firebase (Auth + Firestore) cross-domain synchronization',
          'Cloudflare Workers edge automation (Zero GitHub Actions)',
          'Core Portal (#00) + Mixed Olympiad (#05) Day-1 verification & #01–#04 Seed 60 continuity',
          'Co-Founders’ 5 × 4 Golden Question Bank Vault authored by Rayaan Tasnim & Jalees Habib',
        ],
        accentColor: '#94A3B8',
      },
    ],
  },
  {
    id: 'series-1',
    filterLabel: 'Series 1: V1.0–V1.3',
    badge: 'Series 1',
    title: 'V1.0 – V1.3 — Mixed-First Genesis Core (#00 + #05), Progressive #01–#04 & Shadow Bots',
    dateRange: 'Dec 16 – Dec 19, 2026',
    tagline:
      'Day-1 Dec 16 launch of Core Portal (#00) & Flagship Mixed Olympiad (#05) activating TRK-05/10/15/16; progressive unlock of #01–#04 holding Seed 60 continuity alongside Duels & 12 Shadow Bots',
    accentColor: '#00F0FF',
    steps: [
      {
        code: 'V1.0',
        date: 'Dec 16, 2026 · Mixed-First Genesis Launch',
        title: 'Core Portal (#00) + Flagship Mixed Olympiad (#05) & Genesis Wave 500',
        summary:
          'Core Portal (#00) and Flagship Mixed Mathematical Olympiad (#05) go live Day-1 on Dec 16 (activating TRK-05 Seed 200, TRK-10 Seed 0, TRK-15 Weighted Seed 60, TRK-16 Seed 300), while single-domain Subject Arenas (#01–#04) hold Seed 60 baseline continuity (4 × 60 = 240 + 60 = 300) for progressive post-V1.0 unlock alongside First 500 Early-Bird Cohorts.',
        highlights: [
          'Day-1 Active Dec 16: Core Portal (#00) + Mixed Olympiad (#05) · TRK-05 (200), TRK-10 (0), TRK-15 (60), TRK-16 (300)',
          'Subject Arenas #01–#04 Progressive Unlock (Post-V1.0) preserving Seed 60 continuity for zero Track #16 rating jump',
          'Founding Singularity 50 (3 mos FREE) & Pro 100 (3 mos FREE) unlocked via ≥2 Rated contests (≥2 solves each)',
          'First 5 KYB Founding Academies (25% OFF 3 mos) + frictionless 60s guest sandbox & @handle onboarding',
        ],
        accentColor: '#00F0FF',
      },
      {
        code: 'V1.1',
        date: 'Dec 17, 2026',
        title: '2–10p Arena Duels & Direct Rival Challenges (#05 Live · #01–#04 Progressive)',
        summary:
          'Configurable 1, 5, 15, 30, 60, or 120-minute Arena Duels for 2 to 10 players live in Mixed Olympiad (#05) and rolling out across #01–#04 as each subject arena unlocks, pulling from an infinite unseen/AI stream (+5 to +50 pts, zero negative marks, 3-level tie-breaker) plus 15-min Rival URLs with zero quota loss.',
        highlights: [
          'Ranked Arena Duels & Direct Rivals: 1, 5, 15, 30, 60, or 120 min · 2 to 10 players',
          'Default Unrated mode with mutual-consent Rated option + infinite unseen/AI problem stream',
          '15-minute self-expiring Invite URLs returning zero quota loss on expiry',
        ],
        accentColor: '#00F0FF',
      },
      {
        code: 'V1.2',
        date: 'Dec 18, 2026',
        title: 'Shadow Bot Gauntlet & Public Standings (Subsite #7)',
        summary:
          'Shadow Bot Gauntlet (Spark through Vanguard & Apex BOT — 12 predefined personas + exact-ELO custom slider) and Public Standings (Subsite #7 — 20-ELO System Live Leaderboards).',
        highlights: [
          '12 canonical Bot Personas from Spark (0–499) through Vanguard (2700–2999) & Apex BOT (3000+)',
          'Exact-ELO custom slider for Rated (≥ User ELO) or mandatory Unrated (< User ELO) sparring',
          'Public Standings (Subsite #7) serving the complete 20-ELO System',
        ],
        accentColor: '#00F0FF',
      },
      {
        code: 'V1.3',
        date: 'Dec 19, 2026',
        title: 'Free Printable Guidebook & Global Notification Bell',
        summary:
          'Free Printable Guidebook powered by KaTeX renderer paired with the cross-site global notification bell across all portals.',
        highlights: [
          'Free Printable Guidebook (KaTeX math typesetting engine)',
          'Cross-site global notification bell syncing contest start alerts & status events',
        ],
        accentColor: '#00F0FF',
      },
    ],
  },
  {
    id: 'series-2',
    filterLabel: 'Series 2: V2.0–V2.3',
    badge: 'Series 2',
    title: 'V2.0 – V2.3 — Live Contests, BdMO Warm-Ups, Find the Flaw & Socials',
    dateRange: 'Dec 20 – Dec 24, 2026',
    tagline: 'Official contest engine, 5-Min Contract, BdMO Warm-Up Championship (Dec 21–22), 6h+6h Audits & Supreme Appeals',
    accentColor: '#8B5CF6',
    steps: [
      {
        code: 'V2.0',
        date: 'Dec 20, 2026',
        title: 'Contest Section Portal (Subsite #6)',
        summary:
          'Mon–Thu Codeforces-Div isolated rounds, guaranteed Friday Flagship Mixed Olympiad, Saturday Rest Day & Special Window, Periodic Sunday Mega, 5-Minute Pre-Contest Contract (1-min read rule for latecomers), and < 3 competitor quorum safeguard.',
        highlights: [
          'Canonical Weekly Schedule: Mon–Thu Div #01–#04, Fri Flagship #05, Sat Special, Periodic Sun Mega',
          '5-Minute Pre-Contest Contract (close T-5m) + 3-Strike (Gen) / 5-Strike (Exp) Tab Security',
          '< 3 competitor quorum safeguard keeping suspended sets un-leaked & penalty-free',
        ],
        accentColor: '#8B5CF6',
      },
      {
        code: 'V2.1',
        date: 'Dec 21, 2026',
        title: 'General Velocity (+30s/Overtime) & Expert (2–5 Subs / 10–50 pts / +1m)',
        summary:
          'General Mode (+10 numeric / +5 MCQ, 1 or 2 Overtime Attempts on wrong/skip, +30s server increment, T+3h Answer-Key Appeals & ELO rollout) alongside Expert 3-Column Dashboard (2–5 subs + Codeforces resubmission, 10–50 pts decay, +1m increment, Photo Upload pause, Rolling Last-6 watermark, 5-Level Tie-Breaker).',
        highlights: [
          'General Mode: Overtime Attempts (1 wrong / 2 skip), +30s increment & T+3h Answer-Key Appeals',
          'Expert Mode: 2–5 subs + Codeforces resubmission, 10–50 pts (100%/50%/1/3 decay) & +1m increment',
          'Automatic Photo Upload Clock Pause + Adaptive Rolling Last-6 watermark + 5-Level Tie-Breaker',
        ],
        accentColor: '#8B5CF6',
      },
      {
        code: 'V2.2',
        date: 'Dec 21 – Dec 22, 2026',
        title: 'BdMO Special Warm-Up Championship & 6h+6h Find the Flaw',
        summary:
          'Dec 21–22 BdMO Warm-Up (Primary 60m integer, Junior 75m 10/5, Secondary 100m 5/3+proof+2m grace, HS 120m hybrid+2m grace; Top 10 medals + printable certificates) and 6h Room Find the Flaw + 6h server grading = T+12h settlement (+5..+20 / -5 & +5).',
        highlights: [
          'BdMO Warm-Up (Dec 21–22): Primary (60m), Junior (75m), Secondary (100m), HS (120m); Top 10 awards',
          '6h Room Find the Flaw (instant Gemini + 42-Node AI verdicts) + 6h grading = T+12h settlement',
          'Hack Payouts: +5 to +20 pts valid hack (0 to victim); -5 pts from hacker -> +5 pts to victim',
        ],
        accentColor: '#8B5CF6',
      },
      {
        code: 'V2.3',
        date: 'Dec 24, 2026',
        title: 'Arithmo Socials (#11) & HQ Core (#12) Supreme Appeals',
        summary:
          'Arithmo Socials (#11 — KaTeX blogs, Blog-to-Lab +5 ELO, 2000+ Q&A, Forensic Appeal Portal) alongside Headquarters Core (#12) 12h Dual-Track Prime Sovereign Supreme Appeals & HQ officer accountability.',
        highlights: [
          'KaTeX mathematical blogs & Blog-to-Lab +5 ELO verification incentive',
          '12h Dual-Track Supreme Appeal (2 officers Tiers 1–3, 1 for 4–5; Tier 5 finality)',
          'Negligent HQ officer accountability: HQ ELO loss, Tier drop, or permanent expulsion',
        ],
        accentColor: '#8B5CF6',
      },
    ],
  },
  {
    id: 'series-3',
    filterLabel: 'Series 3: V3.0–V3.3',
    badge: 'Series 3',
    title: 'V3.0 – V3.3 — Arithmo AI, Academy Arena, Forge & Wallet Checkout',
    dateRange: 'Dec 26 – Dec 30, 2026',
    tagline: '42-Engine AI orchestration, 20th Dual-Layer Academy ELO, 100% Wallet Checkout & Offline PWA',
    accentColor: '#10B981',
    steps: [
      {
        code: 'V3.0',
        date: 'Dec 26, 2026',
        title: 'Arithmo Personal AI (Subsite #8) & QPRT-4 Soft-Pinch',
        summary:
          'Arithmo Personal AI (Subsite #8) with in-chat dual-model selector & semantic token metering paired with QPRT-4 & Arithmo Alert AI Soft-Pinch protection.',
        highlights: [
          'In-chat dual-model selector & Dynamic Semantic Token Metering',
          'QPRT-4 cryptographic contest defense & Arithmo Alert AI Soft-Pinch protection',
        ],
        accentColor: '#10B981',
      },
      {
        code: 'V3.1',
        date: 'Dec 27, 2026',
        title: 'Arithmo Academy Arena (#9) · 20th ELO System & 3 Divisions',
        summary:
          'Introduces Dual-Layer Academy ELO (Group + Member ELO: 50% All-Rounder / 10% Contribution), 3 Upper-Capped Divisions (Rising Guild ≤5499, Premier League ≤8999, Sovereign Citadel Unlimited), Fastest First-Solve Lockout clashes & internal DB #13 archival.',
        highlights: [
          'Dual-Layer Academy ELO (Group + Member ELO) across 3 Upper-Capped Divisions',
          'Fastest First-Solve Lockout team clashes & Saturday Inter-Academy Clash window',
          'Internal Academy Contests archived to Arithmo Database (#13) + Exclusive Guidebook (+2 ELO)',
        ],
        accentColor: '#10B981',
      },
      {
        code: 'V3.2',
        date: 'Dec 29, 2026',
        title: 'Arithmo Forge (Subsite #10), Wallet Checkout & 60s Cancellation Grace',
        summary:
          'Arithmo Forge (Subsite #10) (1500+ ELO studio) + Personal Subscriptions (Plus, Pro, Singularity), 8 Core Packs, 5 Shadow Bot Packs, and 100% Arithmo Wallet Checkout with 60-Second Order Cancellation Grace Window.',
        highlights: [
          'Arithmo Forge (1500+ ELO studio) for original Olympiad problem authoring',
          'Personal Subscriptions (Plus, Pro, Singularity), 8 Core Packs & 5 Shadow Bot Packs',
          '100% Arithmo Wallet Checkout featuring 60-Second Order Cancellation Grace Window',
        ],
        accentColor: '#10B981',
      },
      {
        code: 'V3.3',
        date: 'Dec 30, 2026',
        title: 'Offline-First Installable PWA & AI Smart Mistake Deck',
        summary:
          'Offline-First Installable PWA (Service Workers + IndexedDB) and AI Smart Mistake Deck (7-day spaced-repetition flashcards).',
        highlights: [
          'Service Workers + IndexedDB installable PWA resilience across all portals',
          'AI Smart Mistake Deck synthesizing 7-day spaced-repetition flashcards from misses',
        ],
        accentColor: '#10B981',
      },
    ],
  },
  {
    id: 'series-4',
    filterLabel: 'Series 4: V4.0 Grand Singularity',
    badge: 'Series 4',
    title: 'V4.0 — Grand Singularity & Arithmo Database Launch',
    dateRange: 'Dec 31, 2026 — 12:00 Midnight',
    tagline: 'Global countdown hits 00:00:00:00, unlocking the 14th Portal, Infinite Gauntlet & World Cup',
    accentColor: '#F59E0B',
    steps: [
      {
        code: 'V4.0 · Grand Singularity',
        date: 'Dec 31, 2026 — 12:00 Midnight',
        title: 'Grand Singularity Release & 14th Portal (Arithmo Database)',
        summary:
          'Synchronized with the countdown hitting 00:00:00:00, unlocking Arithmo Database (#13), Sunday Mega #01: The Infinite Gauntlet (60m zero-dashboard speed-run + Total + 1 4-Stage Audit + 35% Championship ELO bonus + Top 3 stacking medals), and the World Cup (128 → 64 → 32 → 16 → 8 → Final 4).',
        highlights: [
          'Unlocks 14th website: Arithmo Database (#13 — IMO, Putnam, RMM, BMO, BdMO & Internal Academy archives)',
          'Sunday Mega #01: The Infinite Gauntlet (60m speed-run, Checkpoints + MCQ, 3 attempts, Point-of-No-Return Skip)',
          '4-Stage Total + 1 Backup Problem Audit & Championship ELO (+35% Overall All-Rounder bonus)',
          'World Cup 128 → 64 → 32 → 16 → 8 → Final 4 (Top 128 medals + Top 8 printable digital certificates)',
        ],
        accentColor: '#F59E0B',
      },
    ],
  },
];

export const RATING_TELEMETRY_HUB_URL = 'https://rayaantasnim.github.io/Rating-Telemetry/';

export interface MacroTierEntry {
  range: string;
  title: string;
  note?: string;
  highlight?: boolean;
}

export const ALL_ROUNDER_TIERS: MacroTierEntry[] = [
  {
    range: '0–599',
    title: 'Null-Set Neophyte',
    note: 'Day-1 Seed 300.0 (5 × 60 Core Arena 70/30 baselines from 200 General / 0 Expert)',
  },
  {range: '600–899', title: 'Axiomatic Postulant'},
  {range: '900–1199', title: 'Lemma Synthesizer'},
  {range: '1200–1499', title: 'Corollary Arbiter'},
  {
    range: '1500–1799',
    title: 'Forge Conjecturist',
    note: 'Unlocks 1500+ Arithmo Forge Problemsetting with 6 clean matches',
    highlight: true,
  },
  {range: '1800–2099', title: 'Isomorphic Polymath'},
  {range: '2100–2399', title: 'Hilbertian Architect'},
  {range: '2400–2699', title: 'Gödelian Sovereign'},
  {range: '2700–2999', title: 'Langlands Unifier'},
  {
    range: '3000+',
    title: 'Absolute Continuum',
    note: 'Pinnacle Unified Rank & Top 128 World Cup Seed',
    highlight: true,
  },
];

export const CHAMPIONSHIP_TIERS: MacroTierEntry[] = [
  {range: 'Rounds 1–6', title: 'Stochastic Seed', note: '500 Invisible Backend Calibration Seed'},
  {range: '0–399', title: 'Asymptotic Contender'},
  {range: '400–699', title: 'Determinant Duelist'},
  {range: '700–999', title: 'Eigenvalue Tactician'},
  {range: '1000–1299', title: 'Invariant Laureate'},
  {range: '1300–1599', title: 'Cauchy Vanguard'},
  {range: '1600–1899', title: 'Fields Paragon'},
  {range: '1900+', title: 'Omega Olympiad Apex', highlight: true},
];

export const CONTRIBUTION_TIERS: MacroTierEntry[] = [
  {range: '0–24', title: 'Margin Annotator'},
  {range: '25–74', title: 'KaTeX Formalist'},
  {range: '75–149', title: 'Proof Exegete'},
  {range: '150–299', title: 'Forge Problem-Smith'},
  {range: '300–499', title: 'Bourbaki Chronicler'},
  {range: '500–799', title: 'Principia Curator'},
  {range: '800+', title: 'Alexandrian Fellow', highlight: true},
];

export interface HqMeritTierEntry {
  range: string;
  title: string;
  perks: string;
  scope: string;
  highlight?: boolean;
}

export const HQ_MERIT_TIERS: HqMeritTierEntry[] = [
  {
    range: '100+ HQ ELO',
    title: 'Core Sentinel',
    perks: 'Free Plus ($2.99/mo value)',
    scope: 'Live problemset QA & queue triage',
  },
  {
    range: '300+ HQ ELO',
    title: 'Problem Architect',
    perks: 'Free Pro ($5.99/mo value)',
    scope: 'Forge problem audit & SymPy validation',
  },
  {
    range: '500+ HQ ELO',
    title: 'Round Coordinator',
    perks: 'Free Pro+ Priority Suite',
    scope: 'Live contest ops & reserve hot-swap',
  },
  {
    range: '750+ HQ ELO',
    title: 'Chief Arbiter',
    perks: 'Free Singularity ($12.99/mo) + HQ AI',
    scope: 'Total + 1 Ratification & Supreme HQ AI',
  },
  {
    range: '1000+ HQ ELO (Top 3 · Flag-Immune)',
    title: 'Prime Sovereign',
    perks: '100% Unlimited All Plans & Packs + HQ AI',
    scope: 'Supreme Appeal Finality & HQ Accountability',
    highlight: true,
  },
];

export const ACADEMY_GROUP_DIVISIONS: MacroTierEntry[] = [
  {range: '0–5,499', title: 'Division I — Rising Guild'},
  {range: '5,500–8,999', title: 'Division II — Premier League'},
  {range: '9,000+', title: 'Division III — Sovereign Citadel', highlight: true},
];

export const ACADEMY_MEMBER_TIERS: MacroTierEntry[] = [
  {range: '0–99', title: 'Induction Cohort'},
  {range: '100–249', title: 'Basis Vector'},
  {range: '250–449', title: 'Orthogonal Pillar'},
  {range: '450–699', title: 'Tensor Anchor'},
  {range: '700–999', title: 'Topological Core'},
  {range: '1000–1399', title: 'Galois Vanguard'},
  {range: '1400+', title: 'Sovereign Prime', highlight: true},
];



