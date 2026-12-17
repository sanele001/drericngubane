import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, PageId } from '../data/clinicData';
import { HeartbeatLine } from './ClinicIcons';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#083A67] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Left: ECG Line & Practice Motto */}
          <div className="flex items-center gap-4">
            <HeartbeatLine className="w-24 sm:w-28 h-8 shrink-0" />
            <p className="font-display text-base sm:text-lg font-medium italic tracking-wide text-white/95">
              {CLINIC_INFO.tagline}
            </p>
          </div>

          <div className="hidden lg:block h-8 w-px bg-white/20" aria-hidden="true" />

          {/* Right: Address, Phone & Contact Link */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <div className="flex items-center gap-2 text-sm text-white/90">
              <MapPin className="w-4 h-4 text-[#119DD4] shrink-0" aria-hidden="true" />
              <span>{CLINIC_INFO.fullAddress}</span>
            </div>

            <a
              href={CLINIC_INFO.phoneHref}
              className="flex items-center gap-2 text-sm font-medium text-white hover:text-[#119DD4] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#119DD4] shrink-0" aria-hidden="true" />
              <span>{CLINIC_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-lg bg-[#0089C4] hover:bg-[#119DD4] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Quiet Site Navigation Mirror & Legal Notice */}
        <div className="mt-5 pt-4 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/75">
          <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Our Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
