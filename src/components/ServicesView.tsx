import React from 'react';
import { CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { PageId, SERVICES_DATA, ServiceCategory } from '../data/clinicData';
import { GpServiceIcon, UltrasoundServiceIcon, XrayServiceIcon } from './ClinicIcons';

interface ServicesViewProps {
  activeService: ServiceCategory;
  onSelectCategory: (category: ServiceCategory) => void;
  onContactAboutService: (topic: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ServicesView({
  activeService,
  onSelectCategory,
  onContactAboutService,
}: ServicesViewProps) {
  const iconMap = {
    xray: <XrayServiceIcon className="w-16 h-14 shrink-0" />,
    ultrasound: <UltrasoundServiceIcon className="w-16 h-14 shrink-0" />,
    gp: <GpServiceIcon className="w-16 h-14 shrink-0" />,
  };

  const filteredServices =
    activeService === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.id === activeService);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F1F6FA] border-b border-[#DCE7F0] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#083A67] tracking-tight">
              Our Services
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#334E68] max-w-2xl leading-relaxed">
              Comprehensive Xray, Ultrasound, and General Practitioner care delivered with modern
              diagnostic technology in Durban.
            </p>
          </div>

          {/* Interactive Service Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter medical services"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#DCE7F0] rounded-xl self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Services' },
                { id: 'xray', label: 'Xray Services' },
                { id: 'ultrasound', label: 'Ultrasound Services' },
                { id: 'gp', label: 'GP Services' },
              ] as const
            ).map((tab) => {
              const selected = activeService === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => onSelectCategory(tab.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#083A67] text-white'
                      : 'text-[#334E68] hover:text-[#083A67] hover:bg-[#F1F6FA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Detail Sections */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="rounded-xl border border-[#DCE7F0] bg-white overflow-hidden"
            >
              <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Summary */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-[#F1F6FA] border border-[#DCE7F0]">
                        {iconMap[service.id]}
                      </div>
                      <div>
                        <h2 className="font-display text-2xl font-bold text-[#083A67]">
                          {service.title}
                        </h2>
                        <p className="text-sm font-medium text-[#0089C4] mt-0.5">
                          {service.shortDesc}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-[15px] text-[#334E68] leading-relaxed">
                      {service.lead}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#EAF1F7] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#5C748C]">
                      {service.turnaround}
                    </span>
                    <button
                      type="button"
                      onClick={() => onContactAboutService(service.title)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0089C4] hover:bg-[#0077B6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inquire About {service.title}</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Right Capabilities & Preparation */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="rounded-xl bg-[#F9FCFE] border border-[#DCE7F0] p-6">
                    <h3 className="font-display text-base font-bold text-[#083A67]">
                      What We Offer
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-[#0089C4] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span className="text-sm text-[#334E68] leading-snug">{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[#EAF3FA] border border-[#D4E4F2] p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[#083A67]">
                        <Info className="w-4 h-4 text-[#0089C4] shrink-0" aria-hidden="true" />
                        <h3 className="font-display text-base font-bold">
                          Patient Preparation
                        </h3>
                      </div>
                      <p className="mt-3 text-sm text-[#0A2D4D] leading-relaxed">
                        {service.preparation}
                      </p>
                    </div>

                    <p className="mt-5 pt-4 border-t border-[#CADAE8] text-xs text-[#334E68]">
                      Need referral or preparation guidance? Call{' '}
                      <a
                        href="tel:+27314651234"
                        className="font-semibold text-[#083A67] underline underline-offset-2 tabular-nums"
                      >
                        (031) 465 1234
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
