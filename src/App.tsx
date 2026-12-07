'use client';

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

import { HomePage } from './views/HomePage';
import { AboutPage } from './views/AboutPage';
import { ServicesPage } from './views/ServicesPage';
import { ProjectsPage } from './views/ProjectsPage';
import { GalleryPage } from './views/GalleryPage';
import { JournalPage } from './views/JournalPage';
import { ContactPage } from './views/ContactPage';

import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ArticleDetailModal } from './components/ArticleDetailModal';
import { ProjectInquiryModal } from './components/ProjectInquiryModal';

import type { Service, Project, Article } from './data/studioData';

export function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [scrollToFormOnContact, setScrollToFormOnContact] = useState<boolean>(false);

  const handlePageChange = (page: string) => {
    setScrollToFormOnContact(false);
    setActivePage(page);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const scrollToFormSection = () => {
    const el = document.getElementById('form-section') || document.getElementById('contact-form');
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      const nameInput = document.getElementById('contact-form-name') as HTMLInputElement | null;
      nameInput?.focus({ preventScroll: true });
    }
  };

  const handleBookConsultation = () => {
    if (activePage === 'contact') {
      scrollToFormSection();
    } else {
      setScrollToFormOnContact(true);
      setActivePage('contact');
    }
  };

  // Modals state
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState<boolean>(false);
  const [inquiryServiceTitle, setInquiryServiceTitle] = useState<string>('');

  const handleOpenInquiry = (serviceTitle: string = '') => {
    setInquiryServiceTitle(serviceTitle);
    setIsInquiryOpen(true);
  };

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <HomePage
            setActivePage={handlePageChange}
            onSelectService={setSelectedService}
            onSelectProject={setSelectedProject}
            onSelectArticle={setSelectedArticle}
            onOpenInquiry={(serviceTitle?: string) => handleOpenInquiry(serviceTitle)}
            onBookConsultation={handleBookConsultation}
          />
        );
      case 'about':
        return (
          <AboutPage
            onOpenInquiry={handleBookConsultation}
          />
        );
      case 'services':
        return (
          <ServicesPage
            onSelectService={setSelectedService}
            onOpenInquiry={handleBookConsultation}
          />
        );
      case 'projects':
        return (
          <ProjectsPage
            onSelectProject={setSelectedProject}
            onOpenInquiry={handleBookConsultation}
          />
        );
      case 'gallery':
        return (
          <GalleryPage
            onOpenInquiry={handleBookConsultation}
          />
        );
      case 'journal':
        return (
          <JournalPage
            onSelectArticle={setSelectedArticle}
          />
        );
      case 'contact':
        return (
          <ContactPage
            autoScrollToForm={scrollToFormOnContact}
          />
        );
      default:
        return (
          <HomePage
            setActivePage={handlePageChange}
            onSelectService={setSelectedService}
            onSelectProject={setSelectedProject}
            onSelectArticle={setSelectedArticle}
            onOpenInquiry={(serviceTitle?: string) => handleOpenInquiry(serviceTitle)}
            onBookConsultation={handleBookConsultation}
          />
        );
    }
  };

  return (
    <div className="bg-white min-h-screen text-[#181818] flex flex-col justify-between selection:bg-[#1468a2] selection:text-white">
      {/* Global Navigation Header */}
      <Navbar
        activePage={activePage}
        setActivePage={handlePageChange}
        onOpenInquiry={(serviceTitle?: string) => handleOpenInquiry(serviceTitle)}
        onBookConsultation={handleBookConsultation}
      />

      {/* Main Page View */}
      <main className="flex-grow">
        {renderCurrentPage()}
      </main>

      {/* Global Footer */}
      <Footer
        setActivePage={handlePageChange}
        onOpenInquiry={() => handleOpenInquiry()}
        onBookConsultation={handleBookConsultation}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Global Interactive Modals */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onOpenInquiryForService={(title) => handleOpenInquiry(title)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenInquiry={() => handleOpenInquiry()}
      />

      <ArticleDetailModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenInquiry={handleBookConsultation}
      />

      <ProjectInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        preselectedService={inquiryServiceTitle}
      />
    </div>
  );
}

export default App;
