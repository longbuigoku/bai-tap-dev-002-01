import React, { useState } from 'react';
import { ExternalLink, Eye, Trophy } from 'lucide-react';
import { cn } from '../lib/utils';
import { FilterPill } from './ui/FilterPill';
import { GALLERY_MOMENTS } from '../data/merinoData';

export const TopMomentsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Goal', 'Match', 'Trophy', 'Training'];

  const filteredMoments =
    selectedCategory === 'All'
      ? GALLERY_MOMENTS
      : GALLERY_MOMENTS.filter((m) => m.category === selectedCategory);

  const mainMoment = GALLERY_MOMENTS[0];

  return (
    <section id="gallery" className="px-5 md:px-20 py-20 bg-surface">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="space-y-2">
            <span className={cn("section-badge")}>
              Gallery
            </span>
            <h2 className="font-anton text-5xl md:text-7xl text-ink uppercase tracking-tight">
              Top Moments
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 bg-border/60 p-1 rounded-full text-xs font-bold font-hanken">
              {categories.map((cat) => (
                <FilterPill
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  active={selectedCategory === cat}
                >
                  {cat}
                </FilterPill>
              ))}
            </div>

            <button className="flex items-center gap-2 text-sm font-bold text-ink hover:text-primary transition-colors group">
              <span className="border-b border-ink/30 group-hover:border-primary">View all moments</span>
              <ExternalLink size={16} className="text-muted group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {/* Main Hero Moment Card (Spans 2 Columns) */}
          <div
            className="md:col-span-2 aspect-square rounded-xl overflow-hidden bg-muted-bg relative group cursor-pointer border border-primary-warm/30 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <img
              src={mainMoment.imageUrl}
              alt={mainMoment.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity" />

            {/* Content overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white flex flex-col justify-end space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-primary text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider">
                  {mainMoment.category}
                </span>
                <span className="text-xs text-white/80 font-hanken">
                  {mainMoment.date}
                </span>
              </div>
              <h3 className="font-anton text-2xl md:text-3xl uppercase tracking-wide leading-snug">
                {mainMoment.title}
              </h3>
              <p className="text-sm text-white/90 font-hanken line-clamp-2">
                {mainMoment.caption}
              </p>
            </div>

            {/* Hover Eye indicator */}
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <Eye size={18} />
            </div>
          </div>

          {/* Secondary Grid Items */}
          {filteredMoments.slice(1, 3).map((moment, index) => (
            <div
              key={moment.id}
              className={`group relative overflow-hidden rounded-xl cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-white ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
            >
              <img
                src={moment.imageUrl}
                alt={moment.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <span className="text-[10px] bg-white/20 backdrop-blur-md px-2 py-0.5 rounded uppercase font-bold text-white mb-1 inline-block">
                  {moment.category}
                </span>
                <h4 className="font-anton text-lg uppercase leading-tight line-clamp-2">
                  {moment.title}
                </h4>
              </div>
            </div>
          ))}

          {/* If there are fewer than 3 secondary items, render placeholder feature cards */}
          {filteredMoments.length < 3 &&
            Array.from({ length: 3 - filteredMoments.length }).map((_, i) => (
              <div
                key={i}
                onClick={onOpenGalleryModal}
                className="aspect-square rounded-xl overflow-hidden bg-border flex flex-col items-center justify-center p-6 text-center group cursor-pointer hover:bg-muted-bg transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-surface-alt flex items-center justify-center mb-3 text-muted group-hover:text-primary group-hover:scale-110 transition-all">
                  <Trophy size={24} />
                </div>
                <p className="font-anton text-lg uppercase text-ink">
                  View Full Gallery
                </p>
                <p className="font-hanken text-xs text-muted mt-1">
                  Explore 20+ career moments & trophies
                </p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};
