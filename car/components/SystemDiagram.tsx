import React, { ReactNode } from 'react';

const NodeIcon: React.FC<{ path: string }> = ({ path }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2 mx-auto text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

const DiagramNode: React.FC<{ title: string; description: string; iconPath: string; className?: string }> = ({ title, description, iconPath, className }) => (
  <div className={`bg-gray-800 border-2 border-cyan-500 text-cyan-200 rounded-lg p-4 text-center shadow-lg shadow-cyan-500/10 flex flex-col justify-center items-center h-full ${className}`}>
    <NodeIcon path={iconPath} />
    <h4 className="font-bold">{title}</h4>
    <p className="text-xs text-gray-400 mt-1">{description}</p>
  </div>
);

const Arrow: React.FC<{ direction: 'down' | 'up' | 'right' | 'left' }> = ({ direction }) => {
    let classes = 'text-gray-600 font-mono text-4xl';
    if(direction === 'down') classes += ' h-12 flex items-center justify-center';
    if(direction === 'right') classes += ' w-12 flex items-center justify-center';
    
    const arrowChar = {
        down: '↓',
        up: '↑',
        right: '→',
        left: '←'
    }[direction];

    return <div className={classes}>{arrowChar}</div>
}

const SystemDiagram: React.FC = () => {
  return (
    <div className="py-24">
      <h3 className="text-3xl font-bold text-center mb-16 text-white">Schemat Systemu Zarządzania Wiedzą</h3>
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <DiagramNode 
            title="Dział R&D" 
            description="Innowacje i specyfikacje" 
            iconPath="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" 
          />
          <DiagramNode 
            title="Produkcja i Logistyka" 
            description="Dane procesowe i łańcuch dostaw"
            iconPath="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <DiagramNode 
            title="Sprzedaż i Marketing" 
            description="Analizy rynku i feedback klientów"
            iconPath="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M13 21.945A9.001 9.001 0 0013 2.055V11h8.945a9.004 9.004 0 00-8.945 10.945z"
          />
        </div>
        
        <div className="flex justify-around w-full">
            <Arrow direction="down" />
            <Arrow direction="down" />
            <Arrow direction="down" />
        </div>

        {/* Central Hub */}
        <div className="bg-cyan-900/50 border-2 border-cyan-400 text-white rounded-xl p-6 text-center shadow-xl shadow-cyan-500/20 w-full md:w-2/3 my-4 flex flex-col items-center">
          <NodeIcon path="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          <h4 className="text-2xl font-bold">Centralna Baza Wiedzy (KMS)</h4>
          <p className="text-sm text-cyan-300">Repozytorium, analityka, narzędzia współpracy</p>
        </div>
        
        <div className="flex justify-center w-full">
            <Arrow direction="down" />
        </div>

        {/* Outputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
           <DiagramNode 
            title="Zarząd" 
            description="Strategiczne dashboardy"
            iconPath="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
           <DiagramNode 
            title="Zespoły Projektowe" 
            description="Dokumentacje i standardy"
            iconPath="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
          />
           <DiagramNode 
            title="Pracownicy" 
            description="Szkolenia i najlepsze praktyki"
            iconPath="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </div>
      </div>
    </div>
  );
};

export default SystemDiagram;