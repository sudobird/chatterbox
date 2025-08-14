import React, { createContext, useContext, useState } from 'react';
import { LANGUAGES, MOODS, PROMPT_TYPES } from '../config/constants';
import { TMoodKeys, TLanguage, TMode, TPromptType } from '../config/types';

interface GameContextType {
  hotSeatName: string;
  setHotSeatName: (name: string) => void;

  language: TLanguage;
  setLanguage: (lang: TLanguage) => void;

  promptTypes: TPromptType[];
  setPromptTypes: (promptTypes: TPromptType[]) => void;

  moods: Array<TMoodKeys>;
  setMoods: (moods: Array<TMoodKeys>) => void;

  mode: TMode;
  setMode: (m: TMode) => void;

  players: string[];
  setPlayers: (p: string[]) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const getDefaultMoods = (): Array<TMoodKeys> => {
  // return Object.keys(MOODS).filter(key => key !== 'NSFW') as TMoodKeys[];
  return Object.keys(MOODS) as TMoodKeys[];
}

const getDefaultPromptTypes = (): Array<TPromptType> => {
  return Object.keys(PROMPT_TYPES) as TPromptType[];
}

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hotSeatName, setHotSeatName] = useState('');
  const [language, setLanguage] = useState<TLanguage>(LANGUAGES.ENGLISH);
  const [promptTypes, setPromptTypes] = useState<TPromptType[]>(getDefaultPromptTypes());
  const [moods, setMoods] = useState<Array<TMoodKeys>>(getDefaultMoods());
  const [mode, setMode] = useState<TMode>('ROAST');
  const [players, setPlayers] = useState<Array<string>>([]);

  return (
    <GameContext.Provider
      value={{
        hotSeatName,
        setHotSeatName,
        language,
        setLanguage,
        moods,
        setMoods,
        mode,
        setMode,
        players,
        setPlayers,
        promptTypes,
        setPromptTypes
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
