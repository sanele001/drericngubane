import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Stethoscope } from 'lucide-react';
import { PageId, SERVICES_DATA, ServiceCategory, WHY_CHOOSE_US } from '../data/clinicData';
import { GpServiceIcon, UltrasoundServiceIcon, XrayServiceIcon } from './ClinicIcons';

interface HomeViewProps {
  onNavigate: (page: PageId, service?: ServiceCategory) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const serviceIconMap = {
    xray: <XrayServiceIcon className="w-14 h-12 shrink-0" />,
    ultrasound: <UltrasoundServiceIcon className="w-14 h-12 shrink-0" />,
    gp: <GpServiceIcon className="w-14 h-12 shrink-0" />,
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#F3F7FB] overflow-hidden border-b border-[#DCE7F0]">
        {/* Right-aligned clinical diagnostic image with smooth left gradient blend */}
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-[64%] relative h-64 sm:h-80 lg:h-auto">
          {!heroImgFailed ? (
            <img
              src="/assets/images/hero-clinic.jpg"
              alt="Doctor reviewing chest X-ray and ultrasound diagnostic scans in our Durban clinic"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#DCEAF6] to-[#BBD6EC] flex items-center justify-center">
              <Stethoscope className="w-16 h-16 text-[#083A67]/40" aria-hidden="true" />
            </div>
          )}
          {/* Left-to-right gradient scrim ensuring 4.5:1+ contrast for desktop typography */}
          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#F3F7FB] via-[#F3F7FB]/80 via-28% to-transparent"
            aria-hidden="true"
          />
          <div
            className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#F3F7FB]/40 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Copy Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="max-w-lg">
            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-[#083A67] text-balance">
              Your Health,{' '}
              <span className="block text-[#0089C4]">Our Priority</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg font-medium text-[#0A2D4D] leading-relaxed max-w-md">
              Comprehensive Xray, Ultrasound and GP Services under one roof.
            </p>

            <div className="mt-5 w-32 h-[2px] bg-[#0089C4]" aria-hidden="true" />

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('services', 'all')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0089C4] hover:bg-[#0077B6] text-white text-sm sm:text-base font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#083A67]"
              >
                <span>Explore Our Services</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Services Strip */}
      <section aria-label="Core Medical Services" className="bg-[#F1F6FA] border-b border-[#DCE7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#CADAE8]">
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onNavigate('services', service.id)}
                className="flex items-start gap-4 py-7 md:px-6 first:md:pl-0 last:md:pr-0 text-left group hover:bg-[#E8F1F8]/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0089C4]"
              >
                <div className="pt-0.5 transition-transform duration-150 group-hover:scale-105">
                  {serviceIconMap[service.id]}
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#083A67] group-hover:text-[#0089C4] transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#334E68] leading-relaxed max-w-xs">
                    {service.shortDesc}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* About Our Practice & Why Choose Us */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: About Our Practice */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#083A67] tracking-tight">
                  About Our Practice
                </h2>
                <p className="mt-4 text-[15px] text-[#334E68] leading-relaxed">
                  Dr Eric D Ngubane &amp; Partners is a well-established medical practice dedicated to
                  providing high-quality healthcare services. Our practice offers professional GP
                  consultations, along with Xray and Ultrasound services, using modern equipment and
                  a patient-centred approach.
                </p>
                <p className="mt-3 text-[15px] text-[#334E68] leading-relaxed">
                  Your health and wellbeing are at the heart of what we do.
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#083A67] text-[#083A67] hover:bg-[#083A67] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0089C4]"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Center Column: Patient Care Photography */}
            <div className="lg:col-span-4">
              <div className="h-full min-h-[240px] rounded-xl overflow-hidden border border-[#DCE7F0] bg-[#EAF3FA]">
                {!aboutImgFailed ? (
                  <img
                    src="/assets/images/about-care.jpg"
                    alt="Doctor smiling warmly while consulting with a young patient"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#083A67]">
                    <Stethoscope className="w-10 h-10 text-[#0089C4] mb-2" aria-hidden="true" />
                    <span className="font-display font-semibold text-sm">
                      Patient-Centred Care
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Why Choose Us? */}
            <div className="lg:col-span-4">
              <div className="h-full rounded-xl bg-[#EAF3FA] border border-[#D4E4F2] p-6 sm:p-7 flex flex-col justify-center">
                <h2 className="font-display text-2xl sm:text-[26px] font-bold text-[#083A67] tracking-tight">
                  Why Choose Us?
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {WHY_CHOOSE_US.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#0089C4] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] font-medium text-[#0A2D4D] leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
