import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, Clock, MapPin, Phone, Stethoscope } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CLINIC_INFO,
  PageId,
  ServiceCategory,
  WHY_CHOOSE_US,
} from '../data/clinicData';

interface AboutViewProps {
  onNavigate: (page: PageId, service?: ServiceCategory) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-[#F1F6FA] border-b border-[#DCE7F0] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#083A67] tracking-tight">
            About Our Practice
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#334E68] max-w-2xl leading-relaxed">
            Delivering integrated General Practitioner care alongside modern Xray and Ultrasound
            diagnostic imaging for patients and families in Durban.
          </p>
        </div>
      </section>

      {/* Main Overview Split */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#083A67] tracking-tight">
                Patient-Centred Care Under One Roof
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#334E68] leading-relaxed">
                Dr Eric D Ngubane &amp; Partners is a well-established medical practice dedicated to
                providing high-quality healthcare services. Our practice brings together everyday
                General Practitioner consultations with on-site Xray and Ultrasound services so that
                clinical evaluation and diagnostic imaging happen seamlessly in one location.
              </p>
              <p className="mt-4 text-[15px] sm:text-base text-[#334E68] leading-relaxed">
                Using modern medical equipment and a compassionate, respectful approach, we support
                both walk-in primary care patients and individuals referred to our imaging suites for
                accurate radiological and sonographic assessment. Your health and wellbeing remain at
                the heart of everything we do.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'all')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0089C4] hover:bg-[#0077B6] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Our Services</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#083A67] text-[#083A67] hover:bg-[#083A67] hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Contact Us</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-[#DCE7F0] bg-[#EAF3FA]">
                {!imgFailed ? (
                  <img
                    src="/assets/images/about-care.jpg"
                    alt="Doctor caring for a young patient at Dr Eric D Ngubane and Partners"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#083A67]">
                    <Stethoscope className="w-12 h-12 text-[#0089C4] mb-3" aria-hidden="true" />
                    <span className="font-display font-bold text-base">
                      {CLINIC_INFO.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Practice Pillars */}
          <div className="mt-14 pt-12 border-t border-[#DCE7F0] grid grid-cols-1 md:grid-cols-3 gap-7">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#DCE7F0] bg-[#F9FCFE] p-6"
              >
                <span className="font-display text-sm font-bold text-[#0089C4] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#083A67]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#334E68] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Why Choose Us & Hours */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-xl bg-[#EAF3FA] border border-[#D4E4F2] p-7">
              <h3 className="font-display text-2xl font-bold text-[#083A67]">
                Why Choose Us?
              </h3>
              <ul className="mt-5 space-y-3.5">
                {WHY_CHOOSE_US.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#0089C4] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-medium text-[#0A2D4D]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-[#DCE7F0] bg-white p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-[#083A67]">
                  <Clock className="w-5 h-5 text-[#0089C4]" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold">Practice Hours &amp; Location</h3>
                </div>
                <dl className="mt-5 divide-y divide-[#EAF1F7] text-sm">
                  {CLINIC_INFO.hours.map((row) => (
                    <div key={row.days} className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="font-medium text-[#0A2D4D]">{row.days}</dt>
                      <dd className="text-[#334E68] font-medium tabular-nums">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DCE7F0] flex flex-wrap items-center justify-between gap-4 text-sm text-[#334E68]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#0089C4] shrink-0" aria-hidden="true" />
                  {CLINIC_INFO.fullAddress}
                </span>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#083A67] hover:text-[#0089C4] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#0089C4] shrink-0" aria-hidden="true" />
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
