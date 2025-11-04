
import React from 'react';

const swotData = {
  strengths: [
    "Globalna rozpoznawalność marki",
    "Zaawansowane działy R&D",
    "Duży kapitał intelektualny",
    "Szeroka sieć dystrybucji"
  ],
  weaknesses: [
    "Silosy informacyjne między działami",
    "Zdecentralizowane i niespójne bazy danych",
    "Powolny obieg dokumentacji projektowej",
    "Brak kultury dzielenia się wiedzą"
  ],
  opportunities: [
    "Wzrost efektywności przez centralizację wiedzy",
    "Szybsze wdrażanie innowacji",
    "Poprawa globalnej współpracy zespołów",
    "Wykorzystanie AI do analizy danych"
  ],
  threats: [
    "Opór pracowników przed zmianami",
    "Ryzyko naruszenia bezpieczeństwa danych",
    "Szybkie zmiany technologiczne",
    "Wysokie koszty wdrożenia i utrzymania"
  ]
};

const SwotCard: React.FC<{ title: string; items: string[]; color: string; }> = ({ title, items, color }) => (
  <div className="bg-gray-900 border border-gray-800 p-6 rounded-lg">
    <h3 className={`text-2xl font-bold mb-4 ${color}`}>{title}</h3>
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <svg className={`w-5 h-5 mr-2 mt-1 flex-shrink-0 ${color}`} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span className="text-gray-300">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const SwotAnalysis: React.FC = () => {
  return (
    <div className="py-16">
      <h3 className="text-3xl font-bold text-center mb-10 text-white">Analiza SWOT</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <SwotCard title="Mocne Strony (Strengths)" items={swotData.strengths} color="text-green-400" />
        <SwotCard title="Słabe Strony (Weaknesses)" items={swotData.weaknesses} color="text-red-400" />
        <SwotCard title="Szanse (Opportunities)" items={swotData.opportunities} color="text-blue-400" />
        <SwotCard title="Zagrożenia (Threats)" items={swotData.threats} color="text-yellow-400" />
      </div>
    </div>
  );
};

export default SwotAnalysis;
