
import React, { ReactNode } from 'react';

interface SectionProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, subtitle, children }) => {
  return (
    <section className="py-24">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cyan-400">{title}</h2>
        <p className="text-lg text-gray-400 max-w-3xl mx-auto">{subtitle}</p>
      </div>
      {children}
    </section>
  );
};

export default Section;
