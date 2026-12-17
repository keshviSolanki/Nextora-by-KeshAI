export const TROPHY_IMG_SRC = "/images/trophy-award.png";

export const HERO_SLIDES = [
  {
    src: "/images/working.png",
    alt: "Focused Career Work",
    bannerBg: "from-[#ECECE9] via-[#F4F3EF] to-[#FCE4CE]",
  },
  {
    src: "/images/programming.png",
    alt: "Software Engineering & Coding",
    bannerBg: "from-[#E7E7E4] via-[#F2F2EF] to-[#F9DEC7]",
  },
  {
    src: "/images/AI-chat.png",
    alt: "AI Career Companion",
    bannerBg: "from-[#EFECE6] via-[#F6F4EF] to-[#FDE7D2]",
  },
  {
    src: "/images/team-work.png",
    alt: "Team Collaboration",
    bannerBg: "from-[#EAE9E4] via-[#F4F2EC] to-[#F7DEC4]",
  },
  {
    src: "/images/WFH.png",
    alt: "Work From Home & Hybrid Jobs",
    bannerBg: "from-[#EDECE8] via-[#F5F4F0] to-[#FBE2CA]",
  },
  {
    src: "/images/upgrade-plan.png",
    alt: "Upgrade Your Career",
    bannerBg: "from-[#E8E8E5] via-[#F3F2EE] to-[#FAD8B8]",
  },
];

export const INITIAL_JOBS = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Google",
    location: "Bengaluru, India",
    type: "Full-time",
    mode: "Hybrid",
    posted: "2h ago",
    match: 95,
    description:
      "Work on cutting-edge AI products and help billions of users solve everyday problems...",
    logoType: "google",
    applied: false,
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "Microsoft",
    location: "Hyderabad, India",
    type: "Full-time",
    mode: "Remote",
    posted: "3h ago",
    match: 92,
    description:
      "Build scalable web applications using React and modern cloud UI frameworks...",
    logoType: "microsoft",
    applied: false,
  },
  {
    id: 3,
    title: "SDE Intern",
    company: "Amazon",
    location: "Bengaluru, India",
    type: "Internship",
    mode: "Hybrid",
    posted: "4h ago",
    match: 88,
    description:
      "Join our development team and work on innovative distributed cloud services...",
    logoType: "amazon",
    applied: false,
  },
];

export const INITIAL_SKILLS = [
  "Python",
  "React",
  "FastAPI",
  "PostgreSQL",
  "JavaScript",
  "MongoDB",
  "Git",
];

export const SKILL_CATEGORIES = [
  "Frontend",
  "Backend",
  "Database",
  "AI-ML",
  "Tools",
  "Soft Skills",
  "Programming languages",
  "Cloud and DevOps",
  "Other skills",
];

export const INITIAL_MASTER_SKILLS = [
  {
    id: "sk-1",
    name: "Python",
    category: "Programming languages",
    proficiency: "Advanced",
    years: "2",
    source: "Manually added",
    confirmed: true,
  },
  {
    id: "sk-2",
    name: "JavaScript",
    category: "Programming languages",
    proficiency: "Advanced",
    years: "2",
    source: "Manually added",
    confirmed: true,
  },
  {
    id: "sk-3",
    name: "React",
    category: "Frontend development",
    proficiency: "Advanced",
    years: "1.5",
    source: "Manually added",
    confirmed: true,
  },
  {
    id: "sk-4",
    name: "FastAPI",
    category: "Backend development",
    proficiency: "Intermediate",
    years: "1",
    source: "Manually added",
    confirmed: true,
  },
  {
    id: "sk-5",
    name: "PostgreSQL",
    category: "Databases",
    proficiency: "Intermediate",
    years: "1",
    source: "Manually added",
    confirmed: true,
  },
  {
    id: "sk-6",
    name: "MongoDB",
    category: "Databases",
    proficiency: "Intermediate",
    years: "1.5",
    source: "Manually added",
    confirmed: true,
  },
  {
    id: "sk-7",
    name: "Git",
    category: "Developer tools",
    proficiency: "Advanced",
    years: "2",
    source: "Manually added",
    confirmed: true,
  },
  {
    id: "sk-8",
    name: "LangChain",
    category: "Generative AI",
    proficiency: "Intermediate",
    years: "",
    source: "Resume extracted",
    confirmed: false,
  },
  {
    id: "sk-9",
    name: "Docker",
    category: "Cloud and DevOps",
    proficiency: "Beginner",
    years: "",
    source: "Resume extracted",
    confirmed: false,
  },
];

export const INITIAL_EDUCATION = [
  {
    id: "edu-1",
    degree: "Bachelor of Engineering (B.E.)",
    specialization: "Information Technology",
    institution: "Engineering Institute of Technology",
    university: "State Technological University",
    startYear: "2023",
    endYear: "2027",
    currentlyStudying: true,
    grade: "8.7 CGPA",
    description:
      "Core coursework in Data Structures, Algorithms, Operating Systems, Database Management Systems, and AI Engineering.",
  },
];

export const INITIAL_EXPERIENCE = [];

export const INITIAL_PROJECTS = [
  {
    id: "proj-1",
    name: "AI Career & Job Matching Workspace",
    category: "Full-Stack & Generative AI",
    shortDescription:
      "Role-aware job recommendation platform with interactive AI career guidance.",
    detailedDescription:
      "Built a responsive web dashboard featuring resume parsing workflows, real-time skill gap tracking, and conversational career preparation.",
    technologies: ["React", "Tailwind CSS", "FastAPI", "PostgreSQL"],
    githubUrl: "",
    liveUrl: "",
    thumbnail: "",
    startDate: "2026-08",
    endDate: "Present",
    achievements:
      "Designed modular multi-resume profile architecture without cross-overwriting user-confirmed data.",
    source: "Manually added",
  },
];

export const INITIAL_CERTIFICATIONS = [
  {
    id: "cert-1",
    type: "Certification",
    name: "Generative AI & RAG Engineering Foundations",
    organization: "Cloud & AI Skills Academy",
    issueDate: "2026-09",
    expirationDate: "",
    credentialId: "",
    credentialUrl: "",
  },
];

export const INITIAL_RESUMES = [
  {
    id: "res-1",
    resumeName: "Full-Stack Software Engineer Resume",
    targetRole: "Full-Stack / MERN Developer",
    originalFilename: "Software_Engineer_Resume_v1.pdf",
    uploadDate: "Dec 12, 2026",
    fileType: "PDF",
    parsingStatus: "Parsed",
    isDefault: true,
    extractedSkills: ["React", "JavaScript", "MongoDB", "Node.js", "Git"],
    associatedProjects: ["AI Career & Job Matching Workspace"],
    summarySnippet:
      "Full-stack developer experienced in building responsive React interfaces, REST APIs, and relational/NoSQL data layers.",
  },
  {
    id: "res-2",
    resumeName: "AI & Python Backend Engineer Resume",
    targetRole: "AI Engineer / Python Developer",
    originalFilename: "AI_Python_Engineer_Resume.docx",
    uploadDate: "Dec 14, 2026",
    fileType: "DOCX",
    parsingStatus: "Parsed",
    isDefault: false,
    extractedSkills: ["Python", "FastAPI", "PostgreSQL", "LangChain", "Docker"],
    associatedProjects: ["AI Career & Job Matching Workspace"],
    summarySnippet:
      "Python and AI developer focused on FastAPI microservices, structured SQL pipelines, and LLM retrieval workflows.",
  },
];
