export type GlossaryTermId =
  | 'ELO'
  | 'QPRT-4'
  | 'Zero Pay-to-Win'
  | 'Find the Flaw'
  | 'Module 7'
  | 'General ELO'
  | 'Expert ELO'
  | 'Strict No-Mixed ELO Policy'
  | 'Shadow Bot Gauntlet'
  | 'Stealth ELO-Mirror'
  | 'K-Factor'
  | 'System Expectation Override'
  | 'Arithmo-Core-SDK'
  | 'Read-Shield'
  | 'TagArchitect'
  | 'ProofGrader AI'
  | 'SymPy'
  | 'Overall All-Rounder'
  | 'MBTS';

export interface TechGlossaryEntry {
  id: GlossaryTermId;
  term: string;
  category: string;
  definition: string;
  accentColor: string;
}

export const TECH_GLOSSARY: Record<GlossaryTermId, TechGlossaryEntry> = {
  ELO: {
    id: 'ELO',
    term: 'ELO Rating System',
    category: '20-ELO Meritocratic Telemetry · 0–3200+',
    definition:
      'A dynamic competitive skill rating updated after official contests and 2–10p Arena Duels. Arithmo-Edge operates a 20-ELO System: 10 isolated Core Arena ELOs, 5 Weighted Arena ELOs (0.70 × Expert + 0.30 × General), Overall All-Rounder, Championship ELO, Contribution ELO, HQ ELO, and Dual-Layer Academy ELO.',
    accentColor: '#00F0FF',
  },
  'QPRT-4': {
    id: 'QPRT-4',
    term: 'QPRT-4 (Quad-Phase Resilience Theory)',
    category: '4-Layer Contest Integrity Architecture',
    definition:
      'Four-phase defense stack protecting live competitions: 3-Strike (General) / 5-Strike (Expert) full-screen & tab lockdown, ChronoVault recovery, LogicMutator 30s reserve hot-swaps, and post-contest rejudge audits.',
    accentColor: '#22D3EE',
  },
  'Zero Pay-to-Win': {
    id: 'Zero Pay-to-Win',
    term: 'Zero Pay-to-Win Constitutional Guarantee',
    category: 'Fair Competition Charter · $0 Entry Forever',
    definition:
      'Money can never buy ELO points, tiebreakers, or tournament seeding. Paid subscriptions and closed-loop Wallet packs fund optional AI mentoring and training quotas only.',
    accentColor: '#10B981',
  },
  'Find the Flaw': {
    id: 'Find the Flaw',
    term: 'Find the Flaw Peer Auditing',
    category: '6h Room Hacking + 6h Grading = T+12h Settlement',
    definition:
      'Room-based 6-hour Find the Flaw (T+0 to T+6h) with instant Gemini + 42-Node AI verdicts followed by 6h server grading (T+12h), plus an optional 3–6h toggle on Sunday Mega. Valid hack earns +5 to +20 pts (victim gets 0 pts); failed hack transfers 5 pts from hacker to victim.',
    accentColor: '#F59E0B',
  },
  'Module 7': {
    id: 'Module 7',
    term: 'Module 7 Biometric Proctoring',
    category: 'Client-Side Browser Integrity · Zero Raw Video',
    definition:
      'Browser-native Adaptive Gaze Guard and 3-Axis Audio Trap active during Periodic Sunday Mega & World Cup rounds (optional on Mon–Thu / Fri rounds). Runs locally without storing raw video on servers.',
    accentColor: '#8B5CF6',
  },
  'General ELO': {
    id: 'General ELO',
    term: 'General ELO (Arithmetic Velocity Track)',
    category: 'Mon–Thu / Fri Flagship · Overtime + +30s Increment',
    definition:
      'Isolated rating (+10 numeric / +5 MCQ) featuring 1 Overtime Attempt on wrong or 2 on skip, +30s chess-style increment, 3-Strike tab lock, and a T+0–T+3h Answer-Key Appeal window.',
    accentColor: '#00F0FF',
  },
  'Expert ELO': {
    id: 'Expert ELO',
    term: 'Expert ELO (Olympiad Proof Track)',
    category: '5-Min Contract · 2–5 Subs/Q · T+12h Settlement',
    definition:
      'Isolated proof rating featuring the 5-Min Contract (1-min active-clock read for latecomers), 2–5 subs w/ Codeforces resubmission, 10–50 pt decay (100%/50%/1/3), +1m increment, Photo Upload clock pause, and Rolling Last-6 watermark.',
    accentColor: '#8B5CF6',
  },
  'Strict No-Mixed ELO Policy': {
    id: 'Strict No-Mixed ELO Policy',
    term: 'Strict No-Mixed ELO Policy',
    category: '10 Isolated Core Arena Ratings',
    definition:
      'Prevents cross-topic rating inflation by isolating General and Expert ratings inside each of the 5 arenas separately—Geometry skill never artificially boosts Number Theory.',
    accentColor: '#8B5CF6',
  },
  'Shadow Bot Gauntlet': {
    id: 'Shadow Bot Gauntlet',
    term: 'Shadow Bot Gauntlet (0–3200+)',
    category: '12 Calibrated Olympiad Bot Personas',
    definition:
      'On-demand sparring inside Subsites #1–#5 against 12 Olympiad bot tiers from Spark to Apex alongside configurable 2–10p Arena Duels. Targets below your live ELO are forced Unrated.',
    accentColor: '#F59E0B',
  },
  'Stealth ELO-Mirror': {
    id: 'Stealth ELO-Mirror',
    term: 'Stealth ELO-Mirror Bot',
    category: 'Configurable 1–120m Queue Backfill',
    definition:
      'When no human accepts a mutually Rated Arena Duel queue, a calibrated Stealth ELO-Mirror bot can step in seamlessly so players never stall in empty lobbies.',
    accentColor: '#00F0FF',
  },
  'K-Factor': {
    id: 'K-Factor',
    term: 'K-Factor (0.75× Anti-Inflation Guard)',
    category: 'ELO Rating Volatility Multiplier',
    definition:
      'Controls how many rating points transfer after a match. Stealth Mirror bot matches apply a 0.75× K-factor cap so automated queues stay rated without farmable variance.',
    accentColor: '#10B981',
  },
  'System Expectation Override': {
    id: 'System Expectation Override',
    term: 'System Expectation Override (+ΔR Shield)',
    category: 'Underdog ELO Protection Rule',
    definition:
      'When a lower-rated solver faces a 2000+ Sentinel and beats their statistically expected solve margin, this override shields them from unfair rating drops.',
    accentColor: '#10B981',
  },
  'Arithmo-Core-SDK': {
    id: 'Arithmo-Core-SDK',
    term: 'Arithmo-Core-SDK (engine.js)',
    category: '14-Portal Cross-Domain Edge Runtime',
    definition:
      'Shared orchestration script synchronizing Firebase Gmail SSO, permanent @handle tombstones, closed-loop Wallet credits, and live contest state across all 14 federated portals.',
    accentColor: '#00F0FF',
  },
  'Read-Shield': {
    id: 'Read-Shield',
    term: 'Read-Shield Edge Snapshot Pattern',
    category: 'Cloudflare Workers Static Caching · -98% Reads',
    definition:
      'Compiles all 20 ELO leaderboards into static edge JSON snapshots served via Cloudflare Workers, cutting Firestore database reads by 98% under Friday Flagship and Sunday Mega traffic spikes.',
    accentColor: '#22D3EE',
  },
  TagArchitect: {
    id: 'TagArchitect',
    term: 'TagArchitect (Zero-Fragmentation Shield)',
    category: 'Anti-Spoiler Sub-Topic Masking Engine',
    definition:
      'Strips lemma hints such as #LTE, #Inversion, or #Vieta-Jumping from live contest payloads so solvers diagnose structural invariants authentically until rounds conclude.',
    accentColor: '#F59E0B',
  },
  'ProofGrader AI': {
    id: 'ProofGrader AI',
    term: 'ProofGrader AI (0–7 Olympiad Rubric)',
    category: 'Automated Step-by-Step Proof Auditor',
    definition:
      'Evaluates deductive LaTeX steps against rigorous Olympiad marking schemes alongside Python/SymPy boundary checks before passing borderline proofs to 2000+ human Sentinels.',
    accentColor: '#8B5CF6',
  },
  SymPy: {
    id: 'SymPy',
    term: 'Python / SymPy Symbolic Sandbox',
    category: 'Deterministic Mathematical Verification',
    definition:
      'Executes exact symbolic algebra, congruence identities, and counterexample checks deterministically via isolated edge workers so final standings are mathematically verifiable.',
    accentColor: '#10B981',
  },
  'Overall All-Rounder': {
    id: 'Overall All-Rounder',
    term: 'Overall All-Rounder Composite Rating',
    category: 'World Cup Seeding · +35% Champ & +50% Academy',
    definition:
      'Cross-discipline Track #16 composite starting at Day-1 Seed 300 (5 × 60 Core Arena 70/30 baselines from 200 General / 0 Expert), boosted by a 35% Championship ELO bonus and 50% Member Academy ELO for World Cup 128 → Final 4 seeding.',
    accentColor: '#F43F5E',
  },
  MBTS: {
    id: 'MBTS',
    term: 'MBTS (Behavioral Telemetry Clustering)',
    category: 'Post-Contest Settlement Audit',
    definition:
      'Evaluates keystroke cadence, pause intervals, and proof-step entropy ahead of T+3h (General) and T+12h (Expert) finalization windows to isolate coordinated cheating rings.',
    accentColor: '#F43F5E',
  },
};
