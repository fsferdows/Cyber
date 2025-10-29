
import React from 'react';
import { Challenge, ChallengeDifficulty } from '../types';

interface ChallengeBoardProps {
  challenges: Challenge[];
  onSelectChallenge: (challenge: Challenge) => void;
}

const difficultyColorMap: Record<ChallengeDifficulty, string> = {
  [ChallengeDifficulty.Beginner]: 'bg-green-500/20 text-green-400 border-green-500/30 hover:bg-green-500/30 hover:border-green-500/50',
  [ChallengeDifficulty.Intermediate]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/30 hover:border-yellow-500/50',
  [ChallengeDifficulty.Advanced]: 'bg-red-500/20 text-red-400 border-red-500/30 hover:bg-red-500/30 hover:border-red-500/50',
};

const ChallengeCard: React.FC<{ challenge: Challenge; onSelect: () => void }> = ({ challenge, onSelect }) => (
    <button
        onClick={onSelect}
        disabled={challenge.solved}
        className={`w-full p-4 rounded-lg border text-left transition-all duration-300 transform ${
        challenge.solved
            ? 'bg-cyber-surface/30 border-cyber-text-secondary/20 cursor-not-allowed opacity-50'
            : `bg-cyber-surface border-cyber-secondary/20 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyber-secondary/10 ${difficultyColorMap[challenge.difficulty]}`
        }`}
    >
        <div className="flex justify-between items-center">
        <p className="font-bold text-cyber-text">{challenge.title}</p>
        <p className={`font-bold text-lg ${challenge.solved ? 'text-cyber-text-secondary' : 'text-cyber-primary'}`}>{challenge.points}</p>
        </div>
        {challenge.solved && (
        <p className="text-sm text-green-400 mt-2">SOLVED</p>
        )}
    </button>
);


const ChallengeBoard: React.FC<ChallengeBoardProps> = ({ challenges, onSelectChallenge }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4">
      {challenges.map(challenge => (
        <ChallengeCard key={challenge.id} challenge={challenge} onSelect={() => onSelectChallenge(challenge)} />
      ))}
    </div>
  );
};

export default ChallengeBoard;
