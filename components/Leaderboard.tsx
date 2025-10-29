
import React from 'react';
import { LeaderboardEntry } from '../types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  return (
    <div className="bg-cyber-surface p-4 sm:p-6 rounded-lg border border-cyber-secondary/20">
      <h2 className="text-xl font-bold text-cyber-primary mb-4">Leaderboard</h2>
      <div className="space-y-3">
        {entries.map((entry, index) => (
          <div key={index} className="flex justify-between items-center text-sm p-2 rounded bg-cyber-bg/50">
            <div className="flex items-center gap-3">
              <span className="font-bold text-cyber-text-secondary w-6 text-center">{entry.rank}</span>
              <span className="text-cyber-text">{entry.name}</span>
            </div>
            <span className="font-bold text-cyber-primary">{entry.score} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
