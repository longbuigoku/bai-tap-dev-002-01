import React, { useEffect, useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { HERO_PLAYER_IMAGE, HERO_STATS } from '../data/merinoData';

export const HeroSection = () => {
  const [ghostOffset, setGhostOffset] = useState({ x: -10, y: -33 });

  // Atmospheric parallax for the ghost number 23
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 50;
      const y = (window.innerHeight / 2 - e.clientY) / 50;
      setGhostOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main className="relative min-h-[880px] flex items-center px-5 md:px-20 py-2 md:py-24 overflow-hidden bg-surface">
      {/* Large Ghosted Background Number */}
      <div
        className="absolute right-[-5%] top-1/3 md:top-1/2 -translate-y-1/2 font-anton text-[320px] sm:text-[450px] md:text-[600px] leading-none text-border/50 ghost-number z-0 select-none pointer-events-none"
        style={{
          transform: `translate(${ghostOffset.x}px, calc(-50% + ${ghostOffset.y}px))`,
        }}
      >
        23
      </div>

      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full relative z-10 max-w-7xl mx-auto">
        {/* Left Content Block (5/6 columns) */}
        <div className="order-2 lg:order-1 md:col-span-6 lg:col-span-5 flex flex-col justify-center space-y-8">
          {/* Data Chip */}
          <div className="flex items-center gap-4 md:justify-center lg:justify-start">
            <div className="w-12 h-[2px] bg-primary"></div>
            <span className={cn("section-badge")}>
              Midfielder • No. 23 • Arsenal
            </span>
          </div>

          {/* Hero Title */}
          <div>
            <h1 className="font-anton text-5xl sm:text-7xl md:text-[80px] text-ink uppercase leading-[0.9] m-0 tracking-tight md:text-center lg:text-left">
              Mikel
              <br />
              <span className="text-primary">Merino</span>
            </h1>
          </div>

          {/* Quote/Bio */}
          <p className="font-hanken text-[18px] leading-[28px] text-muted max-w-md md:mx-auto md:text-center lg:mx-0 lg:text-left">
            "Reads the last ten yards of a pitch better than anyone reads the
            first ninety. A master of tempo and spatial awareness in the heart of
            the Arsenal midfield."
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:flex flex-wrap items-center gap-x-8 md:justify-between lg:justify-start lg:gap-x-8 gap-y-6 py-4 border-y border-border/60 sm:border-none">
            {HERO_STATS.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                <div className="flex flex-col">
                  <span className="font-hanken text-[44px] sm:text-[48px] font-extrabold text-ink leading-none md:text-center lg:text-left">
                    {stat.value}
                  </span>
                  <span className="font-hanken text-[12px] font-semibold text-muted uppercase tracking-[0.1em] mt-1 md:text-center lg:text-left">
                    {stat.label}
                  </span>
                </div>
                {idx < HERO_STATS.length - 1 && (
                  <div className="stat-divider hidden md:block"></div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-4 md:justify-center lg:justify-start">
            <button className={cn("btn-primary w-full sm:w-fit font-hanken")}>
              View full profile
              <ArrowRight size={18} />
            </button>
            <button className={cn("btn-secondary w-full sm:w-fit font-hanken")}>
              <PlayCircle size={20} className="text-ink" />
              Watch highlights
            </button>
          </div>
        </div>

        {/* Right Image Block (7/6 columns) */}
        <div className="order-1 lg:order-2 md:col-span-6 lg:col-span-7 flex justify-center items-center relative mt-8 md:mt-0">
          {/* Glowing Atmosphere */}
          <div className="absolute inset-0 bg-radial from-primary/15 via-transparent to-transparent blur-3xl rounded-full scale-125 z-0 pointer-events-none"></div>

          {/* Player Card Container */}
          <div className="relative w-full max-w-lg aspect-[4/5] rounded-xl overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] z-10 border border-white/40 bg-white/10 group">
            <img
              src={HERO_PLAYER_IMAGE}
              alt="Mikel Merino in Arsenal kit"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
            {/* Overlay detail tag */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-3.5 rounded-lg border border-white/50 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div>
                <p className="font-hanken font-bold text-xs uppercase tracking-wider text-ink">
                  Arsenal FC • Premier League
                </p>
                <p className="font-hanken text-[11px] text-muted">
                  Central Midfielder • Kit No. 23
                </p>
              </div>
              <span className="bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                Official Profile
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
