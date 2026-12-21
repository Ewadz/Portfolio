
export const profile = {
  name: "Eduard A. Matubaran",
  title: "Computer Science · Software Engineering",
  intro:
    "I'm a Computer Science student specializing in Software Engineering, with an interest in software development, computer networking, and cybersecurity.",
  email: "eduardmatubaran13@gmail.com",
  github: "https://github.com/Ewadz",
  linkedin: "https://www.linkedin.com/in/eduard-matubaran-15383912b/",
  resume: "/resume.pdf",
  availability: "Software Engineer Intern at \n A. Macalindong Group of Companies (AMGC)",

};

//ADD Projects 
export const projects = [
  {
    id: "macroid",
    name: "MacroID",
    type: "Desktop · Computer Vision",
    description:
      "A desktop application for identifying freshwater macroinvertebrates and supporting river ecosystem assessment.",
    stack: ["Python", "PyQt6", "YOLOv11", "EfficientNetB7", "FastAPI", "PostgreSQL"],
    image: "/project-macroid.png",
    details:
      "MacroID combines image analysis, specimen identification, and assessment workflows into a desktop experience.",
  },
  {
    id: "heysweets",
    name: "HeySweets",
    type: "Web Application",
    description:
      "A bakery recipe and ingredient cost manager for tracking recipes, packaging, selling prices, and estimated profits.",
    stack: ["React", "Vite", "Tailwind CSS"],
    image: "/project-heysweets.png",
    details:
      "HeySweets helps organize ingredients and recipes and estimate the cost of making products.",
  },
  {
    id: "tahanan",
    name: "Tahanan Manila",
    type: "Mobile Application",
    description:
      "A Flutter and Dart mobile project for discovering and booking rooms and rental spaces in Manila.",
    stack: ["Flutter", "Dart", "Firebase"],
    image: "/project-mobile.png",
    details:
      "A student team project focused on exploring room listings, property details, and booking flows.",
  },
  {
    id: "dinner",
    name: "What'sForDinner",
    type: "iOS Application",
    description: "An iOS recipe discovery application using TheMealDB API.",
    stack: ["Swift", "TheMealDB API", "Firebase"],
    image: "/project-dinner.png",
    details:
      "An iOS app that helps users browse recipe ideas and meal details.",
  },
  {
    id: "seafood",
    name: "Seafood Bulk Buyer System",
    type: "Desktop Application",
    description: "A desktop system connecting seafood sellers and buyers.",
    stack: ["Python", "PyQt6", "QML", "JSON"],
    image: "/project-seafood.png",
    details:
      "A student desktop project for seafood selling and buying workflows.",
  },
];

//Add certifications
export const certifications = [
  {
    name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
    category: "Cybersecurity & Security Fundamentals",
    issued: "July 2026",
    image: "/badges/microsoft-sc900.png",
    issuer: "Microsoft",
    detail: "Fundamentals of security, compliance, and identity.",
    url: "https://www.credly.com/badges/57edbdaf-90ff-483d-947c-4a5d68e8be02",
    featured: true,
  },
  {
    name: "Introduction to Cybersecurity",
    category: "Cybersecurity & Security Fundamentals",
    issued: "July 2026",
    image: "/badges/cisco-cybersecurity.png",
    issuer: "Cisco Networking Academy",
    detail: "Foundational cybersecurity concepts and digital safety.",
    url: "https://www.credly.com/badges/e6494d62-c6f5-4021-a391-62836aa5e3a2",
    featured: true,
  },
  {
    name: "Software Testing Fundamentals and Methodologies",
    category: "Software Engineering",
    issued: "October 2026",
    image: "/badges/STFM.png",
    issuer: "Microsoft via Coursera",
    detail: "Build a robust understanding of software quality assurance and the critical role testing plays within the Software Development Life Cycle (SDLC).",
    url: "https://coursera.org/share/7dd624551ca09795dccd5554bd9e84b1",
    featured: false,
  },
  {
    name: "Software Engineering",
    category: "Software Engineering",
    issued: "April 2026",
    image: "/badges/SoftwareEngineering.png",
    issuer: "The Hong Kong University of Science and Technology via Coursera",
    detail: "Software Engineering skill and techniques being used in Software Development Life Cycle (SDLC).",
    url: "https://coursera.org/share/c96cd8d02b475fec281cc96016f52846",
    featured: true,
  },
  {
    name: "Software Testing, Deployment, and Maintenance Strategies",
    category: "Software Engineering",
    issued: "June 2026",
    image: "/badges/STDMS.png",
    issuer: "IBM via Coursera",
    detail: "End-to-end Testing and Release Management covering QA coordination, structured deployment checklists, and post-launch monitoring.",
    url: "https://coursera.org/share/9867018b882d0912cb0b6c2412c02168",
    featured: true,
  },
  {
    name: "Software Engineering: Software Design and Project Management",
    category: "Software Engineering",
    issued: "April 2026",
    image: "/badges/SDPM.png",
    issuer: "The Hong Kong University of Science and Technology via Coursera",
    detail: "Experienced in guiding applications through the full Software Development Life Cycle (SDLC), from initial project planning and systems analysis to architectural design.",
    url: "https://coursera.org/share/39127be992cd4565216daec34809e5c8",
    featured: false,
  },
  {
    name: "INNOVATION CHALLENGE IN MSEUF",
    category: "Certificate of Participation",
    issued: "May 2025",
    image: "/badges/participation.png",
    issuer: "MSEUF Research Publication Incubation, & Utilization Center",
    detail: "An innovation where we spark a sustainable future",
    url: "https://kommodo.ai/i/hwCEQ9b5Wk0kHRJcFEV5",
    featured: false,
  },
  {
    name: "OpenIT bootcamp",
    category: "Certificate of Participation",
    issued: "May 2026",
    image: "/badges/participation2.png",
    issuer: "OpenIT",
    detail: "Applied Full Stack and Data Science Bootcamp 2026: Data Science Track",
    url: "https://credsverse.com/credentials/e46e9bb7-4897-43ff-a3a0-a977c28adf72?preview=1",
    featured: false,
  }

];

//Add achievements
export const achievements = [
  {
  id: "achievement-1",
  title: "OpeniT Bootcamp",
  organization: "OpeniT",
  date: "May 2026",
  description: "Top performer in the Applied Full Stack and Data Science Bootcamp 2026: Data Science track.",
  image: "/achievements/achievement-1.png",
  url: "https://credsverse.com/credentials/534c1f61-1515-4c22-8af3-9418be9b59fa?preview=1",
  featured: true,
  },
  {
  id: "achievement-2",
  title: "Academic Scholar",
  organization: "MSEUF",
  date: "August 2026",
  description: "Qualified to Academic Scholarship - College Grant for First Semester A.Y.2026-2027 with a grade point average of 1.41",
  image: "/achievements/achievement-2.png",
  url: "https://kommodo.ai/i/wYS0Oz88DT2ixQ8DJoGi",
  featured: true,
  },

];

// Add skills
export const skills = [
  {
    title: "Development",
    items: [
      "Python",
      "Java",
      "JavaScript",
      "React",
      "Swift",
      "Flutter",
      "Dart",
    ],
  },
  {
    title: "Tools & Frameworks",
    items: ["Git", "GitHub", "Vite", "PyQt6", "FastAPI", "Firebase"],
  },
  {
    title: "Areas of Interest",
    items: [
      "Software Engineering",
      "Networking",
      "Cybersecurity",
      "Software Testing",
      "UI / UX",
    ],
  },
];
