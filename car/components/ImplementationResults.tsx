import React from 'react';
import Section from './Section';

const resultsData = [
  {
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
    value: "-40%",
    title: "Redukcja Czasu Wyszukiwania",
    description: "Pracownicy spędzają o 40% mniej czasu na szukaniu potrzebnych dokumentów i danych."
  },
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    value: "-15%",
    title: "Przyspieszenie Cyklu Projektowego",
    description: "Szybszy dostęp do informacji i lepsza współpraca skracają czas realizacji projektów o 15%."
  },
  {
    icon: 'M4 4v5h5V4H4zm0 7v5h5v-5H4zm7 0v5h5v-5h-5zM11 4v5h5V4h-5z',
    value: "+60%",
    title: "Ponowne Użycie Wiedzy",
    description: "Wzrost ponownego wykorzystania istniejących rozwiązań i komponentów o 60%."
  },
  {
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    value: "+25%",
    title: "Zaangażowanie Pracowników",
    description: "Wzrost satysfakcji i zaangażowania w dzielenie się wiedzą, mierzony w ankietach wewnętrznych."
  }
];

const ImplementationResults: React.FC = () => {
  return (
    <Section
      title="Rezultaty Wdrożenia"
      subtitle="Kluczowe wskaźniki sukcesu (KPI) potwierdzające skuteczność nowego systemu."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {resultsData.map((item, index) => (
          <div key={index} className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-center transform hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center items-center mb-4">
              <div className="bg-gray-800 p-4 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                </svg>
              </div>
            </div>
            <p className="text-4xl font-bold text-cyan-400 mb-2">{item.value}</p>
            <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default ImplementationResults;
