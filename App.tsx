import React, { useState, useCallback } from 'react';
import { Challenge, User } from './types';
import { initialChallenges, initialUser } from './constants';
import Dashboard from './components/Dashboard';
import ChallengeModal from './components/ChallengeModal';
import Header from './components/Header';
import { ToastContainer, toast } from 'react-toastify';


const App: React.FC = () => {
  const [challenges, setChallenges] = useState<Challenge[]>(initialChallenges);
  const [user, setUser] = useState<User>(initialUser);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);

  const handleSelectChallenge = useCallback((challenge: Challenge) => {
    setSelectedChallenge(challenge);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedChallenge(null);
  }, []);

  const handleFlagSubmit = useCallback((challengeId: number, submittedFlag: string) => {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) return;

    if (challenge.flag === submittedFlag) {
      toast.success(`Correct Flag! +${challenge.points} points`, { theme: 'dark' });
      
      const updatedChallenges = challenges.map(c =>
        c.id === challengeId ? { ...c, solved: true } : c
      );
      setChallenges(updatedChallenges);

      setUser(prevUser => {
        const newBadges = new Set([...prevUser.badges, challenge.category]);
        return {
          ...prevUser,
          score: prevUser.score + challenge.points,
          solvedChallenges: [...prevUser.solvedChallenges, challengeId],
          badges: Array.from(newBadges),
        };
      });

      handleCloseModal();
    } else {
      toast.error('Incorrect Flag. Keep trying!', { theme: 'dark' });
    }
  }, [challenges, handleCloseModal]);

  return (
    <div className="min-h-screen bg-cyber-bg text-cyber-text font-mono">
       <style>{`
        .Toastify__toast {
          background-color: #14141c !important;
          color: #e0e0e0 !important;
          border: 1px solid #8c3cff !important;
          border-radius: 8px !important;
          font-family: 'Fira Code', monospace !important;
        }
        .Toastify__progress-bar {
          background: linear-gradient(90deg, #8c3cff, #ff00c1) !important;
        }
        .Toastify__close-button {
            color: #e0e0e0 !important;
        }
      `}</style>
      <Header />
      <main className="p-4 md:p-8">
        <Dashboard
          challenges={challenges}
          user={user}
          onSelectChallenge={handleSelectChallenge}
        />
      </main>
      {selectedChallenge && (
        <ChallengeModal
          challenge={selectedChallenge}
          onClose={handleCloseModal}
          onFlagSubmit={handleFlagSubmit}
        />
      )}
       <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default App;