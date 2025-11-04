
import React from 'react';
import Section from './Section';

const scopeItems = [
  "Analiza obecnego stanu zarządzania w organizacji (Analiza SWOT).",
  "Określenie potrzeb informacyjnych i technologicznych instytucji.",
  "Zaprojektowanie architektury i funkcjonalności systemu zarządzania wiedzą.",
  "Wdrożenie systemu (oprogramowanie, integracje, migracja danych).",
  "Przygotowanie i realizacja planu szkoleń oraz warsztatów dla pracowników.",
  "Ocena skuteczności wdrożenia przy użyciu modelu oceny dojrzałości."
];

const Scope: React.FC = () => {
  return (
    <Section
      title="Zakres Projektu"
      subtitle="Kluczowe etapy realizacji projektu od analizy po ocenę wdrożenia."
    >
      <div className="max-w-3xl mx-auto">
        <div className="relative border-l-2 border-cyan-500 pl-10">
          {scopeItems.map((item, index) => (
            <div key={index} className="mb-10">
              <div className="absolute -left-4 top-1 w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center text-black font-bold">
                {index + 1}
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 ml-4">
                <p className="text-lg text-gray-300">{item}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Scope;
