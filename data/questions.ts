export interface Question {
  id: string;
  departmentSlug: string;
  course: string;
  topic: string;
  year?: number;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
}

export const questions: Question[] = [
  // ── COMPUTER SCIENCE ──────────────────────────────────────────────────────
  { id:"cs-001", departmentSlug:"computer-science", course:"Data Structures & Algorithms", topic:"Sorting Algorithms", year:2023,
    text:"What is the worst-case time complexity of QuickSort?",
    options:["O(n log n)","O(n²)","O(n)","O(log n)"], correctIndex:1, difficulty:"medium",
    explanation:"QuickSort worst case occurs when the pivot is consistently the smallest or largest element, giving O(n²) comparisons. Average case is O(n log n) with good pivot strategies." },
  { id:"cs-002", departmentSlug:"computer-science", course:"Data Structures & Algorithms", topic:"Trees & Graphs", year:2022,
    text:"In a binary search tree, which traversal visits nodes in ascending sorted order?",
    options:["Pre-order","Post-order","In-order","Level-order"], correctIndex:2, difficulty:"easy",
    explanation:"In-order traversal (left → root → right) of a BST produces nodes in ascending sorted order because of the BST property: left subtree values < root < right subtree values." },
  { id:"cs-003", departmentSlug:"computer-science", course:"Operating Systems", topic:"Process Management", year:2023,
    text:"Which scheduling algorithm can lead to starvation of lower-priority processes?",
    options:["Round Robin","First-Come First-Served","Priority Scheduling","Shortest Job First"], correctIndex:2, difficulty:"easy",
    explanation:"Priority Scheduling can cause starvation because a continuous stream of high-priority processes may prevent low-priority processes from ever getting CPU time. Aging is the common remedy." },
  { id:"cs-004", departmentSlug:"computer-science", course:"Database Systems", topic:"Normalization", year:2022,
    text:"A relation is in 3NF if it is in 2NF and every non-prime attribute is:",
    options:["Functionally dependent on the primary key only","Non-transitively dependent on every candidate key","Multivalued dependent on the primary key","Partially dependent on a composite key"], correctIndex:1, difficulty:"medium",
    explanation:"3NF eliminates transitive dependencies: no non-prime attribute should transitively depend on any candidate key." },
  { id:"cs-005", departmentSlug:"computer-science", course:"Computer Networks", topic:"OSI & TCP/IP Models", year:2021,
    text:"At which OSI layer does a router primarily operate?",
    options:["Layer 1 – Physical","Layer 2 – Data Link","Layer 3 – Network","Layer 4 – Transport"], correctIndex:2, difficulty:"easy",
    explanation:"Routers operate at Layer 3 (Network layer), making forwarding decisions based on logical IP addresses to route packets between different networks." },
  { id:"cs-006", departmentSlug:"computer-science", course:"Theory of Computation", topic:"Turing Machines", year:2022,
    text:"Which of the following problems is undecidable?",
    options:["Checking if a regular expression matches a string","Determining if a context-free grammar is ambiguous","Checking membership in a regular language","Sorting a finite list of integers"], correctIndex:1, difficulty:"hard",
    explanation:"The ambiguity problem for CFGs is undecidable — no algorithm can determine for all CFGs whether the grammar is ambiguous. The other options are all decidable." },

  // ── SOFTWARE ENGINEERING ──────────────────────────────────────────────────
  { id:"se-001", departmentSlug:"software-engineering", course:"Software Design & Architecture", topic:"Design Patterns", year:2023,
    text:"Which design pattern ensures a class has only one instance and provides a global access point?",
    options:["Factory","Observer","Singleton","Decorator"], correctIndex:2, difficulty:"easy",
    explanation:"The Singleton pattern restricts instantiation to one object and provides a static accessor, useful for shared resources like configuration managers or connection pools." },
  { id:"se-002", departmentSlug:"software-engineering", course:"Software Development Life Cycle", topic:"Agile & Scrum", year:2022,
    text:"In Scrum, what is the maximum recommended length of a Sprint?",
    options:["1 week","2 weeks","4 weeks","8 weeks"], correctIndex:2, difficulty:"easy",
    explanation:"Scrum recommends Sprints of one month (4 weeks) or less. Shorter Sprints reduce risk and enable faster feedback; most teams use 2-week sprints in practice." },
  { id:"se-003", departmentSlug:"software-engineering", course:"Software Testing & QA", topic:"Test-Driven Development", year:2023,
    text:"In TDD, what is the correct order of steps?",
    options:["Write code → Write test → Refactor","Write test → Write code → Refactor","Refactor → Write test → Write code","Write code → Refactor → Write test"], correctIndex:1, difficulty:"easy",
    explanation:"TDD follows Red-Green-Refactor: write a failing test first (Red), write minimum code to pass it (Green), then refactor while keeping tests passing." },
  { id:"se-004", departmentSlug:"software-engineering", course:"Software Design & Architecture", topic:"UML Diagrams", year:2022,
    text:"Which UML diagram best models the sequence of messages exchanged between objects?",
    options:["Class Diagram","Use Case Diagram","Sequence Diagram","Component Diagram"], correctIndex:2, difficulty:"medium",
    explanation:"A Sequence Diagram shows how objects interact over time, capturing the chronological order of messages exchanged between collaborating objects." },
  { id:"se-005", departmentSlug:"software-engineering", course:"Software Project Management", topic:"Risk Management", year:2021,
    text:"A key developer might leave mid-project. This is an example of which type of risk?",
    options:["Technology risk","Business risk","People risk","Schedule risk"], correctIndex:2, difficulty:"medium",
    explanation:"People risk relates to human resources including loss of key personnel, lack of skills, or interpersonal conflicts. Mitigation includes cross-training and documentation." },
