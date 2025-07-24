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
