/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { PageId, ServiceCategory } from './data/clinicData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [activeService, setActiveService] = useState<ServiceCategory>('all');
  const [inquiryTopic, setInquiryTopic] = useState<string>('General Inquiry');

  const handleNavigate = (page: PageId, service?: ServiceCategory) => {
    setCurrentPage(page);
    if (service) {
      setActiveService(service);
    } else if (page === 'services') {
      setActiveService('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactAboutService = (topic: string) => {
    setInquiryTopic(topic);
    handleNavigate('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A2D4D]">
      <Header
        currentPage={currentPage}
        activeService={activeService}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {currentPage === 'home' && <HomeView onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutView onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesView
            activeService={activeService}
            onSelectCategory={setActiveService}
            onContactAboutService={handleContactAboutService}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'contact' && <ContactView initialTopic={inquiryTopic} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
