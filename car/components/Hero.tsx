
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center text-center">
      <div className="max-w-4xl">
        <h1 
          className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 animate-fade-in-up"
          style={{ animationDelay: '100ms' }}
        >
          Projekt Systemu Zarządzania Wiedzą
        </h1>
        <p 
          className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in-up"
          style={{ animationDelay: '300ms' }}
        >
          Proces tworzenia i wdrożenia w globalnym przedsiębiorstwie motoryzacyjnym.
        </p>
        <p 
          className="text-sm text-gray-500 animate-fade-in-up"
          style={{ animationDelay: '500ms' }}
        >
          Projekt Egzaminacyjny Menedżerski
        </p>
      </div>
    </section>
  );
};

export default Hero;