import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { TABOO_CARDS, type TTabooCard } from '../../data/taboo/english';

export type { TTabooCard };

const SKIPS_ALLOWED = 20;

interface TabooContextType {
  // setup
  teams: string[];
  setTeams: (teams: string[]) => void;

  timerDuration: number;
  setTimerDuration: (seconds: number) => void;

  roundsToPlay: number;
  setRoundsToPlay: (n: number) => void;
  currentRound: number;

  // gameplay
  currentTeamIndex: number;
  setCurrentTeamIndex: (index: number) => void;

  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;

  currentCard: TTabooCard | null;
  setCurrentCard: (card: TTabooCard | null) => void;

  scores: number[];
  skipsAllowed: number;
  skipsUsed: number[];

  incrementScore: (teamIndex: number) => void;
  decrementScore: (teamIndex: number) => void;
  getNextCard: () => TTabooCard;
  skipsRemaining: (teamIndex: number) => number;
  useSkip: (teamIndex: number) => void;

  // helpers
  nextTeam: () => void;
  completeRound: () => boolean;
  resetGame: () => void;
}

const TabooContext = createContext<TabooContextType | undefined>(undefined);

const getFallbackCard = (): TTabooCard => ({
  word: 'Word',
  forbidden: ['forbidden'],
});

export const TabooProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // setup state
  const [teams, setTeams] = useState<string[]>(['Team A', 'Team B']);
  const [timerDuration, setTimerDuration] = useState<number>(60);
  const [roundsToPlay, setRoundsToPlay] = useState<number>(3);
  const [currentRound, setCurrentRound] = useState<number>(0);

  // gameplay state
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentCard, setCurrentCard] = useState<TTabooCard | null>(null);
  const [scores, setScores] = useState<number[]>(() =>
    teams.map(() => 0)
  );
  const [skipsUsed, setSkipsUsed] = useState<number[]>(() =>
    teams.map(() => 0)
  );

  const lastCardIndexRef = useRef<number | null>(null);

  useEffect(() => {
    setScores(teams.map(() => 0));
    setSkipsUsed(teams.map(() => 0));
  }, [teams.length]);

  const nextTeam = () => {
    setCurrentTeamIndex(prev =>
      prev + 1 >= teams.length ? 0 : prev + 1
    );
  };

  const incrementScore = (teamIndex: number) => {
    if (teamIndex < 0 || teamIndex >= teams.length) return;
    setScores(prev =>
      prev.map((s, i) => (i === teamIndex ? s + 1 : s))
    );
  };

  const decrementScore = (teamIndex: number) => {
    if (teamIndex < 0 || teamIndex >= teams.length) return;
    setScores(prev =>
      prev.map((s, i) => (i === teamIndex ? s - 1 : s))
    );
  };

  const getNextCard = (): TTabooCard => {
    if (TABOO_CARDS.length === 0) return getFallbackCard();
    let idx = Math.floor(Math.random() * TABOO_CARDS.length);
    while (
      TABOO_CARDS.length > 1 &&
      idx === lastCardIndexRef.current
    ) {
      idx = Math.floor(Math.random() * TABOO_CARDS.length);
    }
    lastCardIndexRef.current = idx;
    return TABOO_CARDS[idx];
  };

  const skipsRemaining = (teamIndex: number): number => {
    if (teamIndex < 0 || teamIndex >= teams.length) return 0;
    return Math.max(
      0,
      SKIPS_ALLOWED - skipsUsed[teamIndex]
    );
  };

  const useSkip = (teamIndex: number) => {
    if (teamIndex < 0 || teamIndex >= teams.length) return;
    if (skipsUsed[teamIndex] >= SKIPS_ALLOWED) return;
    setSkipsUsed(prev =>
      prev.map((s, i) => (i === teamIndex ? s + 1 : s))
    );
  };

  const completeRound = (): boolean => {
    setCurrentRound(prev => prev + 1);
    return (currentRound + 1) >= roundsToPlay * teams.length;
  };

  const resetGame = () => {
    setCurrentTeamIndex(0);
    setIsPlaying(false);
    setCurrentCard(null);
    setCurrentRound(0);
    setScores(teams.map(() => 0));
    setSkipsUsed(teams.map(() => 0));
    lastCardIndexRef.current = null;
  };

  return (
    <TabooContext.Provider
      value={{
        teams,
        setTeams,
        timerDuration,
        setTimerDuration,
        roundsToPlay,
        setRoundsToPlay,
        currentRound,
        currentTeamIndex,
        setCurrentTeamIndex,
        isPlaying,
        setIsPlaying,
        currentCard,
        setCurrentCard,
        scores,
        skipsAllowed: SKIPS_ALLOWED,
        skipsUsed,
        incrementScore,
        decrementScore,
        getNextCard,
        skipsRemaining,
        useSkip,
        nextTeam,
        completeRound,
        resetGame,
      }}
    >
      {children}
    </TabooContext.Provider>
  );
};

export const useTaboo = (): TabooContextType => {
  const context = useContext(TabooContext);
  if (!context) {
    throw new Error('useTaboo must be used within a TabooProvider');
  }
  return context;
};
