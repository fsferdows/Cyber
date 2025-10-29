
import React from 'react';
import { User, ChallengeCategory } from '../types';
import { ShieldCheckIcon, BugAntIcon, KeyIcon, CpuChipIcon, CubeTransparentIcon } from './icons/CategoryIcons';


interface ProfileProps {
  user: User;
  totalChallenges: number;
}

const badgeIcons: Record<ChallengeCategory, React.ReactNode> = {
    [ChallengeCategory.Cryptography]: <KeyIcon />,
    [ChallengeCategory.WebSecurity]: <BugAntIcon />,
    [ChallengeCategory.Forensics]: <ShieldCheckIcon />,
    [ChallengeCategory.ReverseEngineering]: <CpuChipIcon />,
    [ChallengeCategory.Misc]: <CubeTransparentIcon />,
};

const Profile: React.FC<ProfileProps> = ({ user, totalChallenges }) => {
  const completionPercentage = totalChallenges > 0 ? Math.round((user.solvedChallenges.length / totalChallenges) * 100) : 0;

  return (
    <div className="bg-cyber-surface p-4 sm:p-6 rounded-lg border border-cyber-secondary/20">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-cyber-secondary rounded-full flex items-center justify-center text-2xl font-bold">
            {user.name.charAt(0)}
        </div>
        <div>
            <h2 className="text-xl font-bold text-cyber-text">{user.name}</h2>
            <p className="text-sm text-cyber-text-secondary">Rank: #{user.rank}</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-cyber-text-secondary">Score</span>
          <span className="font-bold text-cyber-primary">{user.score}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-cyber-text-secondary">Challenges Solved</span>
          <span className="font-bold text-cyber-text">{user.solvedChallenges.length} / {totalChallenges}</span>
        </div>
        <div>
          <div className="w-full bg-cyber-bg rounded-full h-2.5">
            <div className="bg-cyber-primary h-2.5 rounded-full" style={{ width: `${completionPercentage}%` }}></div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold text-cyber-secondary mb-3">Badges</h3>
        <div className="flex flex-wrap gap-3">
          {user.badges.length > 0 ? user.badges.map(badge => (
            <div key={badge} title={badge} className="p-2 bg-cyber-bg rounded-full border border-cyber-primary/30 text-cyber-primary">
              {badgeIcons[badge]}
            </div>
          )) : (
            <p className="text-sm text-cyber-text-secondary">Solve challenges to earn badges!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
