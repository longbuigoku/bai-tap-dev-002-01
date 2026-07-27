import React, { useState } from 'react';
import { BarChart3, Activity, ShieldCheck, Zap, Sparkles, Sliders } from 'lucide-react';
import { cn } from '../lib/utils';
import { FilterPill } from './ui/FilterPill';
import { ACTION_SHOT_IMAGE } from '../data/merinoData';

export const OnPitchImpactSection = () => {
  const [activeCompetition, setActiveCompetition] = useState('PL');
  const [activeHeatmapZone, setActiveHeatmapZone] = useState('all');

  const compData = {
    PL: {
      aerialPercentile: 92,
      aerialText: 'Leading the Premier League in aerial duels won per 90 mins.',
      passCompletion: '89%',
      pressurePasses: '94.2%',
      duelsWon: '6.8 / 90min',
      defensiveText: 'Exceptional positioning during high-press turnovers in Premier League matches.',
    },
    UCL: {
      aerialPercentile: 96,
      aerialText: 'Ranked 1st among UEFA Champions League midfielders in high-aerial recovery.',
      passCompletion: '91%',
      pressurePasses: '95.8%',
      duelsWon: '7.4 / 90min',
      defensiveText: 'Elite press resistance against European powerhouse squads.',
    },
    EURO: {
      aerialPercentile: 98,
      aerialText: 'Key aerial header victor vs Germany & England in Spain’s Euro 2024 trophy run.',
      passCompletion: '93%',
      pressurePasses: '96.5%',
      duelsWon: '8.1 / 90min',
      defensiveText: 'Flawless box-to-box engine driving Spain to European glory.',
    },
  };

  const currentStats = compData[activeCompetition];

  return (
    <section id="analytics" className="bg-surface-alt px-5 md:px-20 py-24 border-t border-border">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <span className={cn("section-badge")}>
              Analytics
            </span>
            <h2 className="font-anton text-5xl md:text-7xl text-ink uppercase tracking-tight">
              On-Pitch Impact
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-3">
            <p className="text-muted max-w-xs text-left md:text-right font-hanken text-sm">
              A breakdown of technical dominance across top-tier competitions.
            </p>

            {/* Competition Switcher */}
            <div className="flex items-center gap-1 bg-border p-1 rounded-full text-xs font-bold font-hanken">
              <FilterPill
                onClick={() => setActiveCompetition('PL')}
                active={activeCompetition === 'PL'}
              >
                Premier League 24/25
              </FilterPill>
              <FilterPill
                onClick={() => setActiveCompetition('UCL')}
                active={activeCompetition === 'UCL'}
              >
                Champions League
              </FilterPill>
              <FilterPill
                onClick={() => setActiveCompetition('EURO')}
                active={activeCompetition === 'EURO'}
              >
                Euro 2024
              </FilterPill>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bento Card 1: Heatmap & Defensive Transition (2 cols) */}
          <div className={cn("bento-card", "md:col-span-2")}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-2">
                <span className="bg-primary-hover text-primary-tint px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Field Coverage
                </span>
                <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded-lg text-[11px] font-bold">
                  <button
                    onClick={() => setActiveHeatmapZone('all')}
                    className={cn(
                      "px-2 py-0.5 rounded",
                      activeHeatmapZone === 'all' ? "bg-ink text-white" : "text-gray-600"
                    )}
                  >
                    All Pitch
                  </button>
                  <button
                    onClick={() => setActiveHeatmapZone('defensive')}
                    className={cn(
                      "px-2 py-0.5 rounded",
                      activeHeatmapZone === 'defensive' ? "bg-ink text-white" : "text-gray-600"
                    )}
                  >
                    Defensive 3rd
                  </button>
                  <button
                    onClick={() => setActiveHeatmapZone('attacking')}
                    className={cn(
                      "px-2 py-0.5 rounded",
                      activeHeatmapZone === 'attacking' ? "bg-ink text-white" : "text-gray-600"
                    )}
                  >
                    Opponent Box
                  </button>
                </div>
              </div>
              <BarChart3 className="text-primary" size={24} />
            </div>

            {/* Simulated Heatmap Container */}
            <div className="h-48 w-full bg-border rounded-lg relative overflow-hidden border border-gray-200">
              {/* Pitch markings */}
              <div className="absolute inset-2 border-2 border-white/40 rounded flex justify-between">
                <div className="w-16 border-r-2 border-white/40 h-full"></div>
                <div className="w-[2px] bg-white/40 h-full mx-auto"></div>
                <div className="w-16 border-l-2 border-white/40 h-full"></div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-2 border-white/40 rounded-full"></div>

              {/* Heatmap Heat Spots */}
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-500 bg-[radial-gradient(circle_at_35%_50%,var(--color-primary)_0%,transparent_45%)]",
                  activeHeatmapZone === 'all' || activeHeatmapZone === 'defensive' ? "opacity-80" : "opacity-20"
                )}
              />
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-500 bg-[radial-gradient(circle_at_65%_40%,var(--color-primary)_0%,transparent_40%)]",
                  activeHeatmapZone === 'all' || activeHeatmapZone === 'attacking' ? "opacity-80" : "opacity-20"
                )}
              />
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_60%,var(--color-primary-hover)_0%,transparent_35%)]" />

              <div className="absolute bottom-4 left-4 font-hanken text-xs font-bold text-ink/40 tracking-widest uppercase">
                HEATMAP 24/25 • {activeCompetition} SEASON
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-ink font-hanken">
                  Defensive Transition
                </h3>
                <p className="text-sm text-muted font-hanken">
                  {currentStats.defensiveText}
                </p>
              </div>
              <span className="font-hanken font-extrabold text-3xl text-primary">
                Top 1%
              </span>
            </div>
          </div>

          {/* Bento Card 2: Aerial Prowess */}
          <div className={cn("bento-card", "flex flex-col justify-between")}>
            <div>
              <div className="w-12 h-12 rounded-full bg-primary-tint flex items-center justify-center text-primary mb-4">
                <Activity size={24} />
              </div>
              <h3 className="font-anton text-4xl uppercase mb-2 text-ink">
                Aerial Prowess
              </h3>
              <p className="text-muted text-sm font-hanken">
                {currentStats.aerialText}
              </p>
            </div>

            <div className="pt-8 space-y-3">
              <div className="flex justify-between text-xs font-bold font-hanken">
                <span className="text-muted">Duels Won Rate</span>
                <span className="text-primary">{currentStats.duelsWon}</span>
              </div>
              <div className="w-full bg-muted-bg h-3 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full transition-all duration-700 rounded-full"
                  style={{ width: `${currentStats.aerialPercentile}%` }}
                ></div>
              </div>
              <div className="flex justify-between font-hanken text-[11px] font-bold text-muted">
                <span>League Average (48%)</span>
                <span>{currentStats.aerialPercentile}th Percentile</span>
              </div>
            </div>
          </div>

          {/* Bento Card 3: Ball Mastery (Red Card) */}
          <div className="bg-primary text-white p-8 rounded-xl flex flex-col justify-between shadow-md hover:bg-primary-hover transition-colors">
            <div>
              <div className="flex justify-between items-center">
                <h3 className="font-anton text-4xl uppercase tracking-wide">
                  Ball Mastery
                </h3>
                <ShieldCheck size={28} className="text-white/80" />
              </div>
              <p className="text-primary-tint/90 text-sm mt-2 font-hanken">
                Pass completion rate under high-pressure opposition scenarios.
              </p>
            </div>

            <div className="my-6">
              <div className="text-[76px] font-anton leading-none tracking-tight">
                {currentStats.passCompletion}
              </div>
              <p className="text-xs text-white/80 font-hanken font-bold mt-1">
                Forward Pass Accuracy: {currentStats.pressurePasses}
              </p>
            </div>
          </div>

          {/* Bento Card 4: Precision Engine (2 cols) */}
          <div className={cn("bento-card", "md:col-span-2 overflow-hidden relative group")}>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0 rounded-full border-4 border-primary p-1 shadow-md">
                <img
                  src={ACTION_SHOT_IMAGE}
                  alt="Mikel Merino Action Detail"
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-hanken font-extrabold text-xl uppercase italic text-ink">
                    Precision Engine
                  </h3>
                  <Sparkles size={16} className="text-primary" />
                </div>
                <p className="text-muted text-sm mt-2 font-hanken italic leading-relaxed">
                  "The orchestrator of the Arsenal midfield, providing the perfect
                  balance between defensive solidity and creative spark."
                </p>

                <div className="flex flex-wrap gap-2 mt-4 font-hanken">
                  <span className="bg-muted-bg text-ink px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider">
                    WORK RATE: ELITE
                  </span>
                  <span className="bg-muted-bg text-ink px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider">
                    IQ: MAX
                  </span>
                  <span className="bg-primary-tint text-primary px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider">
                    LEFT-FOOT SPECIALIST
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
