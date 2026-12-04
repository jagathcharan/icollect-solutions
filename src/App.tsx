import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ApproachSection } from './components/ApproachSection';
import { ComplianceDeckModal } from './components/ComplianceDeckModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { Navbar } from './components/Navbar';
import { OperationsVisualSection } from './components/OperationsVisualSection';
import { PartnershipCtaSection } from './components/PartnershipCtaSection';
import { PositioningSection } from './components/PositioningSection';
import { ResponsibleRecoverySection } from './components/ResponsibleRecoverySection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { NAV_ITEMS, type ServiceKey } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<ServiceKey | ''>('');
  const [complianceModalOpen, setComplianceModalOpen] = useState(false);
  const [activePolicyTitle, setActivePolicyTitle] = useState<string | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (!element) {
      return;
    }
    const headerOffset = 88;
    const top = element.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, []);

  const handleEnquireService = useCallback(
    (serviceKey: ServiceKey) => {
      setPreselectedService(serviceKey);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar activeSection={activeSection} onNavigateSection={scrollToSection} />

      <main className="w-full pt-[5.5rem] bg-surface flex-1">
        <div className="flex flex-col w-full text-on-surface">
          <HeroSection onNavigateSection={scrollToSection} />
          <PositioningSection />
          <AboutSection />
          <ServicesSection onEnquireService={handleEnquireService} />
          <IndustriesSection />
          <ApproachSection />
          <OperationsVisualSection />
          <WhyChooseUsSection />
          <ResponsibleRecoverySection
            onOpenComplianceDeck={() => setComplianceModalOpen(true)}
          />
          <PartnershipCtaSection onNavigateSection={scrollToSection} />
          <ContactSection preselectedService={preselectedService} />
        </div>
      </main>

      <Footer
        onNavigateSection={scrollToSection}
        onOpenPolicy={(policy) => setActivePolicyTitle(policy)}
      />

      <ComplianceDeckModal
        isOpen={complianceModalOpen}
        policyTitle={activePolicyTitle}
        onClose={() => {
          setComplianceModalOpen(false);
          setActivePolicyTitle(null);
        }}
        onProceedToEnquiry={() => {
          setComplianceModalOpen(false);
          setActivePolicyTitle(null);
          scrollToSection('contact');
        }}
      />
    </div>
  );
}
