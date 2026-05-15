import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { caseStudy } from '../../data/landingContent';
import { cn } from '../../lib/cn';
import { ScrollReveal } from '../motion/ScrollReveal';
import { CinematicImage, SceneMock } from '../ui/CinematicImage';

export default function CaseStudySection() {
  const [activeTab, setActiveTab] = useState(0);
  const active = caseStudy.tabs[activeTab];

  return (
    <section className="case-section" id="case-study">
      <ScrollReveal className="case-section__header">
        <p className="section-label">Case study</p>
        <h2>{caseStudy.title}</h2>
        <p>{caseStudy.text}</p>
      </ScrollReveal>

      <div className="case-stage">
        <div className="case-stage__copy">
          <div className="tabs" role="tablist" aria-label="Разделы кейса">
            {caseStudy.tabs.map((tab, index) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === index}
                className={cn(activeTab === index && 'is-active')}
                onClick={() => setActiveTab(index)}
                key={tab.label}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              className="tab-panel"
              key={active.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 240, damping: 28 }}
              role="tabpanel"
            >
              <h3>{active.title}</h3>
              <p>{active.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="case-stage__media">
          <CinematicImage src={caseStudy.image} alt={caseStudy.title} variant="case" />
          <AnimatePresence mode="wait">
            <motion.div
              className="case-stage__overlay"
              key={active.label}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            >
              <SceneMock variant={active.label} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
