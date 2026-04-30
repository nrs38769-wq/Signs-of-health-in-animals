export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizData: QuizQuestion[] = [
  {
    id: 1,
    question: "What is the normal respiratory rate for a healthy adult horse?",
    options: ["15-25 breaths/min", "8-12 breaths/min", "20-30 breaths/min", "6-8 breaths/min"],
    correctAnswer: 1,
    explanation: "A healthy adult horse typically takes 8 to 12 breaths per minute at rest. This is observed by watching the horse's flank."
  },
  {
    id: 2,
    question: "Where is the recommended site to measure the pulse in cattle?",
    options: ["Femoral artery", "External maxillary artery", "Coccygeal artery", "External posterior tibial artery"],
    correctAnswer: 2,
    explanation: "In cattle, the pulse is typically measured at the coccygeal artery by pressing two fingers on the ventral aspect of the tail."
  },
  {
    id: 3,
    question: "What does brownish urine in a horse commonly indicate?",
    options: ["Urinary tract affection", "Monday morning disease (azoturia)", "Dehydration", "Normal healthy elimination"],
    correctAnswer: 1,
    explanation: "Brownish urine in horses is famously associated with 'Monday morning disease' (also known as azoturia or tying-up), indicating muscle breakdown."
  },
  {
    id: 4,
    question: "Which of the following is NOT a sign of health in sheep?",
    options: ["Gregarious behavior (staying in typical flocks)", "Firm, unbroken fleece", "Separation from the flock", "Regular rumination"],
    correctAnswer: 2,
    explanation: "Sheep are gregarious by nature. Any sheep that isolates itself from the flock is exhibiting a significant sign of distress or disease."
  },
  {
    id: 5,
    question: "When taking a poultry's temperature, how far should the thermometer be inserted into the cloaca?",
    options: ["5 to 10 mm", "10 to 20 mm", "20 to 30 mm", "It should be placed under the wing"],
    correctAnswer: 1,
    explanation: "In poultry, the clinical thermometer should be carefully inserted 10 to 20 mm into the cloaca to obtain an accurate core temperature reading without causing injury."
  },
  {
    id: 6,
    question: "In female cattle, what is the normal texture of a healthy udder upon palpation?",
    options: ["Hard and rigid", "Spongy in texture, firm not fleshy", "Hot and visibly swollen", "Fleshy and entirely immobile"],
    correctAnswer: 1,
    explanation: "A healthy udder must be spongy in texture, firm but not 'fleshy', and completely free from abnormal hardness or swelling."
  },
  {
    id: 7,
    question: "What is the normal pulse rate for a small breed dog?",
    options: ["60-80 beats/min", "80-120 beats/min", "30-50 beats/min", "140-180 beats/min"],
    correctAnswer: 1,
    explanation: "Small breed dogs generally possess a faster heart rate, ranging formally between 80 to 120 beats per minute."
  },
  {
    id: 8,
    question: "Which stance describes a horse resting one of its hind limbs?",
    options: ["Sternal recumbency", "Pointing", "Straddling", "Lateral recumbency"],
    correctAnswer: 1,
    explanation: "'Pointing' refers to the normal resting stance where a horse rests one hind limb while placing full weight on the other three."
  }
];
