export const profile = {
  name: "Mohaned Ahmed",
  title: "Frontend & Full-Stack Developer",
  tagline:
    "Computer Science & Engineering student focused on building practical, user-friendly software. I enjoy working across frontend, backend, and mobile development to create clean applications that solve real problems.",
  email: "mohamedmohaned633@gmail.com",
  schoolEmail: "Mohaned.Ahmed@louisville.edu",
  phone: "(717) 888-0735",
  github: "https://github.com/mohaned0002",
  linkedin: "https://www.linkedin.com/in/mohanedahmed/",
  location: "Louisville, KY",
};

export const education = [
  {
    degree: "B.S. in Computer Science & Engineering",
    school: "University of Louisville — J.B. Speed School of Engineering",
    graduation: "Expected May 2027",
    gpa: "4.0 / 4.0",
    credits: "102 credits completed",
    note: "Self-funded — 100% of tuition",
    coursework: [
      "Data Structures",
      "Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Computer Organization",
      "Computer Networks",
      "Database Systems",
    ],
  },
  {
    degree: "B.E. in Computer & Communication Engineering",
    school: "Alexandria University — Faculty of Engineering",
    graduation: "Expected September 2026",
    gpa: "3.03 / 4.0",
    credits: "136 credits completed",
    coursework: [
      "Electric Circuits",
      "Digital Systems",
      "Signals and Systems",
      "Microprocessors",
      "Communication Systems",
      "Computer Architecture",
      "Control Systems",
      "Embedded Systems",
      "Power Electronics",
      "Electromagnetic Fields",
    ],
  },
];

export const activities = [
  {
    role: "PR Coordinator",
    organization: "AYG Society, Alexandria University",
    date: "2022 – 2023",
    bullets: [
      "Managed public relations activities and supported event organization",
    ],
  },
  {
    role: "YP Friend",
    organization: "Young People's Library, Bibliotheca Alexandrina",
    date: "2019 – 2020",
    bullets: [
      "Supported youth-focused library activities and community programming",
    ],
  },
];

