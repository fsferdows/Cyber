
import React from 'react';
import { Challenge, User, ChallengeCategory } from '../types';
import { leaderboardData } from '../constants';
import ChallengeBoard from './ChallengeBoard';
import Leaderboard from './Leaderboard';
import Profile from './Profile';
import { ShieldCheckIcon, BugAntIcon, KeyIcon, CpuChipIcon, CubeTransparentIcon } from './icons/CategoryIcons';

interface DashboardProps {
  challenges: Challenge[];
  user: User;
  onSelectChallenge: (challenge: Challenge) => void;
}

const categoryIcons: Record<ChallengeCategory, React.ReactNode> = {
    [ChallengeCategory.Cryptography]: <KeyIcon />,
    [ChallengeCategory.WebSecurity]: <BugAntIcon />,
    [ChallengeCategory.Forensics]: <ShieldCheckIcon />,
    [ChallengeCategory.ReverseEngineering]: <CpuChipIcon />,
    [ChallengeCategory.Misc]: <CubeTransparentIcon />,
};

const Dashboard: React.FC<DashboardProps> = ({ challenges, user, onSelectChallenge }) => {
  const categories = Object.values(ChallengeCategory);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold text-cyber-primary mb-4 border-b-2 border-cyber-secondary/30 pb-2">Challenges</h1>
            <div className="space-y-6">
                {categories.map(category => {
                    const categoryChallenges = challenges.filter(c => c.category === category);
                    if (categoryChallenges.length === 0) return null;
                    return (
                        <div key={category}>
                            <h2 className="text-2xl font-semibold text-cyber-secondary flex items-center gap-3 mb-4">
                                {categoryIcons[category]}
                                {category}
                            </h2>
                            <ChallengeBoard
                                challenges={categoryChallenges}
                                onSelectChallenge={onSelectChallenge}
                            />
                        </div>
                    );
                })}
            </div>
        </div>

        <div className="space-y-8">
            <Profile user={user} totalChallenges={challenges.length} />
            <Leaderboard entries={leaderboardData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
