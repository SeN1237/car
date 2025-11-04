
import React from 'react';
import Section from './Section';

const goals = [
  {
    title: "Centralizacja Wiedzy",
    description: "Stworzenie jednego, łatwo dostępnego repozytorium dla kluczowych informacji, standardów i dobrych praktyk w firmie."
  },
  {
    title: "Usprawnienie Obiegu Informacji",
    description: "Przyspieszenie przepływu dokumentów i danych między działami, redukując opóźnienia i błędy komunikacyjne."
  },
  {
    title: "Zwiększenie Efektywności Pracy",
    description: "Umożliwienie pracownikom szybszego dostępu do potrzebnych zasobów, co skraca czas realizacji zadań."
  },
  {
    title: "Wspieranie Decyzji",
    description: "Dostarczanie danych i analiz wspierających procesy decyzyjne na wszystkich szczeblach zarządzania."
  },
  {
    title: "Kultura Dzielenia się Wiedzą",
    description: "Promowanie współpracy i wymiany doświadczeń, budując organizację uczącą się i otwartą na innowacje."
  }
];

const Goals: React.FC = () => {
  return (
    <Section
      title="Cele Projektu"
      subtitle="Pięć filarów strategicznych dla transformacji zarządzania wiedzą w organizacji."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {goals.map((goal, index) => (
          <div key={index} className="bg-gray-900 border border-gray-800 rounded-lg p-6 transform hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-2xl font-bold text-cyan-400 mb-3">{goal.title}</h3>
            <p className="text-gray-400">{goal.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Goals;
