import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { TextLink } from './ui/TextLink';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-surface/80 backdrop-blur-md text-primary font-label-caps docked top-0 z-50 sticky border-b border-primary-warm/20 flex justify-between items-center px-5 md:px-20 py-4 w-full transition-all">
      {/* Logo */}
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="font-anton text-4xl md:text-5xl text-ink tracking-tighter hover:opacity-90 transition-opacity"
      >
        MERINO 23
      </a>

      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-8 text-[14px] uppercase tracking-[0.2em] font-bold">
        <TextLink className="text-muted">
          Profile
        </TextLink>
        <TextLink
          onClick={() => scrollToSection('analytics')}
          className="text-muted"
        >
          Statistics
        </TextLink>
        <TextLink className="text-muted">
          Highlights
        </TextLink>
        <TextLink
          onClick={() => scrollToSection('gallery')}
          className="text-muted"
        >
          Gallery
        </TextLink>
      </div>

      {/* CTA Button & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button className={cn("btn-primary-sm")}>
          Connect
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-ink hover:text-primary transition-colors"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-surface border-b border-primary-warm/30 shadow-xl p-6 flex flex-col gap-5 md:hidden z-50 animate-in slide-in-from-top-2 duration-200">
          <TextLink
            onClick={() => setMobileMenuOpen(false)}
            className="text-ink py-2 text-lg font-bold border-b border-gray-100 flex justify-between w-full"
          >
            Profile <ArrowUpRight size={18} />
          </TextLink>
          <TextLink
            onClick={() => scrollToSection('analytics')}
            className="text-ink py-2 text-lg font-bold border-b border-gray-100 w-full"
          >
            Statistics
          </TextLink>
          <TextLink
            onClick={() => setMobileMenuOpen(false)}
            className="text-ink py-2 text-lg font-bold border-b border-gray-100 flex justify-between w-full"
          >
            Highlights <ArrowUpRight size={18} />
          </TextLink>
          <TextLink
            onClick={() => scrollToSection('gallery')}
            className="text-ink py-2 text-lg font-bold w-full"
          >
            Gallery
          </TextLink>
        </div>
      )}
    </nav>
  );
};