export const experience = [
  {
    role: "Software Engineering Intern",
    company: "TotalEnergies",
    date: "July 2024",
    location: "Alexandria, Egypt",
    bullets: [
      "Developed a Flutter mobile app (OPSBA) that automated plant maintenance tracking and replaced manual paper-based reporting across the facility.",
      "Implemented automated MTTR / MTBF calculation through real-time data syncing to Google Sheets, giving engineers instant reliability metrics.",
      "Built real-time machine status logging and email alerts for on-call engineers using Firebase and Google Sheets API.",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Google Sheets API", "Android Studio"],
  },
];

export interface Project {
  title: string;
  description: string;
  tech: string[];
  role: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  reportUrl?: string;
  image?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "WebSocket Restaurant Ordering System",
    description:
      "Real-time restaurant ordering platform built for the UofL CSE Capstone (Team 6). Features a customer ordering page with menu/cart UI and a kitchen dashboard — both synced instantly via WebSocket connections. Presented at the UofL Engineering Design & Innovation Showcase.",
    tech: [
      "JavaScript",
      "WebSockets",
      "Java",
      "HTML/CSS",
      "GitHub Actions",
      "CI/CD",
    ],
    role: "Team Member — Built the customer-facing frontend end-to-end",
    highlights: [
      "Customer ordering page with mobile-first responsive layout, live menu, and cart",
      "Kitchen dashboard with real-time incoming order feed",
      "Bi-directional WebSocket sync for instant order-status updates",
      "Java WebSocket server with strict-mode JSON parsing",
      "CI/CD deployment via GitHub Actions",
    ],
    liveUrl: "https://sam.dwns.dev/demos/index.html",
    repoUrl: "https://github.com/uofl-spring-2025-capstone",
    image: "/images/WhatsApp_Image_2026-05-01_at_10_30_22_PM__2_.jpeg",
    featured: true,
  },
  {
    title: "Smart Temperature Monitoring & Alert System",
    description:
      "CSE 525 final project that combines a Raspberry Pi, DHT22 temperature/humidity sensor, Google Sheets logging, and a Flask dashboard into a small real-time IoT monitoring system with local buzzer and email alerts.",
    tech: [
      "Python",
      "Flask",
      "Raspberry Pi",
      "DHT22",
      "GPIO",
      "Google Sheets API",
      "Email Alerts",
    ],
    role: "Solo Developer — Embedded IoT & Web Dashboard",
    highlights: [
      "Collected live temperature and humidity readings from a Raspberry Pi sensor setup",
      "Logged timestamped sensor data to Google Sheets through a service account API",
      "Built a Flask dashboard with live readings, status colors, and a temperature graph",
      "Triggered an active-low buzzer when readings crossed the configured threshold",
      "Added duplicate-safe email alerts so each dangerous reading sends only one notification",
    ],
    liveUrl: "https://youtube.com/shorts/zfdfMtbPfMI",
    reportUrl: "/docs/cse525-smart-temperature-report.pdf",
  },
  {
    title: "Multi-Office Car Rental Reservation System",
    description:
      "Full-stack car rental platform supporting multi-location operations with search, filtering, reservation management, and complete CRUD operations. Built during Database Systems coursework at Alexandria University.",
    tech: ["React", "Node.js", "SQL", "REST API", "CRUD"],
    role: "Team Member — Full Stack",
    highlights: [
      "React frontend with responsive UI components",
      "Multi-office search and vehicle availability filtering",
      "Complete reservation lifecycle: create, modify, cancel",
      "RESTful API architecture backed by relational SQL database",
    ],
    repoUrl: "https://github.com/Ab-Romia/Car-Rental-System",
  },
  {
    title: "Machine Tracking Mobile Application",
    description:
      "Total Maintenance mobile app developed during my TotalEnergies internship for OPSBA operations. The app tracks machine on/off status, logs user actions and machine errors, and supports MTTR/MTBF reporting to improve maintenance workflows.",
    tech: ["Flutter", "Dart", "Firebase", "Google Sheets API"],
    role: "Solo Developer — Full Stack Mobile",
    highlights: [
      "Tracked operational status with timestamps for machine start and stop events",
      "Logged machine names, users, error types, comments, and maintenance details",
      "Generated Google Sheets records used for reporting and analysis",
      "Calculated MTTR and MTBF metrics to support reliability decisions",
      "Helped identify repeated machine errors and reduce manual maintenance paperwork",
    ],
    reportUrl: "/docs/total-app-report.pdf",
  },
  {
    title: "Inventory Management System",
    description:
      "Object-oriented inventory system with separate admin and employee interfaces, role-based access control, and persistent data storage.",
    tech: ["Java", "OOP", "File I/O"],
    role: "Solo Developer",
    highlights: [
      "Role-based permissions: admin vs. employee views",
      "Persistent data storage across sessions",
      "Clean OOP architecture with separation of concerns",
    ],
  },
  {
    title: "Chess Backend",
    description:
      "Object-oriented chess engine implementing full move validation, board-state management, and check/checkmate detection.",
    tech: ["Java", "OOP", "Algorithms"],
    role: "Team of 2",
    highlights: [
      "Complete move validation for all piece types",
      "Board-state management and turn tracking",
      "Check, checkmate, and stalemate detection",
    ],
  },
  {
    title: "3D Tic-Tac-Toe Game",
    description:
      "Designed and implemented the game logic for a 3D Tic-Tac-Toe game in C, including board-state management, turn handling, and win-condition checking.",
    tech: ["C", "Game Logic", "Algorithms"],
    role: "Team of 2 — Game Logic Development",
    highlights: [
      "Implemented the core logic for a 3D Tic-Tac-Toe board",
      "Handled player turns, move validation, and game-state updates",
      "Built win-condition checks across rows, columns, layers, and diagonals",
    ],
    repoUrl: "https://github.com/mohaned0002/TicTac",
  },
];

export const skills = {
  languages: [
    { name: "JavaScript", level: 90 },
    { name: "Java", level: 85 },
    { name: "Python", level: 75 },
    { name: "C / C++", level: 70 },
    { name: "Dart", level: 72 },
    { name: "SQL", level: 80 },
    { name: "HTML / CSS", level: 92 },
  ],
  frameworks: [
    { name: "React", level: 85 },
    { name: "Node.js", level: 82 },
    { name: "Flutter", level: 75 },
    { name: "Flask", level: 72 },
    { name: "WebSockets", level: 80 },
    { name: "REST APIs", level: 85 },
    { name: "Firebase", level: 75 },
  ],
  tools: [
    { name: "Git / GitHub", level: 88 },
    { name: "GitHub Actions CI/CD", level: 70 },
    { name: "Android Studio", level: 72 },
    { name: "Google Sheets API", level: 74 },
    { name: "Raspberry Pi / GPIO", level: 70 },
    { name: "Gradle", level: 65 },
  ],
};
