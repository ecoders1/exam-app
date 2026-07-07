export interface Department {
  slug: string;
  name: string;
  description: string;
  emoji: string;
  bgColor: string;
  questionCount: number;
  subjects: string[];
}

export const departments: Department[] = [
  {
    slug: "natural-science",
    name: "Natural Science",
    description:
      "Physics, Chemistry, Biology and Mathematics for science track students.",
    emoji: "🔬",
    bgColor: "bg-blue-100",
    questionCount: 1200,
    subjects: ["Physics", "Chemistry", "Biology", "Mathematics"],
  },
  {
    slug: "social-science",
    name: "Social Science",
    description:
      "History, Geography, Economics and Civics for social track students.",
    emoji: "🌍",
    bgColor: "bg-green-100",
    questionCount: 980,
    subjects: ["History", "Geography", "Economics", "Civics"],
  },
  {
    slug: "engineering",
    name: "Engineering",
    description:
      "Civil, Electrical, Mechanical, and Software Engineering disciplines.",
    emoji: "⚙️",
    bgColor: "bg-orange-100",
    questionCount: 1450,
    subjects: [
      "Civil Engineering",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Software Engineering",
    ],
  },
  {
    slug: "business",
    name: "Business & Economics",
    description:
      "Accounting, Management, Marketing, and Finance fundamentals.",
    emoji: "📊",
    bgColor: "bg-yellow-100",
    questionCount: 870,
    subjects: ["Accounting", "Management", "Marketing", "Finance"],
  },
  {
    slug: "health-sciences",
    name: "Health Sciences",
    description:
      "Medicine, Nursing, Pharmacy, and Public Health preparatory questions.",
    emoji: "🏥",
    bgColor: "bg-red-100",
    questionCount: 1100,
    subjects: ["Medicine", "Nursing", "Pharmacy", "Public Health"],
  },
  {
    slug: "agriculture",
    name: "Agriculture",
    description:
      "Crop Science, Animal Science, Agricultural Economics, and Natural Resources.",
    emoji: "🌾",
    bgColor: "bg-lime-100",
    questionCount: 650,
    subjects: [
      "Crop Science",
      "Animal Science",
      "Agricultural Economics",
      "Natural Resources",
    ],
  },
  {
    slug: "law",
    name: "Law",
    description:
      "Constitutional Law, Criminal Law, Contract Law, and Human Rights.",
    emoji: "⚖️",
    bgColor: "bg-purple-100",
    questionCount: 720,
    subjects: [
      "Constitutional Law",
      "Criminal Law",
      "Contract Law",
      "Human Rights",
    ],
  },
  {
    slug: "education",
    name: "Education",
    description:
      "Pedagogy, Curriculum Development, Educational Psychology, and Research.",
    emoji: "📚",
    bgColor: "bg-pink-100",
    questionCount: 540,
    subjects: [
      "Pedagogy",
      "Curriculum Development",
      "Educational Psychology",
      "Research Methods",
    ],
  },
];
