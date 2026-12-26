import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { getSectionIdFromLocation, scrollToSection } from './utils/navigation.js';
import ScrollProgress from './components/ScrollProgress.jsx';
import IntroLeafOverlay from './components/IntroLeafOverlay.jsx';
import Reveal from './components/Reveal.jsx';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import KeyHighlightsSection from './components/KeyHighlightsSection.jsx';
import WhyChooseAndSteps from './components/WhyChooseAndSteps.jsx';
import PlotDetailsSection from './components/PlotDetailsSection.jsx';
import MasterPlanSection from './components/MasterPlanSection.jsx';
import GallerySection from './components/GallerySection.jsx';
import AboutAmenitiesAndSpecs from './components/AboutAmenitiesAndSpecs.jsx';
import WalkthroughSection from './components/WalkthroughSection.jsx';
import LocationAndFaqs from './components/LocationAndFaqs.jsx';
import ContactAndBrochureSection from './components/ContactAndBrochureSection.jsx';
import Footer from './components/Footer.jsx';
import FloatingActions from './components/FloatingActions.jsx';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerQuery, setDrawerQuery] = useState('');
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    const initialSection = getSectionIdFromLocation();
    if (initialSection && initialSection !== 'home') {
      requestAnimationFrame(() => scrollToSection(initialSection, false));
    }

    const onPopState = () => {
      const section = getSectionIdFromLocation() || 'home';
      scrollToSection(section, false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  function openEnquire(prefill = '') {
    setDrawerQuery(prefill);
    setDrawerOpen(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#F6F2EA] text-[#0C2318] font-sans text-[16px] leading-[1.6] overflow-x-clip">
        <IntroLeafOverlay onComplete={handleIntroComplete} />
        <ScrollProgress />
        <Header onOpenEnquire={openEnquire} />
        <HeroSection onOpenEnquire={openEnquire} introDone={introDone} />
      <Reveal>
        <KeyHighlightsSection />
      </Reveal>
      <Reveal>
        <WhyChooseAndSteps />
      </Reveal>
      <Reveal>
        <PlotDetailsSection onOpenEnquire={openEnquire} />
      </Reveal>
      <Reveal>
        <MasterPlanSection onOpenEnquire={openEnquire} />
      </Reveal>
      <Reveal>
        <GallerySection />
      </Reveal>
      <Reveal>
        <AboutAmenitiesAndSpecs />
      </Reveal>
      <Reveal>
        <WalkthroughSection />
      </Reveal>
      <Reveal>
        <LocationAndFaqs />
      </Reveal>
      <Reveal>
        <ContactAndBrochureSection onOpenEnquire={openEnquire} />
      </Reveal>
      <Footer />
      <FloatingActions
        drawerOpen={drawerOpen}
        initialQuery={drawerQuery}
        onCloseDrawer={() => setDrawerOpen(false)}
      />
      </div>
    </MotionConfig>
  );
}
