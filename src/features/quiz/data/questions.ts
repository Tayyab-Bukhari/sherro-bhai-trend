import type { Difficulty, Question } from '../types';

// [text, options (correct answer FIRST), hint]. Options are shuffled per game.
type Row = [string, [string, string, string, string], string];

const toQuestions = (difficulty: Difficulty, rows: Row[]): Question[] =>
  rows.map(([text, options, hint], i) => ({
    id: `${difficulty}-${i + 1}`,
    difficulty,
    text,
    options,
    answerIndex: 0,
    hint,
  }));

/** Fictional show lore. */
const sherroUniverse: Row[] = [
  [
    "In Sherro Bhai's viral auction showdown, what unbeatable bid does he raise his paddle to win?",
    [
      'Meri Boli... Poora Shehar!',
      'Five Hundred Gold Coins',
      'One Hundred Silver Bars',
      "Kala Don's Secret Briefcase",
    ],
    'He did not bid money at all.',
  ],
  [
    'According to Sherro Bhai, what does a lion not make?',
    ['Noise', 'Promises', 'Tea', 'Excuses'],
    '"Sher shor nahi karta..."',
  ],
];

export const questionBank: Question[] = [
  ...toQuestions('easy', [
    [
      'How many days are there in a leap year?',
      ['366', '365', '364', '360'],
      'One more than usual.',
    ],
    [
      'Which planet is known as the Red Planet?',
      ['Mars', 'Venus', 'Jupiter', 'Saturn'],
      'Named after a god of war.',
    ],
    [
      'What colour do you get by mixing blue and yellow paint?',
      ['Green', 'Purple', 'Orange', 'Brown'],
      'Think of leaves.',
    ],
    [
      'How many players of one team are on the field in cricket?',
      ['11', '9', '10', '12'],
      'Same as football.',
    ],
    [
      'Which animal is called the ship of the desert?',
      ['Camel', 'Horse', 'Elephant', 'Donkey'],
      'It has a hump.',
    ],
    [
      'What is the capital of India?',
      ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'],
      'Parliament sits there.',
    ],
    [
      'How many sides does a hexagon have?',
      ['6', '5', '7', '8'],
      'Look at a honeycomb.',
    ],
    [
      'Which is the largest ocean on Earth?',
      ['Pacific', 'Atlantic', 'Indian', 'Arctic'],
      'Its name means peaceful.',
    ],
    [
      'Water freezes at what temperature in Celsius?',
      ['0', '10', '32', '100'],
      '32 is for Fahrenheit.',
    ],
    [
      'Which fruit is called the king of fruits in India?',
      ['Mango', 'Banana', 'Apple', 'Guava'],
      'A summer favourite.',
    ],
  ]),
  ...toQuestions('medium', [
    [
      'Which gas do plants mainly absorb from the air?',
      ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'],
      'We breathe it out.',
    ],
    [
      'Who wrote the Indian national anthem?',
      [
        'Rabindranath Tagore',
        'Bankim Chandra Chattopadhyay',
        'Sarojini Naidu',
        'Premchand',
      ],
      'A Nobel laureate.',
    ],
    [
      'What is the chemical symbol for gold?',
      ['Au', 'Ag', 'Gd', 'Go'],
      'From the Latin "aurum".',
    ],
    [
      'In which year did India win its first Cricket World Cup?',
      ['1983', '1975', '1987', '2011'],
      'Kapil Dev was captain.',
    ],
    [
      'Which is the longest bone in the human body?',
      ['Femur', 'Tibia', 'Humerus', 'Spine'],
      'It is in your thigh.',
    ],
    [
      'Which country gifted the Statue of Liberty to the USA?',
      ['France', 'United Kingdom', 'Spain', 'Italy'],
      'Think of Paris.',
    ],
    [
      'How many bytes are in one kibibyte?',
      ['1024', '1000', '512', '2048'],
      'Two to the power ten.',
    ],
    [
      'Which is the smallest prime number?',
      ['2', '1', '3', '0'],
      'It is also even.',
    ],
    [
      'Which river flows through Cairo?',
      ['Nile', 'Amazon', 'Tigris', 'Danube'],
      'Ancient Egypt depended on it.',
    ],
    [
      'Who painted the Mona Lisa?',
      ['Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Vincent van Gogh'],
      'He also sketched flying machines.',
    ],
  ]),
  ...toQuestions('medium', sherroUniverse).map(q => ({
    ...q,
    id: `universe-${q.id}`,
    category: 'SHERRO UNIVERSE',
  })),
  ...toQuestions('hard', [
    [
      'What is the capital of Australia?',
      ['Canberra', 'Sydney', 'Melbourne', 'Perth'],
      'Not the biggest city.',
    ],
    [
      'Which element has the atomic number 26?',
      ['Iron', 'Copper', 'Zinc', 'Nickel'],
      'Your blood needs it.',
    ],
    [
      'In which year did the Berlin Wall fall?',
      ['1989', '1991', '1987', '1985'],
      'End of the eighties.',
    ],
    [
      'Which planet has the shortest day?',
      ['Jupiter', 'Mercury', 'Earth', 'Neptune'],
      'The biggest one spins fastest.',
    ],
    [
      'Who was the first woman to win a Nobel Prize?',
      ['Marie Curie', 'Mother Teresa', 'Rosalind Franklin', 'Ada Lovelace'],
      'She studied radioactivity.',
    ],
    [
      'What is the hardest natural substance?',
      ['Diamond', 'Quartz', 'Granite', 'Topaz'],
      'It is pure carbon.',
    ],
    [
      'Which is the deepest ocean trench?',
      ['Mariana Trench', 'Tonga Trench', 'Java Trench', 'Puerto Rico Trench'],
      'In the western Pacific.',
    ],
    [
      'Which number system uses only 0 and 1?',
      ['Binary', 'Octal', 'Decimal', 'Hexadecimal'],
      'Computers love it.',
    ],
    [
      'Which is the largest desert on Earth?',
      ['Antarctica', 'Sahara', 'Gobi', 'Arabian'],
      'Deserts can be cold.',
    ],
    [
      'What does a seismograph measure?',
      ['Earthquakes', 'Rainfall', 'Wind speed', 'Air pressure'],
      'The ground shakes.',
    ],
  ]),
];
