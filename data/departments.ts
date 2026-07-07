export interface Course {
  id: string;
  name: string;
  topics: string[];
}

export interface Department {
  slug: string;
  name: string;
  description: string;
  emoji: string;
  bgColor: string;
  iconColor: string;
  questionCount: number;
  courses: Course[];
}

export const departments: Department[] = [
  {
    slug: "computer-science",
    name: "Computer Science",
    description: "Algorithms, data structures, operating systems, networks, and theoretical foundations of computing.",
    emoji: "💻", bgColor: "bg-blue-100", iconColor: "text-blue-600", questionCount: 1500,
    courses: [
      { id: "cs-dsa", name: "Data Structures & Algorithms", topics: ["Arrays & Linked Lists","Trees & Graphs","Sorting Algorithms","Dynamic Programming","Complexity Analysis"] },
      { id: "cs-os", name: "Operating Systems", topics: ["Process Management","Memory Management","File Systems","Concurrency & Synchronization","I/O Systems"] },
      { id: "cs-db", name: "Database Systems", topics: ["Relational Model & SQL","Normalization","Transaction Management","Indexing & Query Optimization","NoSQL Databases"] },
      { id: "cs-cn", name: "Computer Networks", topics: ["OSI & TCP/IP Models","Routing & Switching","Network Security","DNS & HTTP","Wireless Networks"] },
      { id: "cs-theory", name: "Theory of Computation", topics: ["Finite Automata","Regular Languages","Context-Free Grammars","Turing Machines","Computability & Complexity"] },
    ],
  },
  {
    slug: "software-engineering",
    name: "Software Engineering",
    description: "Software design, development methodologies, testing, and project management principles.",
    emoji: "🖥️", bgColor: "bg-indigo-100", iconColor: "text-indigo-600", questionCount: 1200,
    courses: [
      { id: "se-sdlc", name: "Software Development Life Cycle", topics: ["Requirements Engineering","Agile & Scrum","Waterfall Model","DevOps Practices","Release Management"] },
      { id: "se-design", name: "Software Design & Architecture", topics: ["Design Patterns","UML Diagrams","Microservices","MVC Architecture","API Design"] },
      { id: "se-testing", name: "Software Testing & QA", topics: ["Unit Testing","Integration Testing","Test-Driven Development","Static Analysis","CI/CD Pipelines"] },
      { id: "se-pm", name: "Software Project Management", topics: ["Project Planning","Risk Management","Cost Estimation","Team Dynamics","Version Control with Git"] },
    ],
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    description: "Networking, cybersecurity, cloud computing, and IT infrastructure management.",
    emoji: "🌐", bgColor: "bg-cyan-100", iconColor: "text-cyan-600", questionCount: 1100,
    courses: [
      { id: "it-net", name: "Network Administration", topics: ["Network Configuration","VLAN & Subnetting","Firewall Management","VPN Setup","Network Monitoring"] },
      { id: "it-sec", name: "Cybersecurity", topics: ["Cryptography Basics","Ethical Hacking","Intrusion Detection","Security Policies","Incident Response"] },
      { id: "it-cloud", name: "Cloud Computing", topics: ["IaaS / PaaS / SaaS","AWS & Azure Fundamentals","Containerization & Docker","Serverless Architecture","Cloud Security"] },
      { id: "it-db", name: "Database Administration", topics: ["DB Installation & Config","Backup & Recovery","Performance Tuning","User Access Control","Replication"] },
      { id: "it-support", name: "IT Support & Systems", topics: ["Help Desk Operations","Active Directory","Windows Server","Linux Administration","ITIL Framework"] },
    ],
  },
  {
    slug: "information-systems",
    name: "Information Systems",
    description: "Business information systems, enterprise resource planning, and data management.",
    emoji: "🗄️", bgColor: "bg-teal-100", iconColor: "text-teal-600", questionCount: 950,
    courses: [
      { id: "is-mis", name: "Management Information Systems", topics: ["Decision Support Systems","ERP Systems","Business Intelligence","IT Governance","Systems Analysis"] },
      { id: "is-ba", name: "Business Analysis", topics: ["Requirements Gathering","Process Modeling (BPMN)","Use Case Analysis","Stakeholder Management","Gap Analysis"] },
      { id: "is-dw", name: "Data Warehousing & Analytics", topics: ["ETL Processes","Data Modeling (Star Schema)","OLAP","Reporting Tools","Data Governance"] },
      { id: "is-ecom", name: "E-Commerce Systems", topics: ["Online Payment Systems","E-Commerce Platforms","Digital Marketing Analytics","Supply Chain Integration","Security in E-Commerce"] },
    ],
  },
  {
    slug: "civil-engineering",
    name: "Civil Engineering",
    description: "Structural analysis, geotechnics, construction materials, and infrastructure design.",
    emoji: "🏗️", bgColor: "bg-orange-100", iconColor: "text-orange-600", questionCount: 1350,
    courses: [
      { id: "ce-struct", name: "Structural Analysis", topics: ["Statics & Equilibrium","Bending Moment & Shear Force","Deflection of Beams","Frame Analysis","Influence Lines"] },
      { id: "ce-geotech", name: "Geotechnical Engineering", topics: ["Soil Classification","Permeability & Seepage","Shear Strength","Foundation Design","Slope Stability"] },
      { id: "ce-materials", name: "Construction Materials", topics: ["Properties of Concrete","Steel & Reinforcement","Bituminous Materials","Masonry","Testing of Materials"] },
      { id: "ce-hydraulics", name: "Hydraulics & Hydrology", topics: ["Flow in Pipes","Open Channel Flow","Flood Analysis","Groundwater Hydrology","Dam Design"] },
      { id: "ce-transport", name: "Transportation Engineering", topics: ["Highway Design","Pavement Materials","Traffic Flow Theory","Road Geometric Design","Bridge Engineering"] },
    ],
  },
  {
    slug: "mechanical-engineering",
    name: "Mechanical Engineering",
    description: "Thermodynamics, fluid mechanics, machine design, and manufacturing processes.",
    emoji: "⚙️", bgColor: "bg-amber-100", iconColor: "text-amber-600", questionCount: 1250,
    courses: [
      { id: "me-thermo", name: "Thermodynamics", topics: ["Laws of Thermodynamics","Heat Engines & Cycles","Entropy","Refrigeration & Heat Pumps","Combustion"] },
      { id: "me-fluid", name: "Fluid Mechanics", topics: ["Fluid Statics","Bernoulli's Equation","Pipe Flow & Losses","Turbomachinery","Compressible Flow"] },
      { id: "me-design", name: "Machine Design", topics: ["Stress & Strain Analysis","Fatigue & Fracture","Gears & Power Transmission","Bearings & Lubrication","Welded & Bolted Joints"] },
      { id: "me-mfg", name: "Manufacturing Processes", topics: ["Casting & Molding","Metal Forming","Machining Operations","Welding Processes","CNC & Automation"] },
      { id: "me-dynamics", name: "Engineering Dynamics", topics: ["Kinematics of Particles","Newton's Laws of Motion","Work & Energy Methods","Vibrations","Gyroscopic Effects"] },
    ],
  },
  {
    slug: "electrical-engineering",
    name: "Electrical Engineering",
    description: "Circuit analysis, power systems, electronics, and control engineering.",
    emoji: "⚡", bgColor: "bg-yellow-100", iconColor: "text-yellow-600", questionCount: 1300,
    courses: [
      { id: "ee-circuits", name: "Circuit Analysis", topics: ["Ohm's & Kirchhoff's Laws","AC & DC Circuits","Thevenin & Norton Theorems","Resonance","Transient Analysis"] },
      { id: "ee-power", name: "Power Systems", topics: ["Generation & Transmission","Transformers","Three-Phase Systems","Power Factor Correction","Fault Analysis"] },
      { id: "ee-electronics", name: "Electronics", topics: ["Diodes & Transistors","Operational Amplifiers","Digital Logic Gates","Amplifier Design","Oscillators"] },
      { id: "ee-control", name: "Control Systems", topics: ["Transfer Functions","Bode Plots","PID Controllers","Stability Analysis","State-Space Representation"] },
      { id: "ee-em", name: "Electromagnetic Fields", topics: ["Electrostatics","Magnetostatics","Maxwell's Equations","Wave Propagation","Transmission Lines"] },
    ],
  },
  {
    slug: "accounting",
    name: "Accounting",
    description: "Financial reporting, auditing, taxation, and management accounting principles.",
    emoji: "📒", bgColor: "bg-green-100", iconColor: "text-green-600", questionCount: 1050,
    courses: [
      { id: "acc-financial", name: "Financial Accounting", topics: ["Accounting Equation","Journal Entries & Ledgers","Financial Statements","Adjusting Entries","Bank Reconciliation"] },
      { id: "acc-management", name: "Management Accounting", topics: ["Cost Classification","Budgeting & Variance Analysis","Break-Even Analysis","Activity-Based Costing","Transfer Pricing"] },
      { id: "acc-audit", name: "Auditing", topics: ["Audit Planning","Internal Controls","Audit Evidence","Auditor's Report","Ethics in Auditing"] },
      { id: "acc-tax", name: "Taxation", topics: ["Income Tax Principles","VAT & Indirect Taxes","Tax Planning","Corporate Taxation","International Tax"] },
      { id: "acc-ifrs", name: "Financial Reporting (IFRS)", topics: ["IFRS Framework","IAS 16 – PPE","IFRS 15 – Revenue","IFRS 16 – Leases","IFRS 9 – Financial Instruments"] },
    ],
  },
  {
    slug: "management",
    name: "Management",
    description: "Organizational behavior, strategic management, human resources, and leadership.",
    emoji: "👔", bgColor: "bg-emerald-100", iconColor: "text-emerald-600", questionCount: 900,
    courses: [
      { id: "mgmt-org", name: "Organizational Behavior", topics: ["Motivation Theories","Group Dynamics","Leadership Styles","Organizational Culture","Conflict Management"] },
      { id: "mgmt-strategy", name: "Strategic Management", topics: ["SWOT Analysis","Porter's Five Forces","Competitive Advantage","Corporate Strategy","Strategic Implementation"] },
      { id: "mgmt-hr", name: "Human Resource Management", topics: ["Recruitment & Selection","Training & Development","Performance Appraisal","Compensation & Benefits","Labor Relations"] },
      { id: "mgmt-ops", name: "Operations Management", topics: ["Production Planning","Quality Management (TQM)","Supply Chain Management","Inventory Control","Lean Process Improvement"] },
    ],
  },
  {
    slug: "economics",
    name: "Economics",
    description: "Micro and macroeconomic theory, development economics, and econometrics.",
    emoji: "📈", bgColor: "bg-lime-100", iconColor: "text-lime-700", questionCount: 980,
    courses: [
      { id: "econ-micro", name: "Microeconomics", topics: ["Supply & Demand","Elasticity","Market Structures","Consumer Theory","Production & Cost Theory"] },
      { id: "econ-macro", name: "Macroeconomics", topics: ["National Income & GDP","Fiscal Policy","Monetary Policy","Inflation & Unemployment","Balance of Payments"] },
      { id: "econ-dev", name: "Development Economics", topics: ["Theories of Development","Poverty & Inequality","Human Development Index","Foreign Aid","Structural Transformation"] },
      { id: "econ-intl", name: "International Economics", topics: ["Comparative Advantage","Trade Policy & Tariffs","Exchange Rate Systems","IMF & World Bank","Globalization"] },
      { id: "econ-metrics", name: "Econometrics", topics: ["Simple Linear Regression","Multiple Regression","Hypothesis Testing","Autocorrelation & Heteroscedasticity","Time Series Analysis"] },
    ],
  },
  {
    slug: "law",
    name: "Law",
    description: "Constitutional, criminal, contract, and international law principles.",
    emoji: "⚖️", bgColor: "bg-purple-100", iconColor: "text-purple-600", questionCount: 850,
    courses: [
      { id: "law-const", name: "Constitutional Law", topics: ["Fundamental Rights","Separation of Powers","Judicial Review","Federal Systems","Constitutional Amendments"] },
      { id: "law-criminal", name: "Criminal Law", topics: ["Elements of a Crime","Mens Rea & Actus Reus","Defences","Criminal Procedure","Sentencing"] },
      { id: "law-contract", name: "Contract Law", topics: ["Offer & Acceptance","Consideration","Capacity & Consent","Breach of Contract","Remedies"] },
      { id: "law-tort", name: "Law of Torts", topics: ["Negligence","Duty of Care","Vicarious Liability","Nuisance","Defamation"] },
      { id: "law-intl", name: "International Law", topics: ["Sources of International Law","State Sovereignty","Human Rights Law","Law of Treaties","International Criminal Law"] },
    ],
  },
  {
    slug: "medicine", name: "Medicine", description: "Anatomy, physiology, pathology, pharmacology, and clinical medicine.",
    emoji: "🩺", bgColor: "bg-red-100", iconColor: "text-red-600", questionCount: 2000,
    courses: [
      { id: "med-anatomy", name: "Anatomy", topics: ["Gross Anatomy","Neuroanatomy","Embryology","Histology","Radiological Anatomy"] },
      { id: "med-physio", name: "Physiology", topics: ["Cardiovascular Physiology","Respiratory Physiology","Renal Physiology","Neurophysiology","Endocrine Physiology"] },
      { id: "med-pathology", name: "Pathology", topics: ["Cell Injury & Death","Inflammation","Neoplasia","Systemic Pathology","Forensic Pathology"] },
      { id: "med-pharma", name: "Pharmacology", topics: ["Pharmacokinetics","Pharmacodynamics","Autonomic Drugs","Antibiotics","Cardiovascular Drugs"] },
      { id: "med-clinical", name: "Clinical Medicine", topics: ["History Taking & Examination","Diagnosis & Differential Diagnosis","Internal Medicine","Surgical Principles","Emergency Medicine"] },
    ],
  },
  {
    slug: "nursing", name: "Nursing", description: "Fundamentals of nursing, medical-surgical nursing, pharmacology, and patient care.",
    emoji: "💊", bgColor: "bg-rose-100", iconColor: "text-rose-600", questionCount: 1150,
    courses: [
      { id: "nurs-fundamentals", name: "Fundamentals of Nursing", topics: ["Nursing Process (ADPIE)","Vital Signs Monitoring","Infection Control","Patient Safety","Documentation"] },
      { id: "nurs-med-surg", name: "Medical-Surgical Nursing", topics: ["Cardiovascular Disorders","Respiratory Disorders","Renal Disorders","Pre & Post-operative Care","Endocrine Disorders"] },
      { id: "nurs-pharma", name: "Pharmacology for Nurses", topics: ["Drug Administration Routes","Dosage Calculations","Analgesics & Opioids","Antibiotics","Adverse Drug Reactions"] },
      { id: "nurs-maternal", name: "Maternal & Child Nursing", topics: ["Prenatal Care","Labor & Delivery","Neonatal Care","Pediatric Nursing","Family Planning"] },
    ],
  },
  {
    slug: "midwifery", name: "Midwifery", description: "Antenatal, intrapartum, and postnatal care, reproductive health, and newborn care.",
    emoji: "🤱", bgColor: "bg-pink-100", iconColor: "text-pink-600", questionCount: 800,
    courses: [
      { id: "mid-antenatal", name: "Antenatal Care", topics: ["Normal Pregnancy","Antenatal Assessments","High-Risk Pregnancies","Nutrition in Pregnancy","Antenatal Education"] },
      { id: "mid-intrapartum", name: "Intrapartum Care", topics: ["Stages of Labour","Monitoring Fetal Wellbeing","Pain Management in Labour","Assisted Deliveries","Obstetric Emergencies"] },
      { id: "mid-postnatal", name: "Postnatal Care", topics: ["Postpartum Physiology","Breastfeeding Support","Postnatal Depression","Newborn Assessment","Postnatal Complications"] },
      { id: "mid-repro", name: "Reproductive Health", topics: ["Family Planning Methods","Sexually Transmitted Infections","Cervical Cancer Screening","Menstrual Disorders","Infertility"] },
    ],
  },
  {
    slug: "pharmacy", name: "Pharmacy", description: "Pharmaceutical sciences, pharmacology, drug formulation, and clinical pharmacy.",
    emoji: "🧪", bgColor: "bg-fuchsia-100", iconColor: "text-fuchsia-600", questionCount: 1200,
    courses: [
      { id: "pharm-pharma", name: "Pharmacology", topics: ["Drug Receptors & Mechanisms","Pharmacokinetics","CNS Drugs","Cardiovascular Drugs","Antimicrobial Agents"] },
      { id: "pharm-chem", name: "Pharmaceutical Chemistry", topics: ["Drug Synthesis","Structure-Activity Relationships","Analytical Methods","Stereochemistry","Prodrugs"] },
      { id: "pharm-tech", name: "Pharmaceutics & Drug Formulation", topics: ["Dosage Forms","Tablet & Capsule Formulation","Parenteral Preparations","Bioavailability","Stability Testing"] },
      { id: "pharm-clinical", name: "Clinical Pharmacy", topics: ["Medication Therapy Management","Drug Interactions","Pharmacovigilance","Patient Counselling","Evidence-Based Pharmacy"] },
      { id: "pharm-micro", name: "Pharmaceutical Microbiology", topics: ["Microbial Contamination","Sterilization Methods","Antimicrobial Testing","Probiotics","Quality Control"] },
    ],
  },
  {
    slug: "public-health", name: "Public Health", description: "Epidemiology, health promotion, environmental health, and health policy.",
    emoji: "🏥", bgColor: "bg-violet-100", iconColor: "text-violet-600", questionCount: 900,
    courses: [
      { id: "ph-epidemiology", name: "Epidemiology", topics: ["Disease Surveillance","Epidemiological Study Designs","Measures of Association","Outbreak Investigation","Screening & Diagnosis"] },
      { id: "ph-biostat", name: "Biostatistics", topics: ["Descriptive Statistics","Probability & Distributions","Hypothesis Testing","Regression in Health","Survival Analysis"] },
      { id: "ph-env", name: "Environmental Health", topics: ["Water & Sanitation","Air Pollution & Health","Occupational Health","Food Safety","Climate Change & Health"] },
      { id: "ph-policy", name: "Health Policy & Management", topics: ["Health Systems","Health Financing","Universal Health Coverage","Global Health Governance","Program Evaluation"] },
    ],
  },
  {
    slug: "biology", name: "Biology", description: "Cell biology, genetics, ecology, evolution, and molecular biology.",
    emoji: "🧬", bgColor: "bg-green-100", iconColor: "text-green-700", questionCount: 1400,
    courses: [
      { id: "bio-cell", name: "Cell Biology", topics: ["Cell Structure & Organelles","Cell Division (Mitosis & Meiosis)","Cell Signaling","Membrane Transport","Cell Metabolism"] },
      { id: "bio-genetics", name: "Genetics", topics: ["Mendelian Genetics","Chromosomal Theory","Molecular Basis of Inheritance","Gene Expression","Genetic Mutations"] },
      { id: "bio-molecular", name: "Molecular Biology", topics: ["DNA Replication","Transcription & Translation","PCR & Gel Electrophoresis","Recombinant DNA Technology","CRISPR"] },
      { id: "bio-ecology", name: "Ecology", topics: ["Ecosystem Dynamics","Food Webs & Energy Flow","Population Ecology","Biomes","Conservation Biology"] },
      { id: "bio-evolution", name: "Evolution", topics: ["Natural Selection","Hardy-Weinberg Equilibrium","Speciation","Phylogenetics","Human Evolution"] },
    ],
  },
  {
    slug: "chemistry", name: "Chemistry", description: "Organic, inorganic, physical, and analytical chemistry.",
    emoji: "⚗️", bgColor: "bg-sky-100", iconColor: "text-sky-600", questionCount: 1300,
    courses: [
      { id: "chem-organic", name: "Organic Chemistry", topics: ["Functional Groups","Reaction Mechanisms","Stereochemistry","Aromatic Compounds","Polymers"] },
      { id: "chem-inorganic", name: "Inorganic Chemistry", topics: ["Periodic Table Trends","Chemical Bonding","Coordination Compounds","Transition Metals","Acid-Base Theories"] },
      { id: "chem-physical", name: "Physical Chemistry", topics: ["Thermochemistry","Chemical Kinetics","Chemical Equilibrium","Electrochemistry","Quantum Chemistry Basics"] },
      { id: "chem-analytical", name: "Analytical Chemistry", topics: ["Gravimetric Analysis","Titration Methods","Spectrophotometry","Chromatography","Electroanalytical Methods"] },
    ],
  },
  {
    slug: "physics", name: "Physics", description: "Mechanics, electromagnetism, thermodynamics, optics, and modern physics.",
    emoji: "🔭", bgColor: "bg-blue-100", iconColor: "text-blue-700", questionCount: 1400,
    courses: [
      { id: "phys-mechanics", name: "Classical Mechanics", topics: ["Kinematics","Newton's Laws","Work, Energy & Power","Rotational Motion","Gravitation"] },
      { id: "phys-em", name: "Electromagnetism", topics: ["Coulomb's Law & Electric Fields","Gauss's Law","Magnetic Fields","Electromagnetic Induction","Maxwell's Equations"] },
      { id: "phys-thermo", name: "Thermodynamics", topics: ["Temperature & Heat","Laws of Thermodynamics","Kinetic Theory of Gases","Heat Engines","Entropy"] },
      { id: "phys-optics", name: "Optics & Waves", topics: ["Wave Properties","Reflection & Refraction","Interference & Diffraction","Lenses & Mirrors","Polarization"] },
      { id: "phys-modern", name: "Modern Physics", topics: ["Special Relativity","Photoelectric Effect","Atomic Models","Nuclear Physics","Particle Physics Basics"] },
    ],
  },
  {
    slug: "mathematics", name: "Mathematics", description: "Calculus, linear algebra, real analysis, discrete mathematics, and differential equations.",
    emoji: "➗", bgColor: "bg-slate-100", iconColor: "text-slate-600", questionCount: 1500,
    courses: [
      { id: "math-calculus", name: "Calculus", topics: ["Limits & Continuity","Differentiation","Integration","Multivariable Calculus","Series & Sequences"] },
      { id: "math-linalg", name: "Linear Algebra", topics: ["Matrices & Determinants","Vector Spaces","Eigenvalues & Eigenvectors","Linear Transformations","Inner Product Spaces"] },
      { id: "math-discrete", name: "Discrete Mathematics", topics: ["Logic & Proofs","Set Theory","Combinatorics","Graph Theory","Number Theory"] },
      { id: "math-ode", name: "Differential Equations", topics: ["First-Order ODEs","Second-Order ODEs","Systems of ODEs","Partial Differential Equations","Laplace Transforms"] },
      { id: "math-analysis", name: "Real Analysis", topics: ["Sequences & Series","Continuity & Differentiability","Riemann Integration","Metric Spaces","Uniform Convergence"] },
    ],
  },
  {
    slug: "statistics", name: "Statistics", description: "Probability theory, statistical inference, regression analysis, and data analysis.",
    emoji: "📊", bgColor: "bg-gray-100", iconColor: "text-gray-600", questionCount: 1050,
    courses: [
      { id: "stat-prob", name: "Probability Theory", topics: ["Sample Spaces & Events","Conditional Probability","Bayes' Theorem","Random Variables","Probability Distributions"] },
      { id: "stat-inference", name: "Statistical Inference", topics: ["Estimation (Point & Interval)","Hypothesis Testing","t-tests & ANOVA","Chi-Square Tests","Non-Parametric Tests"] },
      { id: "stat-regression", name: "Regression Analysis", topics: ["Simple Linear Regression","Multiple Linear Regression","Logistic Regression","Model Diagnostics","Multicollinearity"] },
      { id: "stat-design", name: "Design of Experiments", topics: ["Completely Randomized Design","Factorial Designs","Blocking","Response Surface Methodology","Sample Size Determination"] },
    ],
  },
  {
    slug: "english", name: "English", description: "Literature, linguistics, academic writing, and communication skills.",
    emoji: "📝", bgColor: "bg-orange-100", iconColor: "text-orange-500", questionCount: 750,
    courses: [
      { id: "eng-literature", name: "English Literature", topics: ["Poetry Analysis","Drama & Theatre","The Novel","Literary Criticism","African Literature in English"] },
      { id: "eng-linguistics", name: "Linguistics", topics: ["Phonology & Phonetics","Morphology & Syntax","Semantics & Pragmatics","Sociolinguistics","Language Acquisition"] },
      { id: "eng-writing", name: "Academic Writing & Composition", topics: ["Essay Structure","Argumentation","Research Writing","Citation Styles (APA, MLA)","Editing & Proofreading"] },
      { id: "eng-comm", name: "Communication Skills", topics: ["Public Speaking","Listening Skills","Business Communication","Interpersonal Communication","Non-Verbal Communication"] },
    ],
  },
  {
    slug: "agriculture", name: "Agriculture", description: "Crop science, soil science, animal science, and agricultural economics.",
    emoji: "🌾", bgColor: "bg-lime-100", iconColor: "text-lime-600", questionCount: 850,
    courses: [
      { id: "agri-crop", name: "Crop Science", topics: ["Crop Physiology","Plant Breeding","Crop Production Systems","Post-Harvest Technology","Weed Management"] },
      { id: "agri-soil", name: "Soil Science", topics: ["Soil Formation & Classification","Soil Fertility & Nutrients","Soil Conservation","Irrigation & Drainage","Soil Microbiology"] },
      { id: "agri-animal", name: "Animal Science", topics: ["Animal Nutrition","Animal Breeding & Genetics","Livestock Production","Poultry Science","Animal Health & Diseases"] },
      { id: "agri-econ", name: "Agricultural Economics", topics: ["Farm Management","Agricultural Markets & Prices","Agricultural Policy","Rural Development","Food Security"] },
      { id: "agri-ext", name: "Agricultural Extension", topics: ["Extension Methods","Farming Systems Research","Participatory Rural Appraisal","Technology Transfer","Agribusiness"] },
    ],
  },
  {
    slug: "veterinary-medicine", name: "Veterinary Medicine", description: "Animal anatomy, veterinary pathology, clinical diagnosis, and animal surgery.",
    emoji: "🐄", bgColor: "bg-amber-200", iconColor: "text-amber-700", questionCount: 1000,
    courses: [
      { id: "vet-anatomy", name: "Veterinary Anatomy", topics: ["Comparative Anatomy","Musculoskeletal System","Cardiovascular System","Nervous System","Reproductive Anatomy"] },
      { id: "vet-pathology", name: "Veterinary Pathology", topics: ["General Pathology","Systemic Pathology","Veterinary Necropsy","Infectious Diseases","Parasitic Diseases"] },
      { id: "vet-pharma", name: "Veterinary Pharmacology", topics: ["Antimicrobials in Animals","Antiparasitics","Anesthetics & Analgesics","Hormonal Drugs","Drug Residues & Withdrawal"] },
      { id: "vet-clinical", name: "Clinical Veterinary Medicine", topics: ["Physical Examination","Diagnostic Imaging","Herd Health Management","Zoonotic Diseases","Preventive Medicine"] },
      { id: "vet-surgery", name: "Veterinary Surgery", topics: ["Surgical Principles","Wound Management","Soft Tissue Surgery","Orthopaedic Surgery","Reproductive Surgery"] },
    ],
  },
  {
    slug: "architecture", name: "Architecture", description: "Architectural design, building construction, urban planning, and environmental design.",
    emoji: "🏛️", bgColor: "bg-stone-100", iconColor: "text-stone-600", questionCount: 900,
    courses: [
      { id: "arch-design", name: "Architectural Design", topics: ["Design Process & Methodology","Space Planning","Form & Function","Sustainable Design","Design Studio Practice"] },
      { id: "arch-history", name: "History of Architecture", topics: ["Ancient & Classical Architecture","Medieval Architecture","Renaissance & Baroque","Modernism","Contemporary Architecture"] },
      { id: "arch-tech", name: "Building Technology & Construction", topics: ["Structural Systems","Building Materials","Building Services (MEP)","Construction Methods","Building Codes"] },
      { id: "arch-urban", name: "Urban Design & Planning", topics: ["Urban Form & Structure","Land Use Planning","Housing Design","Transportation Planning","Smart Cities"] },
    ],
  },
  {
    slug: "marketing", name: "Marketing", description: "Consumer behaviour, digital marketing, branding, and market research.",
    emoji: "📣", bgColor: "bg-pink-100", iconColor: "text-pink-500", questionCount: 800,
    courses: [
      { id: "mkt-principles", name: "Principles of Marketing", topics: ["Marketing Mix (4Ps)","Market Segmentation","Consumer Behaviour","Competitive Analysis","Marketing Ethics"] },
      { id: "mkt-digital", name: "Digital Marketing", topics: ["SEO & SEM","Social Media Marketing","Email Marketing","Content Marketing","Analytics & KPIs"] },
      { id: "mkt-research", name: "Market Research", topics: ["Research Design","Qualitative vs Quantitative Methods","Survey Design","Data Analysis for Marketing","Focus Groups"] },
      { id: "mkt-branding", name: "Brand Management", topics: ["Brand Identity & Equity","Brand Positioning","Brand Extensions","Brand Communication","Managing Brand Crisis"] },
    ],
  },
  {
    slug: "environmental-science", name: "Environmental Science", description: "Ecology, climate change, environmental policy, pollution, and natural resource management.",
    emoji: "🌿", bgColor: "bg-green-100", iconColor: "text-green-500", questionCount: 850,
    courses: [
      { id: "env-ecology", name: "Ecology & Ecosystems", topics: ["Ecosystem Structure & Function","Nutrient Cycles","Biodiversity","Habitat Loss","Invasive Species"] },
      { id: "env-climate", name: "Climate Science & Change", topics: ["Greenhouse Effect","Climate Models","Impacts of Climate Change","Mitigation Strategies","Climate Policy (Paris Agreement)"] },
      { id: "env-pollution", name: "Environmental Pollution", topics: ["Air Pollution","Water Pollution","Soil Contamination","Noise Pollution","Waste Management"] },
      { id: "env-policy", name: "Environmental Policy & Law", topics: ["Environmental Impact Assessment","International Environmental Agreements","Environmental Governance","SDGs","Green Economy"] },
      { id: "env-resources", name: "Natural Resource Management", topics: ["Forest Management","Water Resource Management","Fisheries Management","Renewable Energy","Land Restoration"] },
    ],
  },
];
