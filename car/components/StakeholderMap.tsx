
import React from 'react';

// Updated data structure for the automotive industry
const centralNode = {
  id: 'central',
  label: 'AutoCore Global',
  type: 'organization',
  isCentral: true,
};

const nodes = [
  // People nodes (blue) - Key personnel in an automotive company
  { id: 'p1', label: 'Dr. Elena Schmidt', details: 'Head of R&D', type: 'person', angle: 15, distance: 85 },
  { id: 'p2', label: 'Kenji Tanaka', details: 'Chief Designer', type: 'person', angle: 45, distance: 70 },
  { id: 'p3', label: 'Marcus Thorne', details: 'VP Manufacturing', type: 'person', angle: 75, distance: 90 },
  { id: 'p4', label: 'Javier Rossi', details: 'Supply Chain Director', type: 'person', angle: 110, distance: 75 },
  { id: 'p5', label: 'Li Wei', details: 'Head of China Ops', type: 'person', angle: 140, distance: 95 },
  { id: 'p6', label: 'Sarah Jenkins', details: 'Marketing Director', type: 'person', angle: 180, distance: 80 },
  { id: 'p7', label: 'Anand Kumar', details: 'Chief Engineer', type: 'person', angle: 220, distance: 70 },
  { id: 'p8', label: 'Chloe Dubois', details: 'Head of EV Division', type: 'person', angle: 260, distance: 90 },
  { id: 'p9', label: 'Mateusz Nowak', details: 'Logistics Manager', type: 'person', angle: 295, distance: 75 },
  { id: 'p10', label: 'Ben Carter', details: 'Quality Assurance', type: 'person', angle: 335, distance: 85 },
  
  // Organization nodes (orange) - Suppliers, partners, regulatory bodies
  { id: 'o1', label: 'Bosch Automotive', details: 'Electronics Supplier', type: 'organization', angle: 0, distance: 120 },
  { id: 'o2', label: 'Continental AG', details: 'Systems Supplier', type: 'organization', angle: 30, distance: 110 },
  { id: 'o3', label: 'Euro NCAP', details: 'Safety Partner', type: 'organization', angle: 60, distance: 125 },
  { id: 'o4', label: 'Penske Automotive', details: 'Dealer Network', type: 'organization', angle: 90, distance: 115 },
  { id: 'o5', label: 'Fraunhofer Institute', details: 'R&D Partner', type: 'organization', angle: 120, distance: 120 },
  { id: 'o6', label: 'CATL', details: 'Battery Supplier', type: 'organization', angle: 155, distance: 110 },
  { id: 'o7', label: 'ACEA', details: 'Industry Association', type: 'organization', angle: 195, distance: 125 },
  { id: 'o8', label: 'ZF Friedrichshafen', details: 'Drivetrain Supplier', type: 'organization', angle: 235, distance: 115 },
  { id: 'o9', label: 'Waymo', details: 'Autonomous Partner', type: 'organization', angle: 275, distance: 100 },
  { id: 'o10', label: 'NHTSA', details: 'Regulatory Body', type: 'organization', angle: 305, distance: 120 },
  { id: 'o11', label: 'Michelin', details: 'Tire Supplier', type: 'organization', angle: 345, distance: 115 },
];


const NodeIcon: React.FC<{ type: 'person' | 'organization' }> = ({ type }) => {
  if (type === 'person') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
      <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h2.114a4 4 0 002.789-.952l.05-.025a2 2 0 001.106-1.79v-5.43a2 2 0 00-1.106-1.79l-.05-.025a4 4 0 00-2.789-.952H8.943a4 4 0 00-2.789.952l-.05.025a2 2 0 00-1.106 1.79zM18 10.5a1.5 1.5 0 11-3 0v6a1.5 1.5 0 013 0v-6z" />
    </svg>
  );
};


const StakeholderMap: React.FC = () => {
    
  const getPosition = (angle: number, distance: number) => {
    const rad = (angle - 90) * (Math.PI / 180); // Adjust angle to start from top
    const x = 50 + distance * 0.45 * Math.cos(rad);
    const y = 50 + distance * 0.45 * Math.sin(rad);
    return { x, y };
  };

  return (
    <div className="py-24">
      <h3 className="text-3xl font-bold text-center mb-4 text-white">Mapa Powiązań i Interesariuszy</h3>
       <p className="text-lg text-center text-gray-400 mb-16 max-w-3xl mx-auto">Wizualizacja złożonej sieci relacji personalnych i organizacyjnych, kluczowych dla przepływu informacji w firmie.</p>
      <div className="relative w-full max-w-5xl mx-auto aspect-square bg-gray-900/30 rounded-full border border-gray-800">
        <svg className="absolute top-0 left-0 w-full h-full" style={{ zIndex: 1 }}>
          {nodes.map(node => {
            const pos = getPosition(node.angle, node.distance);
            return (
              <line
                key={`line-${node.id}`}
                x1="50%"
                y1="50%"
                x2={`${pos.x}%`}
                y2={`${pos.y}%`}
                stroke="rgba(107, 114, 128, 0.4)"
                strokeWidth="1"
              />
            );
          })}
        </svg>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center" style={{ zIndex: 10 }}>
            <div className="flex flex-col items-center justify-center w-32 h-32 bg-gray-800 border-2 border-orange-500 rounded-full shadow-lg shadow-orange-500/20">
                <NodeIcon type="organization" />
                <span className="font-bold text-sm mt-1 text-orange-300">{centralNode.label}</span>
            </div>
        </div>
        
        {nodes.map(node => {
          const pos = getPosition(node.angle, node.distance);
          const isOrg = node.type === 'organization';
          const nodeColor = isOrg ? 'border-orange-500 text-orange-300' : 'border-blue-500 text-blue-300';
          const shadowColor = isOrg ? 'shadow-orange-500/20' : 'shadow-blue-500/20';

          return (
            <div
              key={node.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-center flex flex-col items-center"
              style={{ left: `${pos.x}%`, top: `${pos.y}%`, zIndex: 5 }}
            >
              <div className={`flex items-center justify-center w-12 h-12 bg-gray-800 border-2 rounded-full shadow-lg ${nodeColor} ${shadowColor}`}>
                  <NodeIcon type={node.type as 'person' | 'organization'} />
              </div>
              <div className="mt-2 text-xs w-28">
                <p className={`font-semibold ${isOrg ? 'text-orange-300' : 'text-blue-300'}`}>{node.label}</p>
                {node.details && <p className="text-gray-400">{node.details}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StakeholderMap;