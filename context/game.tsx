import React, { createContext, useContext, useState } from 'react';
import { LANGUAGES, MOODS } from '../config/constants';
import { TMoodKeys, TLanguage } from '../config/types';

interface GameContextType {
  hotSeatName: string;
  setHotSeatName: (name: string) => void;

  language: TLanguage;
  setLanguage: (lang: TLanguage) => void;

  moods: Array<TMoodKeys>;
  setMoods: (moods: Array<TMoodKeys>) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const getDefaultMoods = (): Array<TMoodKeys> => {
  // return Object.keys(MOODS).filter(key => key !== 'NSFW') as TMoodKeys[];
  return Object.keys(MOODS) as TMoodKeys[];
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hotSeatName, setHotSeatName] = useState('');
  const [language, setLanguage] = useState<TLanguage>(LANGUAGES.ENGLISH);
  const [moods, setMoods] = useState<Array<TMoodKeys>>(getDefaultMoods());

  return (
    <GameContext.Provider
      value={{
        hotSeatName,
        setHotSeatName,
        language,
        setLanguage,
        moods,
        setMoods,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
