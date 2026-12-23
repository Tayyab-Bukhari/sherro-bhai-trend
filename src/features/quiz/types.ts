export type Difficulty = 'easy' | 'medium' | 'hard';

export type Question = {
  id: string;
  difficulty: Difficulty;
  text: string;
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  hint: string;
  /** Shown above the question. Defaults to general knowledge. */
  category?: string;
};

export type Lifeline = 'fiftyFifty' | 'advice' | 'call' | 'radar';

export type GameStatus =
  | 'idle'
  | 'playing'
  | 'locked'
  | 'correct'
  | 'wrong'
  | 'timeout'
  | 'walked'
  | 'won';

export type GameState = {
  status: GameStatus;
  questions: Question[];
  stageIndex: number;
  selected: number | null;
  usedLifelines: Lifeline[];
  /** Option indexes removed by 50:50 on the current stage. */
  hidden: number[];
  /** Audience percentages per option on the current stage. */
  poll: number[] | null;
  hint: string | null;
  /** Option the Risk Radar flagged as the most misleading. */
  trap: number | null;
  /** A game can be revived once. */
  revived: boolean;
  /** Set when the game ends. */
  winnings: number;
};
