
export enum ChallengeCategory {
  Cryptography = 'Cryptography',
  WebSecurity = 'Web Security',
  Forensics = 'Forensics',
  ReverseEngineering = 'Reverse Engineering',
  Misc = 'Miscellaneous'
}

export enum ChallengeDifficulty {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
}

export interface Challenge {
  id: number;
  title: string;
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;
  points: number;
  description: string;
  hint: string;
  flag: string;
  solved: boolean;
}

export interface User {
  name: string;
  score: number;
  rank: number;
  solvedChallenges: number[];
  badges: ChallengeCategory[];
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
}
