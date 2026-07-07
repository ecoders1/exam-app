export interface Question {
  id: string;
  departmentSlug: string;
  subject: string;
  year?: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  difficulty: "easy" | "medium" | "hard";
}

// Sample questions – replace/extend with your full dataset
export const questions: Question[] = [
  {
    id: "ns-001",
    departmentSlug: "natural-science",
    subject: "Physics",
    year: 2022,
    text: "A body is thrown vertically upward with an initial velocity of 20 m/s. What is the maximum height reached? (g = 10 m/s²)",
    options: ["10 m", "20 m", "30 m", "40 m"],
    correctIndex: 1,
    explanation:
      "Using v² = u² − 2gh → 0 = 400 − 20h → h = 20 m.",
    difficulty: "medium",
  },
  {
    id: "ns-002",
    departmentSlug: "natural-science",
    subject: "Chemistry",
    year: 2022,
    text: "Which of the following is an example of a physical change?",
    options: [
      "Burning wood",
      "Rusting iron",
      "Melting ice",
      "Digesting food",
    ],
    correctIndex: 2,
    explanation:
      "Melting ice is a physical change because it only changes the state of water, not its chemical composition.",
    difficulty: "easy",
  },
  {
    id: "ss-001",
    departmentSlug: "social-science",
    subject: "History",
    year: 2021,
    text: "The Battle of Adwa (1896) was significant because it:",
    options: [
      "Established Italian rule over Ethiopia",
      "Was the first major defeat of a European colonial power by an African nation in modern history",
      "Led to the creation of the Organization of African Unity",
      "Resulted in Ethiopian independence from Britain",
    ],
    correctIndex: 1,
    explanation:
      "The Battle of Adwa saw Ethiopian forces under Emperor Menelik II defeat the Italian army, making it a landmark moment in African resistance to colonialism.",
    difficulty: "medium",
  },
  {
    id: "eng-001",
    departmentSlug: "engineering",
    subject: "Civil Engineering",
    year: 2023,
    text: "Which of the following materials has the highest compressive strength?",
    options: [
      "Timber",
      "Reinforced concrete",
      "Plain concrete",
      "Brick masonry",
    ],
    correctIndex: 1,
    explanation:
      "Reinforced concrete combines the compressive strength of concrete with the tensile strength of steel reinforcement, giving it the highest overall compressive strength among the options.",
    difficulty: "easy",
  },
  {
    id: "bus-001",
    departmentSlug: "business",
    subject: "Accounting",
    year: 2022,
    text: "Which accounting principle states that expenses should be recognized in the same period as the revenues they helped generate?",
    options: [
      "Revenue recognition principle",
      "Historical cost principle",
      "Matching principle",
      "Conservatism principle",
    ],
    correctIndex: 2,
    explanation:
      "The matching principle requires that expenses be matched with the revenues they generate in the same accounting period.",
    difficulty: "medium",
  },
];
