
import React from 'react';
import Section from './Section';

const Introduction: React.FC = () => {
  return (
    <Section
      title="Wprowadzenie Teoretyczne"
      subtitle="Dlaczego zarządzanie informacją i wiedzą jest kluczowe?"
    >
      <div className="max-w-4xl mx-auto bg-gray-900/50 p-8 rounded-lg border border-gray-800 backdrop-blur-sm">
        <p className="text-lg md:text-xl text-center leading-relaxed text-gray-300">
          We współczesnym, dynamicznym środowisku biznesowym, efektywne zarządzanie informacją i wiedzą jest fundamentem innowacyjności i przewagi konkurencyjnej. Umożliwia organizacjom szybsze podejmowanie trafnych decyzji, optymalizację procesów oraz lepsze wykorzystanie kapitału intelektualnego pracowników. Ostatecznie, stanowi to klucz do zrównoważonego rozwoju i adaptacji do nieustannie zmieniających się warunków rynkowych.
        </p>
      </div>
    </Section>
  );
};

export default Introduction;
