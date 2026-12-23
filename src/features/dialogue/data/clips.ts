/** Soundboard entries for the fictional Sherro family. */
export type Speaker = 'sherro' | 'bhabhi' | 'kala' | 'sheru';

export type Clip = {
  id: string;
  speaker: Speaker;
  title: string;
  quote: string;
  meaning: string;
  seconds: number;
};

export const speakerNames: Record<Speaker, string> = {
  sherro: 'Sherro Bhai',
  bhabhi: 'Bhabhi Ji',
  kala: 'Kala Don',
  sheru: 'Chota Sheru',
};

const clip = (
  id: string,
  speaker: Speaker,
  title: string,
  seconds: number,
  quote: string,
  meaning: string,
): Clip => ({ id, speaker, title, seconds, quote, meaning });

export const clips: Clip[] = [
  clip(
    'entry',
    'sherro',
    'Royal Entry Dialogue',
    2,
    'Sher shor nahi karta, bas aata hai.',
    "A lion doesn't make noise; he just arrives.",
  ),
  clip(
    'chant',
    'sherro',
    'Trillion Dollar Chant',
    3,
    'Tadban tadban... Gop Gop Million Billion Trillion Dollar!',
    'Victory chant after winning any high-stakes auction.',
  ),
  clip(
    'wisdom',
    'bhabhi',
    'Palace Wisdom',
    3,
    'Paisa sab ke paas hai. Sheru sirf ek.',
    'Everyone has money. There is only one Sheru.',
  ),
  clip(
    'showdown',
    'kala',
    'Rival Showdown',
    3,
    'Chashma utra, matlab baat serious hai.',
    'Glasses off means things just got serious.',
  ),
  clip(
    'tuesday',
    'sherro',
    'Dream Talk',
    3,
    'Jo tumhara sapna hai, mera Tuesday hai.',
    'Your dream is just my ordinary day.',
  ),
  clip(
    'bid',
    'sherro',
    'Auction Winner',
    2,
    'Meri boli... poora shehar!',
    'My bid is the whole city.',
  ),
  clip(
    'dinner',
    'bhabhi',
    'Dinner Warning',
    2,
    'Khazana baad mein, pehle khana.',
    'Treasure can wait; dinner cannot.',
  ),
  clip(
    'budget',
    'bhabhi',
    'Home Budget',
    3,
    'Helicopter do hain, parking ek. Socho zara.',
    'Two helicopters, one parking spot. Think.',
  ),
  clip(
    'rival',
    'kala',
    'Cold Threat',
    2,
    'Khel tumhara, niyam mere.',
    'Your game, my rules.',
  ),
  clip(
    'retreat',
    'kala',
    'Tactical Exit',
    2,
    'Aaj jaane do, kal dekhenge.',
    'Let it go today; see you tomorrow.',
  ),
  clip(
    'cub',
    'sheru',
    'Little Boss',
    2,
    'Papa ka beta, sabse best!',
    "Dad's son is simply the best.",
  ),
  clip(
    'homework',
    'sheru',
    'Homework Deal',
    2,
    'Ek lifeline do, homework khatam.',
    'One lifeline and the homework is done.',
  ),
];
