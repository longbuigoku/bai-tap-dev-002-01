import React from 'react';
import { Share2, Mail, Film, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';
import { IconButton } from './ui/IconButton';
import { TextLink } from './ui/TextLink';

export const FooterSection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-footer-bg text-muted font-hanken text-base grid grid-cols-1 md:grid-cols-2 gap-12 px-5 md:px-20 py-24 w-full relative overflow-hidden border-t border-border">
      {/* Ghost Background Text */}
      <div className="font-anton text-[100px] sm:text-[140px] md:text-[180px] opacity-5 absolute -top-10 left-10 hidden lg:block select-none pointer-events-none text-ink leading-none whitespace-nowrap">
        MIKEL MERINO
      </div>

      {/* Left Column */}
      <div className="space-y-6 relative z-10">
        <div className="space-y-4">
          <p className={cn("section-badge")}>
            Connect with Merino
          </p>

          <div className="flex gap-4">
            <IconButton
              icon={Share2}
              title="Share Profile"
            />
            <IconButton
              icon={Mail}
              title="Contact / Email"
            />
            <IconButton
              icon={Film}
              title="Watch Highlights"
            />
          </div>

          <p className="max-w-xs mt-8 text-sm text-muted font-hanken">
            © 2024 Mikel Merino. All rights reserved. Professional Midfielder.
          </p>
        </div>
      </div>

      {/* Right Column Links */}
      <div className="grid grid-cols-2 gap-8 relative z-10 font-hanken text-sm">
        <div className="flex flex-col gap-2.5">
          <span className="font-hanken text-xs font-bold text-ink uppercase tracking-wider mb-2">
            Navigation
          </span>
          <TextLink>
            Profile
          </TextLink>
          <TextLink onClick={() => scrollToSection('analytics')}>
            Statistics
          </TextLink>
          <TextLink>
            Highlights
          </TextLink>
          <TextLink>
            Gallery
          </TextLink>

          <div className="mt-4 flex flex-col gap-2 pt-4 border-t border-border">
            <TextLink href="#">
              Privacy Policy
            </TextLink>
            <TextLink href="#">
              Terms of Service
            </TextLink>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="font-hanken text-xs font-bold text-ink uppercase tracking-wider mb-2">
            Affiliates
          </span>
          <TextLink
            href="https://www.arsenal.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Arsenal FC Official <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </TextLink>
          <TextLink>
            Contact Media
          </TextLink>
          <TextLink
            href="https://www.rfef.es"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 pt-4 border-t border-border"
          >
            Spanish Football Federation <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </TextLink>
        </div>
      </div>
    </footer>
  );
};
