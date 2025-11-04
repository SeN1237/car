
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  activeSection: string;
}

const navItems = [
  { id: 'home', label: 'Start' },
  { id: 'introduction', label: 'Wprowadzenie' },
  { id: 'goals', label: 'Cele' },
  { id: 'scope', label: 'Zakres' },
  { id: 'practice', label: 'Praktyka' },
  { id: 'results', label: 'Rezultaty' },
];

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-sm border-b border-gray-800' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <nav className="flex items-center justify-between h-20">
          <div className="text-2xl font-bold text-white">
            <a href="#home">KM<span className="text-cyan-400">S</span></a>
          </div>
          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`text-lg font-medium transition-colors duration-300 ${activeSection === item.id ? 'text-cyan-400' : 'text-gray-300 hover:text-cyan-400'}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
