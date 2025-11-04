
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Goals from './components/Goals';
import Scope from './components/Scope';
import SwotAnalysis from './components/SwotAnalysis';
import ImplementationResults from './components/ImplementationResults';
import StakeholderMap from './components/StakeholderMap';
import WorldMap from './components/WorldMap';
import SystemDiagram from './components/SystemDiagram';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    introduction: useRef<HTMLDivElement>(null),
    goals: useRef<HTMLDivElement>(null),
    scope: useRef<HTMLDivElement>(null),
    practice: useRef<HTMLDivElement>(null),
    results: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -70% 0px' }
    );

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      Object.values(sectionRefs).forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  return (
    <div className="bg-black min-h-screen font-sans text-gray-200">
      <Header activeSection={activeSection} />
      <main className="container mx-auto px-4 md:px-8">
        <div id="home" ref={sectionRefs.home}>
          <Hero />
        </div>
        <div id="introduction" ref={sectionRefs.introduction}>
          <Introduction />
        </div>
        <div id="goals" ref={sectionRefs.goals}>
          <Goals />
        </div>
        <div id="scope" ref={sectionRefs.scope}>
          <Scope />
        </div>
        <div id="practice" ref={sectionRefs.practice} className="pt-24">
           <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-cyan-400">Część Praktyczna</h2>
           <p className="text-lg text-center text-gray-400 mb-12 max-w-3xl mx-auto">Analiza wybranego przedsiębiorstwa - globalnego producenta samochodów, jako studium przypadku dla wdrożenia systemu.</p>
          <SwotAnalysis />
          <StakeholderMap />
          <SystemDiagram />
          <WorldMap />
        </div>
        <div id="results" ref={sectionRefs.results}>
          <ImplementationResults />
        </div>
      </main>
      <footer className="text-center py-8 mt-16 border-t border-gray-800">
        <p className="text-gray-500">&copy; 2024 Projekt Menedżerski. Wszelkie prawa zastrzeżone.</p>
      </footer>
    </div>
  );
};

export default App;
