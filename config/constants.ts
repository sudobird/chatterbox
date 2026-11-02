import type { RootStackParamList } from './navigation-types';

export const SCREENS: { [K: string]: keyof RootStackParamList } = {
  HOME: 'Home',
  PROMPT: 'Prompt',
  ROAST: 'Roast',
  ROAST_ROULETTE_SETTINGS: 'RoastRouletteSettings',
  LANGUAGE: 'Language',
  FEEDBACK: 'Feedback',
  MODE: 'Mode',
  PLAYERS: 'Players',
  DILEMMA: 'Dilemma',
  TABOO_SETUP: 'TabooSetup',
  TABOO_READY: 'TabooReady',
  TABOO_PLAY: 'TabooPlay',
  TABOO_RESULTS: 'TabooResults',
};


export const LANGUAGES = {
  ENGLISH: 'English',
  HINDI: 'Hindi',
} as const;

export const MOODS = {
  silly: {
    label: "Silly",
    description: "Goofy, light-hearted, and fun.",
  },
  awkward: {
    label: "Awkward",
    description: "Uncomfortable questions or scenarios that make things hilariously tense.",
  },
  savage: {
    label: "Savage",
    description: "Brutal, roasty, and unapologetic.",
  },
  wholesome: {
    label: "Wholesome",
    description: "Sweet, kind, and feel-good moments.",
  },
  chaotic: {
    label: "Chaotic",
    description: "Unpredictable, messy, and wild energy.",
  },
  flirty: {
    label: "Flirty",
    description: "Mild romantic or cheeky tension.",
  },
  NSFW: {
    label: "NSFW",
    description: "Not safe for work — adult or bold themes.",
  },
  familySafe: {
    label: "Family Safe",
    description: "Fully clean, no roast, no innuendo — kid-friendly.",
  },
} as const;

export const PROMPT_TYPES = {
  fillIn: {
    label: "Answer this!",
    emoji: "🤔",
    description: "Answer open-ended or rapid-fire prompts about the hot seat player.",
  },
  roast: {
    label: "Roast Time!",
    emoji: "😈",
    description: "Roast {name} in a specific way — guided, not open-ended.",
  },
  mimic: {
    label: "Mimic this!",
    emoji: "🎭",
    description: "Act or pretend to be {name} in a funny situation.",
  },
  dare: {
    label: "Do this dare!",
    emoji: "🎯",
    description: "Fun or embarrassing challenge to be performed.",
  },
  mostLikely: {
    label: "Who's most likely?",
    emoji: "😏",
    description: "Vote who in the group is most likely to fit the scenario.",
  },
  rank: {
    label: "Rank them!",
    emoji: "👑",
    description: "Rank group members or traits based on the prompt.",
  },
  chooseOne: {
    label: "Choose One!",
    emoji: "☝️",
    description: "Pick between two tough or funny choices.",
  },
} as const;
