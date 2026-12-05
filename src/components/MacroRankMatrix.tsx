import React, {useState} from 'react';
import {
  ACADEMY_GROUP_DIVISIONS,
  ACADEMY_MEMBER_TIERS,
  ALL_ROUNDER_TIERS,
  CHAMPIONSHIP_TIERS,
  CONTRIBUTION_TIERS,
  HQ_MERIT_TIERS,
  MacroTierEntry,
  RATING_TELEMETRY_HUB_URL,
} from '../data/ecosystem';

type MacroTabKey = 'allrounder' | 'championship' | 'contribution' | 'hq' | 'academy';

interface MacroTabSpec {
  key: MacroTabKey;
  shortLabel: string;
  trackLabel: string;
  accentHex: string;
  formulaBar: string;
}

const MACRO_TABS: MacroTabSpec[] = [
  {
    key: 'allrounder',
    shortLabel: '1. Overall All-Rounder (10)',
    trackLabel: 'Track #16 · Overall All-Rounder ELO · 10 Tiers',
    accentHex: '#00F0FF',
    formulaBar: 'Track #16 • 10 Tiers • Σ(5 Arenas) + 0.35 × Championship + 0.50 × Member Academy, Seed 300',
  },
  {
    key: 'championship',
    shortLabel: '2. Championship ELO (8)',
    trackLabel: 'Track #17 · Championship ELO · 8 Tiers',
    accentHex: '#F59E0B',
    formulaBar:
      'Track #17 • 8 Tiers • 500 Invisible Backend Calibration Seed across Rounds 1–6, 35% Feed to Track #16',
  },
  {
    key: 'contribution',
    shortLabel: '3. Contribution ELO (7)',
    trackLabel: 'Track #18 · Contribution ELO · 7 Tiers',
    accentHex: '#10B981',
    formulaBar:
      'Track #18 • 7 Tiers • +5 Blog-to-Lab, +2 KaTeX Guidebook, Forge Authorship, 10% Academy Feed & Wallet Milestones',
  },
  {
    key: 'hq',
    shortLabel: '4. HQ Merit ELO (5)',
    trackLabel: 'Track #19 · HQ Merit ELO · 5 Tiers',
    accentHex: '#F43F5E',
    formulaBar: 'Track #19 • 5 Tiers • Post-Induction Seed 100 & Anti-Farm Floor Shield',
  },
  {
    key: 'academy',
    shortLabel: '5. Dual-Layer Academy (10)',
    trackLabel: 'Track #20 · Dual-Layer Academy ELO · 3 Divisions + 7 Member Ranks',
    accentHex: '#8B5CF6',
    formulaBar: 'Track #20 • 3 Institutional Divisions + 7 Member Academy Ranks = 10 Tiers',
  },
];

