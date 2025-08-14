import { LANGUAGES, MOODS, PROMPT_TYPES } from "./constants";

type TLanguageObject = typeof LANGUAGES;

export type TLanguage = TLanguageObject[keyof TLanguageObject];
export type TPromptType = keyof typeof PROMPT_TYPES; // "fillIn" | "roast" | "mimic" | "dare" | "rank" | "chooseOne" | "mostLikely";
export type TMoodKeys = keyof typeof MOODS;

export type TPrompt = {
  text: string;
  type: TPromptType;
  emoji: string;
  tags: Array<TMoodKeys>;
  lang: string;
};

export type TDilemma = {
  id: string;
  essence: string;         // short theme
  conflict: string;        // main line you display
  description?: string;    // optional subtext
  emoji?: string;          // e.g., 🤔
  tags?: TMoodKeys[];      // reuse moods if you want filtering later
};

export type TMode = 'ROAST' | 'DILEMMA';