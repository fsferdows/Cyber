
import { Challenge, ChallengeCategory, ChallengeDifficulty, User, LeaderboardEntry } from './types';

export const initialChallenges: Challenge[] = [
  {
    id: 1,
    title: 'Caesar\'s Cipher',
    category: ChallengeCategory.Cryptography,
    difficulty: ChallengeDifficulty.Beginner,
    points: 50,
    description: 'A classic cipher where each letter is shifted by a certain number of places. The message is "GUR DHVPX OEBJA SBK WHZCF BIRE GUR YNML QBT." Can you decrypt it? The flag is the decrypted message in the format `flag{message_in_lowercase_with_spaces}`.',
    hint: 'The shift is 13 places. This is also known as ROT13.',
    flag: 'flag{the quick brown fox jumps over the lazy dog}',
    solved: false,
  },
  {
    id: 2,
    title: 'Inspect Me',
    category: ChallengeCategory.WebSecurity,
    difficulty: ChallengeDifficulty.Beginner,
    points: 50,
    description: 'Sometimes developers leave secrets right in the open. Can you find the flag hidden on this page? It might be in the source code or developer tools.',
    hint: 'Check the HTML comments. They are often used for notes that aren\'t meant for the average user.',
    flag: 'flag{w3b_d3v_s3cr3t5_!}',
    solved: false,
  },
   {
    id: 3,
    title: 'Image Data',
    category: ChallengeCategory.Forensics,
    difficulty: ChallengeDifficulty.Beginner,
    points: 100,
    description: 'We found an image file, but we think there\'s more to it than meets the eye. The flag is hidden within the metadata of the image. The image is at `/image_with_metadata.jpg`. (For this challenge, assume the metadata contains: `Copyright: flag{3xif_d4t4_h1dd3n_w3ll}`)',
    hint: 'Use an EXIF data viewer to inspect the image\'s properties. Look for unusual fields.',
    flag: 'flag{3xif_d4t4_h1dd3n_w3ll}',
    solved: false,
  },
  {
    id: 4,
    title: 'Simple Reversing',
    category: ChallengeCategory.ReverseEngineering,
    difficulty: ChallengeDifficulty.Intermediate,
    points: 200,
    description: 'A small program checks for a password. If the input string matches "P@ssw0rd123!", it prints "Access Granted". The flag is `flag{the_password}`.',
    hint: 'You might not need to run the program. Sometimes you can find the password by just looking at the strings inside the executable file.',
    flag: 'flag{P@ssw0rd123!}',
    solved: false,
  },
  {
    id: 5,
    title: 'Base64 Fun',
    category: ChallengeCategory.Cryptography,
    difficulty: ChallengeDifficulty.Beginner,
    points: 75,
    description: 'This string looks like gibberish, but it\'s just encoded. Decode it to find the flag. The string is: `ZmxhZ3tCQTNFNjRfaTVfM1gzVjN9`.',
    hint: 'The trailing `=` is often a giveaway for Base64 encoding.',
    flag: 'flag{BA3E64_i5_3X3V3}',
    solved: false,
  },
  {
    id: 6,
    title: 'Cookie Monster',
    category: ChallengeCategory.WebSecurity,
    difficulty: ChallengeDifficulty.Intermediate,
    points: 150,
    description: 'Log in to the application. You are currently logged in as a "guest". Can you become an "admin"? The flag is given to admins. (Hint: check your browser\'s cookies). You find a cookie `user_role=Z3Vlc3Q=`. The flag is `flag{c00k1e_m4n1pul4t10n}`.',
    hint: 'The cookie value seems to be Base64 encoded. What happens if you change it to the Base64 of "admin"?',
    flag: 'flag{c00k1e_m4n1pul4t10n}',
    solved: false,
  },
];

export const initialUser: User = {
  name: 'PlayerOne',
  score: 0,
  rank: 1024,
  solvedChallenges: [],
  badges: [],
};

export const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: 'BitMaster', score: 5250 },
  { rank: 2, name: 'root', score: 4800 },
  { rank: 3, name: 'CipherSudo', score: 4500 },
  { rank: 4, name: 'HexNinja', score: 4250 },
  { rank: 5, name: 'PacketWhisperer', score: 3900 },
];
