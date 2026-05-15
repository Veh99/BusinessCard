import { lazy, Suspense, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { SystemSection } from './components/sections/SystemSection';
import { ExpertiseSection } from './components/sections/ExpertiseSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ContactSection } from './components/sections/ContactSection';

const ExperienceSection = lazy(() => import('./components/sections/ExperienceSection'));
const CaseStudySection = lazy(() => import('./components/sections/CaseStudySection'));
const StackSection = lazy(() => import('./components/sections/StackSection'));

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.22, rootMargin: '0px 0px -6% 0px' },
    );

    const observeReveals = (root: ParentNode = document) => {
      root.querySelectorAll<HTMLElement>('.reveal:not(.is-observed)').forEach((element) => {
        element.classList.add('is-observed');
        observer.observe(element);
      });
    };

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches('.reveal:not(.is-observed)')) {
              node.classList.add('is-observed');
              observer.observe(node);
            }
            observeReveals(node);
          }
        });
      });
    });

    observeReveals();
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="page-shell">
      <div className="noise-layer" aria-hidden="true" />
      <div className="ambient-layer" aria-hidden="true" />
      <Header />
      <main>
        <HeroSection />
        <SystemSection />
        <ExpertiseSection />
        <Suspense fallback={<div className="section-loader">Загружаю опыт</div>}>
          <ExperienceSection />
          <CaseStudySection />
          <ProcessSection />
          <StackSection />
        </Suspense>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
