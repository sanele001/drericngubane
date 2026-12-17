import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO, PageId, ServiceCategory } from '../data/clinicData';
import { PracticeLogoMark } from './ClinicIcons';

interface HeaderProps {
  currentPage: PageId;
  activeService: ServiceCategory;
  onNavigate: (page: PageId, service?: ServiceCategory) => void;
}

export function Header({ currentPage, activeService, onNavigate }: HeaderProps) {
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (page: PageId, service?: ServiceCategory) => {
    onNavigate(page, service);
    setServicesMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="w-full bg-white shadow-sm relative z-40">
      {/* Top Practice Information Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0089C4] rounded-md"
        >
          <PracticeLogoMark className="w-11 h-10 sm:w-13 sm:h-11 shrink-0" />
          <div>
            <span className="block font-display text-lg sm:text-[22px] font-bold tracking-tight text-[#083A67] leading-tight whitespace-nowrap">
              {CLINIC_INFO.name}
            </span>
            <span className="block text-xs sm:text-sm font-medium text-[#0089C4] leading-snug whitespace-nowrap">
              {CLINIC_INFO.subtitle}
            </span>
          </div>
        </button>

        {/* Contact Summary & Action (Desktop) */}
        <div className="hidden lg:flex items-center gap-7 shrink-0">
          <a
            href={CLINIC_INFO.phoneHref}
            className="flex items-center gap-2.5 text-[#083A67] hover:text-[#0089C4] transition-colors whitespace-nowrap"
          >
            <Phone className="w-5 h-5 text-[#083A67] shrink-0" aria-hidden="true" />
            <div>
              <span className="block font-display text-base font-bold leading-tight tabular-nums">
                {CLINIC_INFO.phone}
              </span>
              <span className="block text-xs text-[#5C748C] leading-tight">Call us today</span>
            </div>
          </a>

          <div className="h-8 w-px bg-[#DCE7F0]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="flex items-center gap-2.5 text-left text-[#083A67] hover:text-[#0089C4] transition-colors whitespace-nowrap"
          >
            <MapPin className="w-5 h-5 text-[#083A67] shrink-0" aria-hidden="true" />
            <div className="text-xs leading-snug text-[#334E68]">
              <span className="block font-medium text-[#083A67]">{CLINIC_INFO.addressLine1}</span>
              <span className="block">{CLINIC_INFO.addressLine2}</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="px-5 py-2.5 rounded-full bg-[#083A67] hover:bg-[#0D4B82] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0089C4]"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#083A67] text-white hover:bg-[#0D4B82] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Primary Navy Navigation Strip (Desktop / Tablet) */}
      <nav
        aria-label="Primary navigation"
        className="hidden md:block bg-[#083A67] text-white border-t border-[#0D4B82]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-[#119DD4] text-white'
                  : 'text-white/95 hover:bg-[#0D4B82] hover:text-white'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'about'
                  ? 'bg-[#119DD4] text-white'
                  : 'text-white/95 hover:bg-[#0D4B82] hover:text-white'
              }`}
            >
              About Us
            </button>

            {/* Our Services Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                aria-expanded={servicesMenuOpen}
                aria-haspopup="true"
                onClick={() => setServicesMenuOpen((prev) => !prev)}
                className={`px-6 py-3.5 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currentPage === 'services'
                    ? 'bg-[#119DD4] text-white'
                    : 'text-white/95 hover:bg-[#0D4B82] hover:text-white'
                }`}
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    servicesMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesMenuOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full w-60 bg-white text-[#0A2D4D] rounded-b-lg shadow-lg border border-[#DCE7F0] py-1.5 z-50"
                >
                  {(
                    [
                      { id: 'all', label: 'All Services Overview' },
                      { id: 'xray', label: 'Xray Services' },
                      { id: 'ultrasound', label: 'Ultrasound Services' },
                      { id: 'gp', label: 'GP Services' },
                    ] as const
                  ).map((item) => {
                    const isSelected = currentPage === 'services' && activeService === item.id;
                    return (
                      <button
                        key={item.id}
                        role="menuitem"
                        type="button"
                        onClick={() => handleNavClick('services', item.id)}
                        className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#EAF3FA] text-[#0077B6] font-semibold'
                            : 'hover:bg-[#F3F8FC] text-[#0A2D4D]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`px-6 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentPage === 'contact'
                  ? 'bg-[#119DD4] text-white'
                  : 'text-white/95 hover:bg-[#0D4B82] hover:text-white'
              }`}
            >
              Contact Us
            </button>
          </div>

          <span className="hidden lg:inline-block text-xs text-white/80 tracking-wide whitespace-nowrap">
            Mon – Fri 08:00 – 17:00 · Sat 08:00 – 13:00
          </span>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#083A67] text-white border-t border-[#0D4B82] px-4 py-3 space-y-1"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold ${
              currentPage === 'home' ? 'bg-[#119DD4] text-white' : 'hover:bg-[#0D4B82]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('about')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold ${
              currentPage === 'about' ? 'bg-[#119DD4] text-white' : 'hover:bg-[#0D4B82]'
            }`}
          >
            About Us
          </button>
          <div className="pt-1 pb-1">
            <button
              type="button"
              onClick={() => handleNavClick('services', 'all')}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold ${
                currentPage === 'services' ? 'bg-[#119DD4] text-white' : 'hover:bg-[#0D4B82]'
              }`}
            >
              Our Services
            </button>
            <div className="pl-4 mt-1 space-y-1 border-l border-white/20 ml-4">
              <button
                type="button"
                onClick={() => handleNavClick('services', 'xray')}
                className="w-full text-left px-3 py-2 text-sm text-white/90 hover:text-white rounded"
              >
                Xray Services
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('services', 'ultrasound')}
                className="w-full text-left px-3 py-2 text-sm text-white/90 hover:text-white rounded"
              >
                Ultrasound Services
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('services', 'gp')}
                className="w-full text-left px-3 py-2 text-sm text-white/90 hover:text-white rounded"
              >
                GP Services
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold ${
              currentPage === 'contact' ? 'bg-[#119DD4] text-white' : 'hover:bg-[#0D4B82]'
            }`}
          >
            Contact Us
          </button>

          <div className="pt-3 mt-2 border-t border-white/15 flex flex-col gap-2 text-xs text-white/85 px-2 pb-1">
            <a href={CLINIC_INFO.phoneHref} className="inline-flex items-center gap-2 py-1">
              <Phone className="w-4 h-4 text-[#119DD4]" aria-hidden="true" />
              <span className="tabular-nums font-semibold">{CLINIC_INFO.phone}</span>
            </a>
            <span className="inline-flex items-center gap-2 py-1">
              <MapPin className="w-4 h-4 text-[#119DD4]" aria-hidden="true" />
              <span>{CLINIC_INFO.fullAddress}</span>
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
