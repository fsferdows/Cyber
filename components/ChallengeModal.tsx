
import React, { useState, useCallback, Fragment } from 'react';
import { Challenge, ChallengeDifficulty } from '../types';
import { generateChallengeIdea } from '../services/geminiService';

interface ChallengeModalProps {
  challenge: Challenge;
  onClose: () => void;
  onFlagSubmit: (challengeId: number, flag: string) => void;
}

const Generator: React.FC = () => {
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('Beginner');
    const [result, setResult] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = async () => {
        if (!topic) {
            setError("Please enter a topic.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);
        try {
            const ideaJson = await generateChallengeIdea(topic, difficulty);
            setResult(JSON.parse(ideaJson));
        } catch (e: any) {
            setError(e.message || "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div>
            <h3 className="text-xl font-bold text-cyber-primary mb-4">Challenge Idea Generator</h3>
            <p className="text-cyber-text-secondary mb-4">Powered by Gemini. Get inspired for your next CTF challenge.</p>
            <div className="space-y-4">
                <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., SQL Injection, Steganography"
                    className="w-full bg-cyber-bg border border-cyber-secondary/50 rounded-md p-2 focus:ring-2 focus:ring-cyber-secondary focus:outline-none"
                />
                 <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full bg-cyber-bg border border-cyber-secondary/50 rounded-md p-2 focus:ring-2 focus:ring-cyber-secondary focus:outline-none"
                >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                </select>
                <button
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="w-full bg-cyber-secondary text-white font-bold py-2 px-4 rounded-md hover:bg-cyber-secondary/80 transition-colors disabled:opacity-50"
                >
                    {isLoading ? 'Generating...' : 'Generate Idea'}
                </button>
            </div>
            {error && <p className="text-red-400 mt-4">{error}</p>}
            {result && (
                <div className="mt-6 p-4 border border-cyber-primary/30 rounded-md bg-cyber-bg/50">
                    <h4 className="text-lg font-bold text-cyber-primary">{result.title}</h4>
                    <p className="text-cyber-text-secondary mt-2 whitespace-pre-wrap">{result.description}</p>
                    <p className="text-cyber-text mt-4 font-bold">Hint: <span className="font-normal text-cyber-text-secondary">{result.hint}</span></p>
                    <p className="text-cyber-accent mt-2 font-bold">Flag: <span className="font-normal text-cyber-text-secondary">{result.flag}</span></p>
                </div>
            )}
        </div>
    );
};


const ChallengeModal: React.FC<ChallengeModalProps> = ({ challenge, onClose, onFlagSubmit }) => {
  const [flag, setFlag] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isGeneratorView, setGeneratorView] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFlagSubmit(challenge.id, flag);
    setFlag('');
  };

  const difficultyColorMap: Record<ChallengeDifficulty, string> = {
      [ChallengeDifficulty.Beginner]: 'text-green-400',
      [ChallengeDifficulty.Intermediate]: 'text-yellow-400',
      [ChallengeDifficulty.Advanced]: 'text-red-400',
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-cyber-surface border border-cyber-secondary/50 rounded-xl shadow-lg shadow-cyber-secondary/20 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 md:p-8">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-cyber-primary">{isGeneratorView ? "AI Assistant" : challenge.title}</h2>
                    {!isGeneratorView && (
                        <div className="flex items-center gap-4 mt-1 text-cyber-text-secondary">
                            <span>{challenge.category}</span>
                            <span className={difficultyColorMap[challenge.difficulty]}>{challenge.difficulty}</span>
                            <span className="text-cyber-primary font-bold">{challenge.points} pts</span>
                        </div>
                    )}
                </div>
                <button onClick={onClose} className="text-cyber-text-secondary hover:text-cyber-accent transition-colors">&times;</button>
            </div>

            <div className="mt-4 border-t border-cyber-secondary/20 pt-4">
                <div className="flex justify-end mb-4">
                     <button 
                        onClick={() => setGeneratorView(v => !v)}
                        className="text-sm bg-cyber-bg border border-cyber-primary/50 text-cyber-primary px-3 py-1 rounded-md hover:bg-cyber-primary/10 transition-colors"
                    >
                       {isGeneratorView ? 'View Challenge' : '✨ AI Challenge Generator'}
                    </button>
                </div>

                {isGeneratorView ? (
                    <Generator />
                ) : (
                    <Fragment>
                        <p className="text-cyber-text-secondary whitespace-pre-wrap">{challenge.description}</p>
                        
                        <div className="mt-4">
                            <button onClick={() => setShowHint(!showHint)} className="text-cyber-accent hover:underline">
                            {showHint ? 'Hide Hint' : 'Show Hint'}
                            </button>
                            {showHint && (
                            <div className="mt-2 p-3 bg-cyber-bg rounded-md border border-cyber-accent/30">
                                <p className="text-cyber-text-secondary">{challenge.hint}</p>
                            </div>
                            )}
                        </div>

                        <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-2">
                            <input
                            type="text"
                            value={flag}
                            onChange={e => setFlag(e.target.value)}
                            placeholder="flag{...}"
                            className="flex-grow bg-cyber-bg border border-cyber-secondary/50 rounded-md p-2 focus:ring-2 focus:ring-cyber-secondary focus:outline-none"
                            />
                            <button
                            type="submit"
                            className="bg-cyber-primary text-cyber-bg font-bold py-2 px-6 rounded-md hover:bg-cyber-primary/80 transition-colors"
                            >
                            Submit
                            </button>
                        </form>
                    </Fragment>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeModal;
