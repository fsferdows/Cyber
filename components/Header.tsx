
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-cyber-surface/50 backdrop-blur-md border-b border-cyber-secondary/20 sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-8 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          <span className="text-cyber-primary">Cypher</span>
          <span className="text-cyber-accent">Quest</span>
          <span className="text-cyber-text">🛡️</span>
        </div>
        <nav>
          {/* Future nav links can go here */}
        </nav>
      </div>
    </header>
  );
};

export default Header;