function renderStandardTierGrid(items: MacroTierEntry[], accentHex: string) {
  return (
    <div className="ae-macro-tier-grid grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono-tabular">
      {items.map((item, idx) => (
        <div
          key={`${item.range}-${item.title}`}
          className="rounded-xl border border-slate-800/90 bg-slate-950/75 px-4 py-3 flex flex-col gap-1.5 min-w-0"
          style={item.highlight ? {borderColor: `${accentHex}66`, backgroundColor: 'rgba(11, 18, 36, 0.92)'} : undefined}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
            <span className="flex items-center gap-2 min-w-0">
              <span className="text-[11px] text-slate-500 shrink-0">{String(idx + 1).padStart(2, '0')}</span>
              <span
                className="font-semibold text-white break-words"
                style={item.highlight ? {color: accentHex} : undefined}
              >
                {item.title}
              </span>
            </span>
            <span
              className="shrink-0 font-semibold"
              style={item.highlight ? {color: accentHex} : {color: '#94a3b8'}}
            >
              {item.range}
            </span>
          </div>
          {item.note && (
            <p className="font-sans text-[11px] text-slate-300/90 leading-relaxed">{item.note}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export const TelemetryHubCrossLink: React.FC<{className?: string}> = ({className = ''}) => (
  <a
    href={RATING_TELEMETRY_HUB_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`btn-cyber px-4 py-2.5 text-xs whitespace-normal sm:whitespace-nowrap inline-flex items-center gap-2 ${className}`}
  >
    <span>Inspect Full 20-ELO Formulas &amp; 100-Tier Telemetry Matrix &rarr;</span>
  </a>
);

export const MacroRankMatrix: React.FC<{className?: string}> = ({className = ''}) => {
  const [activeTab, setActiveTab] = useState<MacroTabKey>('allrounder');

  return (
    <div
      data-macro-matrix-root=""
      className={`glass-panel rounded-2xl p-5 sm:p-7 border border-slate-800 space-y-6 ${className}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div className="space-y-1.5 max-w-3xl">
          <div className="text-xs font-mono-tabular text-cyan-300">
            Complete 100-Tier Taxonomy &bull; 60 Core Arena Titles + 40 Macro, Merit &amp; Academy Tiers
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
            Macro, Merit &amp; Institutional Rank Matrix (40 Additional Tiers &bull; Tracks #16–#20)
          </h3>
        </div>
        <TelemetryHubCrossLink />
      </div>

      {/* 5 Category Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tracks #16 to #20 Rank Categories">
        {MACRO_TABS.map((tab) => {
          const isSelected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-macro-tab={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white border-cyan-400 shadow-[0_0_24px_rgba(0,240,255,0.16)]'
                  : 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
              }`}
            >
              {tab.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Tab 1 — Overall All-Rounder ELO */}
      <div
        role="tabpanel"
        data-macro-panel="allrounder"
        className={`space-y-4 ${activeTab === 'allrounder' ? '' : 'hidden'}`}
      >
        <div className="rounded-xl border border-cyan-400/30 bg-slate-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
          <span className="text-cyan-300 font-semibold">{MACRO_TABS[0].trackLabel}</span>
          <span className="text-slate-300">{MACRO_TABS[0].formulaBar}</span>
        </div>
        {renderStandardTierGrid(ALL_ROUNDER_TIERS, '#00F0FF')}
      </div>

      {/* Tab 2 — Championship ELO */}
      <div
        role="tabpanel"
        data-macro-panel="championship"
        className={`space-y-4 ${activeTab === 'championship' ? '' : 'hidden'}`}
      >
        <div className="rounded-xl border border-amber-400/30 bg-slate-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
          <span className="text-amber-300 font-semibold">{MACRO_TABS[1].trackLabel}</span>
          <span className="text-slate-300">{MACRO_TABS[1].formulaBar}</span>
        </div>
        {renderStandardTierGrid(CHAMPIONSHIP_TIERS, '#F59E0B')}
      </div>

      {/* Tab 3 — Contribution ELO */}
      <div
        role="tabpanel"
        data-macro-panel="contribution"
        className={`space-y-4 ${activeTab === 'contribution' ? '' : 'hidden'}`}
      >
        <div className="rounded-xl border border-emerald-400/30 bg-slate-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
          <span className="text-emerald-300 font-semibold">{MACRO_TABS[2].trackLabel}</span>
          <span className="text-slate-300">{MACRO_TABS[2].formulaBar}</span>
        </div>
        {renderStandardTierGrid(CONTRIBUTION_TIERS, '#10B981')}
      </div>

      {/* Tab 4 — HQ Merit ELO */}
      <div
        role="tabpanel"
        data-macro-panel="hq"
        className={`space-y-4 ${activeTab === 'hq' ? '' : 'hidden'}`}
      >
        <div className="rounded-xl border border-rose-400/30 bg-slate-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
          <span className="text-rose-300 font-semibold">{MACRO_TABS[3].trackLabel}</span>
          <span className="text-slate-300">{MACRO_TABS[3].formulaBar}</span>
        </div>

        <div className="ae-macro-tier-grid grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {HQ_MERIT_TIERS.map((tier, idx) => (
            <div
              key={tier.title}
              className="rounded-xl border border-slate-800/90 bg-slate-950/75 p-4 space-y-1.5 min-w-0"
              style={
                tier.highlight
                  ? {borderColor: 'rgba(244, 63, 94, 0.45)', backgroundColor: 'rgba(15, 18, 34, 0.92)'}
                  : undefined
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular">
                <span className="flex items-center gap-2 min-w-0">
                  <span className="text-[11px] text-slate-500">{String(idx + 1).padStart(2, '0')}</span>
                  <span className={`font-semibold ${tier.highlight ? 'text-rose-300' : 'text-white'}`}>
                    {tier.title}
                  </span>
                </span>
                <span className={`font-semibold ${tier.highlight ? 'text-rose-300' : 'text-cyan-300'}`}>
                  {tier.range}
                </span>
              </div>
              <div className="text-[11px] font-mono-tabular text-emerald-300">{tier.perks}</div>
              <p className="text-xs text-slate-300 leading-relaxed">{tier.scope}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-rose-400/25 bg-slate-950/80 p-4 space-y-2 text-xs text-slate-300">
          <div className="font-mono-tabular text-rose-300 font-semibold">
            Canonical HQ Governance &amp; Anti-Farm Floor Rules
          </div>
          <ul className="space-y-1.5 leading-relaxed list-disc pl-4">
            <li>
              <strong className="text-white">Strict 3-Gate Induction (Seed 100):</strong> Requires{' '}
              <span className="font-mono-tabular text-cyan-300">+200 Contribution ELO</span>,{' '}
              <span className="font-mono-tabular text-cyan-300">6 Clean Matches</span>, and a signed{' '}
              <span className="text-white">Prime Sovereign Certificate</span> + affirmative user consent.
            </li>
            <li>
              <strong className="text-white">Strict Positional Chronology &amp; Anti-Farm Floor Shield:</strong>{' '}
              Advancement requires both the ELO threshold and Prime Sovereign endorsement; lower-ranked HQ officers
              never overtake senior officers, and negligent officers face HQ ELO loss, Tier drop, or permanent
              expulsion.
            </li>
            <li>
              <strong className="text-white">HQ Competitor Privilege:</strong> Full rated public &amp; World Cup
              eligibility on conflict-free rounds; automatic rated lockout on authored, audited, or test-solved rounds.
            </li>
          </ul>
        </div>
      </div>

      {/* Tab 5 — Dual-Layer Academy ELO */}
      <div
        role="tabpanel"
        data-macro-panel="academy"
        className={`space-y-5 ${activeTab === 'academy' ? '' : 'hidden'}`}
      >
        <div className="rounded-xl border border-violet-400/30 bg-slate-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
          <span className="text-violet-300 font-semibold">{MACRO_TABS[4].trackLabel}</span>
          <span className="text-slate-300">{MACRO_TABS[4].formulaBar}</span>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-mono-tabular text-cyan-300 font-semibold">
            Layer 1 · Group Academy Divisions (3 Institutional Divisions)
          </div>
          <div className="ae-macro-tier-grid grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono-tabular">
            {ACADEMY_GROUP_DIVISIONS.map((div, idx) => (
              <div
                key={div.title}
                className="rounded-xl border border-slate-800/90 bg-slate-950/75 px-4 py-3 flex flex-col gap-1 min-w-0"
                style={div.highlight ? {borderColor: 'rgba(139, 92, 246, 0.5)'} : undefined}
              >
                <div className="text-[11px] text-slate-500">Division 0{idx + 1}</div>
                <div className={`font-semibold ${div.highlight ? 'text-violet-300' : 'text-white'}`}>{div.title}</div>
                <div className="text-cyan-300 font-semibold">{div.range}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-mono-tabular text-violet-300 font-semibold">
            Layer 2 · Member Academy Ranks (@username-academyname · 7 Ranks · 50% All-Rounder &amp; 10% Contribution)
          </div>
          {renderStandardTierGrid(ACADEMY_MEMBER_TIERS, '#8B5CF6')}
        </div>
      </div>
    </div>
  );
};

export const ChampionshipTiersBlock: React.FC = () => (
  <div className="mt-8 glass-panel rounded-2xl p-6 sm:p-7 border border-amber-400/30 space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-4">
      <div className="space-y-1">
        <div className="text-xs font-mono-tabular text-amber-300">
          Track #17 · 8 Championship Tiers · 500 Invisible Calibration Seed (Rounds 1–6) · 35% Feed to Track #16
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
          Sunday Mega &amp; World Cup Championship ELO Ladder (8 Tiers)
        </h3>
      </div>
      <TelemetryHubCrossLink />
    </div>
    {renderStandardTierGrid(CHAMPIONSHIP_TIERS, '#F59E0B')}
  </div>
);

export const AcademyTiersBlock: React.FC = () => (
  <div className="mt-8 glass-panel rounded-2xl p-6 sm:p-7 border border-violet-400/30 space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-4">
      <div className="space-y-1">
        <div className="text-xs font-mono-tabular text-violet-300">
          Track #20 · 3 Institutional Divisions + 7 Member Academy Ranks = 10 Canonical Tiers
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
          Complete Dual-Layer Academy ELO Rank Matrix (10 Tiers)
        </h3>
      </div>
      <TelemetryHubCrossLink />
    </div>
    <div className="space-y-2.5">
      <div className="text-xs font-mono-tabular text-cyan-300 font-semibold">
        Layer 1 · Group Academy Divisions (3 Divisions)
      </div>
      <div className="ae-macro-tier-grid grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono-tabular">
        {ACADEMY_GROUP_DIVISIONS.map((div, idx) => (
          <div
            key={div.title}
            className="rounded-xl border border-slate-800/90 bg-slate-950/75 px-4 py-3 flex flex-col gap-1 min-w-0"
            style={div.highlight ? {borderColor: 'rgba(139, 92, 246, 0.5)'} : undefined}
          >
            <div className="text-[11px] text-slate-500">Division 0{idx + 1}</div>
            <div className={`font-semibold ${div.highlight ? 'text-violet-300' : 'text-white'}`}>{div.title}</div>
            <div className="text-cyan-300 font-semibold">{div.range}</div>
          </div>
        ))}
      </div>
    </div>
    <div className="space-y-2.5">
      <div className="text-xs font-mono-tabular text-violet-300 font-semibold">
        Layer 2 · Member Academy Ranks (@username-academyname · 7 Ranks)
      </div>
      {renderStandardTierGrid(ACADEMY_MEMBER_TIERS, '#8B5CF6')}
    </div>
  </div>
);

export const ContributionTiersBlock: React.FC = () => (
  <div className="mt-8 glass-panel rounded-2xl p-6 sm:p-7 border border-emerald-400/30 space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-4">
      <div className="space-y-1">
        <div className="text-xs font-mono-tabular text-emerald-300">
          Track #18 · 7 Contribution Tiers · +5 Blog-to-Lab, +2 KaTeX Guidebook, Forge, 10% Academy Feed &amp; Wallet
          Milestones
        </div>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
          Contribution ELO Rank Progression (7 Tiers)
        </h3>
      </div>
      <TelemetryHubCrossLink />
    </div>
    {renderStandardTierGrid(CONTRIBUTION_TIERS, '#10B981')}
  </div>
);
