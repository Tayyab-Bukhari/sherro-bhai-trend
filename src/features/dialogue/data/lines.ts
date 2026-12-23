/**
 * Everything Sherro Bhai says. Add lines here or run:
 *   npm run gen -- dialogue <trigger> "Your line with {prize}"
 * Placeholders: {stage} {prize}
 */
export type Mood = 'happy' | 'tense' | 'shock' | 'proud';

export type DialogueTrigger =
  | 'welcome'
  | 'question'
  | 'locked'
  | 'correct'
  | 'wrong'
  | 'timeout'
  | 'walked'
  | 'won'
  | 'lifeline';

export const dialogues: Record<
  DialogueTrigger,
  { mood: Mood; lines: string[] }
> = {
  welcome: {
    mood: 'happy',
    lines: [
      'Aao aao! Sherro Bhai ke show mein swagat hai!',
      'Dimaag garam hai? Chalo khel shuru karte hain!',
      // gen:welcome
    ],
  },
  question: {
    mood: 'happy',
    lines: [
      'Chashma utra, matlab baat serious hai! Lock karo ya lifeline lo.',
      'Stage {stage}! {prize} ka sawaal, dhyaan se.',
      'Yeh raha {prize} wala sawaal. Aaram se socho.',
      // gen:question
    ],
  },
  locked: {
    mood: 'tense',
    lines: [
      'Lock ho gaya! Ab saans roko...',
      'Pakka? Ab toh badal nahi sakte!',
      // gen:locked
    ],
  },
  correct: {
    mood: 'proud',
    lines: [
      'Ekdum sahi! {prize} aapke!',
      'Kya baat hai! Sherro Bhai khush hua.',
      // gen:correct
    ],
  },
  wrong: {
    mood: 'shock',
    lines: [
      'Arre re re! Yeh galat ho gaya.',
      'Koi nahi, agli baar pakka jeetenge.',
      // gen:wrong
    ],
  },
  timeout: {
    mood: 'shock',
    lines: [
      'Time khatam! Ghadi kisi ka wait nahi karti.',
      // gen:timeout
    ],
  },
  walked: {
    mood: 'happy',
    lines: [
      '{prize} leke ghar chale? Samajhdari!',
      // gen:walked
    ],
  },
  won: {
    mood: 'proud',
    lines: [
      'GOP GOP! Aap ban gaye Milinare! {prize}!',
      // gen:won
    ],
  },
  lifeline: {
    mood: 'tense',
    lines: [
      'Madad chahiye? Sherro Bhai hai na!',
      // gen:lifeline
    ],
  },
};
