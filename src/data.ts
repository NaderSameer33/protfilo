import type { SimpleIcon } from "simple-icons";
import {
  siAndroid,
  siAndroidstudio,
  siApple,
  siDart,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGithubactions,
  siGooglegemini,
  siGooglemaps,
  siGoogleplay,
  siPostman,
  siSocketdotio,
} from "simple-icons";

export type Skill = { name: string; icon: SimpleIcon };

export const PROFILE = {
  name: "Nader Sameer",
  first: "Nader",
  role: "Flutter Developer",
  location: "Mansoura, Egypt",
  email: "nadersam33r@gmail.com",
  phone: "+20 128 041 0172",
  whatsapp: "https://wa.me/201280410172",
  github: "https://github.com/NaderSameer33",
  linkedin: "https://linkedin.com/in/nader-sameer",
  photo: "optimized/me-cutout.webp",
  cv: "cv/Nader_Sameer_Flutter_Cv.pdf",
};

export const STATS = [
  { value: 5, suffix: "+", label: "Production-grade Flutter apps" },
  { value: 2, suffix: "+", label: "Engineering roles & training" },
  { value: 60, suffix: "fps", label: "Smooth native-feel UI" },
];

/** Logos orbiting behind / in front of the portrait. */
export const ORBIT_INNER: Skill[] = [
  { name: "Flutter", icon: siFlutter },
  { name: "Firebase", icon: siFirebase },
  { name: "Dart", icon: siDart },
  { name: "Gemini AI", icon: siGooglegemini },
  { name: "Android", icon: siAndroid },
  { name: "iOS", icon: siApple },
];

export const ORBIT_OUTER: Skill[] = [
  { name: "Socket.IO", icon: siSocketdotio },
  { name: "Google Maps", icon: siGooglemaps },
  { name: "Git", icon: siGit },
  { name: "GitHub Actions", icon: siGithubactions },
  { name: "Postman", icon: siPostman },
  { name: "Figma", icon: siFigma },
  { name: "Google Play", icon: siGoogleplay },
  { name: "Android Studio", icon: siAndroidstudio },
];

export const MARQUEE: Skill[] = [
  { name: "Flutter", icon: siFlutter },
  { name: "Dart", icon: siDart },
  { name: "Firebase", icon: siFirebase },
  { name: "Gemini AI", icon: siGooglegemini },
  { name: "Socket.IO", icon: siSocketdotio },
  { name: "Google Maps", icon: siGooglemaps },
  { name: "Android", icon: siAndroid },
  { name: "iOS", icon: siApple },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub },
  { name: "GitHub Actions", icon: siGithubactions },
  { name: "Postman", icon: siPostman },
  { name: "Figma", icon: siFigma },
  { name: "Google Play", icon: siGoogleplay },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: "E-Commerce" | "EdTech" | "AI & Health";
  period: string;
  accent: string;
  glow: string;
  watermark: string;
  description: string;
  highlights: string[];
  tech: string[];
  screens: { src: string; label: string }[];
  github: string;
  store?: string;
};

export const CATEGORIES = ["All", "E-Commerce", "EdTech", "AI & Health"] as const;

export const PROJECTS: Project[] = [
  {
    id: "sala-thimar",
    title: "Sala Thimar",
    subtitle: "Fresh fruits & vegetables e-commerce",
    category: "E-Commerce",
    period: "10/2025 – 02/2026",
    accent: "#22c55e",
    glow: "rgba(34, 197, 94, 0.30)",
    watermark: "THIMAR",
    description:
      "A grocery delivery app built for speed and offline resilience, with live map tracking, notifications and a smooth checkout.",
    highlights: [
      "Cubit state management across auth, catalog and cart flows",
      "REST APIs for products, cart sync and authentication",
      "Offline-first caching with Hive and SharedPreferences",
      "Payment gateway, Google Maps tracking and push notifications",
    ],
    tech: ["Flutter", "Cubit", "REST API", "Hive", "SharedPreferences", "Google Maps", "Payments"],
    screens: [
      { src: "optimized/thimar-categories.webp", label: "Categories" },
      { src: "optimized/thimar-home.webp", label: "Home" },
      { src: "optimized/thimar-account.webp", label: "Account" },
    ],
    github: "https://github.com/NaderSameer33/Sala_Thi3ar",
    store: "https://play.google.com/store",
  },
  {
    id: "euraka",
    title: "Euraka LMS",
    subtitle: "Role-based learning management system",
    category: "EdTech",
    period: "10/2025 – 02/2026",
    accent: "#8b5cf6",
    glow: "rgba(139, 92, 246, 0.32)",
    watermark: "EURAKA",
    description:
      "An educational platform with dedicated teacher and student experiences, real-time classroom communication and multimedia support.",
    highlights: [
      "Clean Architecture with Bloc/Cubit and feature-first modules",
      "Dio networking layer with structured error handling",
      "GoRouter navigation and GetIt dependency injection",
      "Real-time updates over Socket.IO and Flutter Secure Storage",
    ],
    tech: ["Flutter", "Bloc / Cubit", "Clean Architecture", "Dio", "Socket.IO", "GetIt", "GoRouter"],
    screens: [
      { src: "optimized/euraka-teacher.webp", label: "Teacher" },
      { src: "optimized/euraka-student.webp", label: "Student" },
      { src: "optimized/euraka-splash.webp", label: "Splash" },
    ],
    github: "https://github.com/NaderSameer33/Euraka",
  },
  {
    id: "etmaen",
    title: "Etmaen",
    subtitle: "AI-powered mental health support",
    category: "AI & Health",
    period: "05/2026 – 08/2026",
    accent: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.30)",
    watermark: "ETMAEN",
    description:
      "A mental wellness companion that pairs AI assistance from the Google Gemini API with doctor profiles, Firebase and daily reminders.",
    highlights: [
      "AI support assistant powered by the Google Gemini API",
      "Cubit and Clean Architecture for maintainable features",
      "Firebase services, REST APIs and doctor information views",
      "Scheduled local notifications for daily check-ins",
    ],
    tech: ["Flutter", "Cubit", "Clean Architecture", "Gemini API", "Firebase", "Local Notifications"],
    screens: [
      { src: "optimized/etmaen-doctor.webp", label: "Doctor" },
      { src: "optimized/etmaen-home.webp", label: "Home" },
      { src: "optimized/etmaen-splash.webp", label: "Splash" },
    ],
    github: "https://github.com/NaderSameer33/Etmaen",
  },
  {
    id: "waheed",
    title: "Waheed Hassan",
    subtitle: "Modern retail shopping app",
    category: "E-Commerce",
    period: "02/2026 – 04/2026",
    accent: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.28)",
    watermark: "WAHEED",
    description:
      "A shopping app built on Clean Architecture, combining Firebase auth and notifications with offline Hive storage and secure tokens.",
    highlights: [
      "Product browsing, categories, authentication and cart",
      "Cubit state management under Clean Architecture",
      "Hive, SharedPreferences and Flutter Secure Storage",
      "Firebase integration and push notifications",
    ],
    tech: ["Flutter", "Cubit", "Clean Architecture", "Firebase", "Hive", "Secure Storage"],
    screens: [
      { src: "optimized/waheed-products.webp", label: "Products" },
      { src: "optimized/waheed-home.webp", label: "Home" },
      { src: "optimized/waheed-splash.webp", label: "Splash" },
    ],
    github: "https://github.com/NaderSameer33/waheed",
  },
  {
    id: "avon",
    title: "AVON Cosmetics",
    subtitle: "Beauty & skincare e-commerce",
    category: "E-Commerce",
    period: "2025 – 2026",
    accent: "#ec4899",
    glow: "rgba(236, 72, 153, 0.30)",
    watermark: "AVON",
    description:
      "A cosmetics storefront with Dio networking, Google Maps address picking, skeleton loading and expressive Lottie animations.",
    highlights: [
      "Responsive storefront with ScreenUtil and custom theming",
      "Dio networking for catalog, cart and profile endpoints",
      "Google Maps and Geolocator for delivery addresses",
      "Skeletonizer loading states and Lottie animations",
    ],
    tech: ["Flutter", "Dio", "Google Maps", "Geolocator", "Skeletonizer", "Lottie"],
    screens: [
      { src: "optimized/avon-cart.webp", label: "Cart" },
      { src: "optimized/avon-home.webp", label: "Home" },
      { src: "optimized/avon-profile.webp", label: "Profile" },
    ],
    github: "https://github.com/NaderSameer33/cosmetics",
  },
];

export const SKILL_GROUPS: {
  title: string;
  text: string;
  icons: Skill[];
  tags: string[];
  wide?: boolean;
}[] = [
  {
    title: "Flutter & Dart core",
    text: "Cross-platform apps with reusable widgets, responsive layouts and smooth animations.",
    icons: [
      { name: "Flutter", icon: siFlutter },
      { name: "Dart", icon: siDart },
      { name: "Android", icon: siAndroid },
      { name: "iOS", icon: siApple },
    ],
    tags: ["Bloc / Cubit", "Responsive UI", "Animations", "Custom Widgets"],
    wide: true,
  },
  {
    title: "Backend & AI",
    text: "Firebase, real-time sockets and AI features.",
    icons: [
      { name: "Firebase", icon: siFirebase },
      { name: "Gemini AI", icon: siGooglegemini },
      { name: "Socket.IO", icon: siSocketdotio },
    ],
    tags: ["REST · Dio", "JSON", "FCM"],
  },
  {
    title: "Architecture",
    text: "Code that stays easy to change.",
    icons: [],
    tags: ["Clean Architecture", "SOLID", "GetIt", "GoRouter", "Dartz"],
  },
  {
    title: "Storage & security",
    text: "Offline-first caching and encrypted persistence.",
    icons: [],
    tags: ["Hive", "SharedPreferences", "GetStorage", "Secure Storage"],
  },
  {
    title: "Integrations, tooling & release",
    text: "Maps, payments, version control, CI/CD and shipping to Google Play.",
    icons: [
      { name: "Google Maps", icon: siGooglemaps },
      { name: "Git", icon: siGit },
      { name: "GitHub Actions", icon: siGithubactions },
      { name: "Postman", icon: siPostman },
      { name: "Figma", icon: siFigma },
      { name: "Google Play", icon: siGoogleplay },
    ],
    tags: ["Payments", "Notifications", "CI/CD", "Play Console"],
    wide: true,
  },
];

export type Skill3DItem = {
  name: string;
  tag: string;
  color: string;
  summary: string;
  projects: string[];
  icon?: SimpleIcon;
  customIcon?: "bloc" | "arch" | "api" | "hive";
};

export const SKILLS_3D: Skill3DItem[] = [
  {
    name: "Flutter",
    tag: "Core",
    color: "#47C5FB",
    summary: "Cross-platform iOS & Android UI crafted for 60fps performance, responsive sizing and expressive animations.",
    projects: ["Sala Thimar", "Euraka LMS", "Etmaen", "Waheed Hassan", "AVON Cosmetics"],
    icon: siFlutter,
  },
  {
    name: "Dart",
    tag: "Language",
    color: "#0175C2",
    summary: "Strongly typed, null-safe Dart 3 codebases with clean models, sealed states and async streams.",
    projects: ["All 5 Flutter Apps"],
    icon: siDart,
  },
  {
    name: "Bloc / Cubit",
    tag: "State",
    color: "#8B5CF6",
    summary: "Predictable state management separating business logic cleanly from UI widgets across auth, cart and feeds.",
    projects: ["Sala Thimar", "Euraka LMS", "Etmaen", "Waheed Hassan"],
    customIcon: "bloc",
  },
  {
    name: "Clean Arch",
    tag: "Architecture",
    color: "#10B981",
    summary: "Feature-first presentation, domain and data layers wired with GetIt DI and GoRouter navigation.",
    projects: ["Euraka LMS", "Etmaen", "Waheed Hassan", "Growfet"],
    customIcon: "arch",
  },
  {
    name: "Firebase",
    tag: "Backend",
    color: "#FFCA28",
    summary: "Authentication, cloud data sync and push notifications powering real-time user engagement.",
    projects: ["Etmaen", "Waheed Hassan"],
    icon: siFirebase,
  },
  {
    name: "Gemini AI",
    tag: "AI",
    color: "#60A5FA",
    summary: "Conversational mental health assistance integrated via the Google Gemini API with responsive streaming UX.",
    projects: ["Etmaen"],
    icon: siGooglegemini,
  },
  {
    name: "REST · Dio",
    tag: "Networking",
    color: "#06B6D4",
    summary: "Structured Dio HTTP clients with interceptors, token headers, JSON parsing and graceful error handling.",
    projects: ["Sala Thimar", "Euraka LMS", "AVON Cosmetics", "Growfet"],
    customIcon: "api",
  },
  {
    name: "Socket.IO",
    tag: "Real-Time",
    color: "#E2E8F0",
    summary: "Live bidirectional messaging and classroom event updates for interactive teacher/student flows.",
    projects: ["Euraka LMS"],
    icon: siSocketdotio,
  },
  {
    name: "Hive & Cache",
    tag: "Offline",
    color: "#F59E0B",
    summary: "Fast local storage and offline-first caching paired with SharedPreferences and Flutter Secure Storage.",
    projects: ["Sala Thimar", "Waheed Hassan"],
    customIcon: "hive",
  },
  {
    name: "Google Maps",
    tag: "Maps",
    color: "#34A853",
    summary: "Delivery address picking, live geolocation and map markers for location-aware commerce apps.",
    projects: ["Sala Thimar", "AVON Cosmetics"],
    icon: siGooglemaps,
  },
  {
    name: "Android",
    tag: "Platform",
    color: "#3DDC84",
    summary: "Gradle configuration, permissions, release signing and responsive layouts across Android devices.",
    projects: ["All 5 Flutter Apps"],
    icon: siAndroid,
  },
  {
    name: "iOS",
    tag: "Platform",
    color: "#E2E8F0",
    summary: "Adaptive cross-platform UI and native permission flows tailored for smooth iOS experiences.",
    projects: ["All 5 Flutter Apps"],
    icon: siApple,
  },
  {
    name: "Git",
    tag: "VCS",
    color: "#F05032",
    summary: "Clean feature branching, code reviews and collaborative repository workflows.",
    projects: ["Growfet", "GitHub Portfolio"],
    icon: siGit,
  },
  {
    name: "GitHub Actions",
    tag: "CI / CD",
    color: "#38BDF8",
    summary: "Automated checks, builds and CI/CD pipelines to keep mobile releases fast and dependable.",
    projects: ["CI / CD Pipelines"],
    icon: siGithubactions,
  },
  {
    name: "Postman",
    tag: "API",
    color: "#FF6C37",
    summary: "Inspecting, testing and documenting REST endpoints before wiring them into Dart repositories.",
    projects: ["Sala Thimar", "Euraka LMS", "Waheed Hassan"],
    icon: siPostman,
  },
  {
    name: "Figma",
    tag: "UI / UX",
    color: "#F24E1E",
    summary: "Translating design systems, spacing scales and prototypes faithfully into pixel-accurate Flutter widgets.",
    projects: ["AVON Cosmetics", "Etmaen", "Sala Thimar"],
    icon: siFigma,
  },
  {
    name: "Google Play",
    tag: "Release",
    color: "#34A853",
    summary: "Preparing AAB builds, store listings and production rollouts on Google Play Console.",
    projects: ["Sala Thimar"],
    icon: siGoogleplay,
  },
  {
    name: "Android Studio",
    tag: "IDE",
    color: "#3DDC84",
    summary: "Profiling frames, debugging layouts and running emulators for multi-screen verification.",
    projects: ["All 5 Flutter Apps"],
    icon: siAndroidstudio,
  },
];

export const SKILL_PILLARS: string[] = [
  "SOLID",
  "GetIt DI",
  "GoRouter",
  "Dartz",
  "SharedPreferences",
  "GetStorage",
  "Flutter Secure Storage",
  "Payment Gateways",
  "Push & Local Notifications",
  "Lottie",
  "Skeletonizer",
  "Responsive UI",
];

export const EXPERIENCE = [
  {
    date: "10/2025 – 02/2026",
    org: "Growfet",
    role: "Flutter Developer",
    points: [
      "Developed and maintained cross-platform mobile applications with Flutter.",
      "Separated business logic from UI with Bloc/Cubit for maintainability.",
      "Integrated REST APIs with Dio, structured request handling and error management.",
      "Worked with backend developers, improved performance and followed Clean Architecture.",
    ],
  },
  {
    date: "07/2026 – 08/2026",
    org: "Information Technology Institute (ITI) · Mansoura",
    role: "Flutter Development Trainee",
    points: [
      "Studied Flutter and Dart fundamentals for cross-platform development.",
      "Practiced Bloc/Cubit, reusable widgets and responsive layouts.",
      "Built hands-on experience with REST API integration.",
    ],
  },
  {
    date: "10/2022 – 10/2026",
    org: "Mansoura University",
    role: "B.Sc. Computers & Information · Software Engineering",
    points: ["Faculty of Computers and Information, Mansoura, Egypt."],
  },
];

export type CertificateItem = {
  id: string;
  title: string;
  issuer: string;
  instructor: string;
  date: string;
  hours: string;
  topic: string;
  accent: string;
  verifyUrl?: string;
  pdf?: string;
  image: string;
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "GROWFET-2026-ACHIEVEMENT",
    title: "Growfet Training Program — Certificate of Achievement",
    issuer: "Growfet",
    instructor: "Amr Bakr",
    date: "Feb 2026",
    hours: "Training",
    topic: "Flutter Training",
    accent: "#10b981",
    image: "optimized/cert-growfet.webp",
  },
  {
    id: "UC-1bb8b440-62fc-4210-82ab-516f5dfe3a2e",
    title: "Complete Flutter & Dart Development Course",
    issuer: "Udemy",
    instructor: "Tharwat Samy",
    date: "July 2, 2025",
    hours: "54h",
    topic: "Core Flutter",
    accent: "#47c5fb",
    verifyUrl: "https://ude.my/UC-1bb8b440-62fc-4210-82ab-516f5dfe3a2e",
    pdf: "certificates/UC-1bb8b440-62fc-4210-82ab-516f5dfe3a2e.pdf",
    image: "optimized/cert-flutter-complete.webp",
  },
  {
    id: "UC-dc63d372-7ca4-4739-bc69-fd5d1203ebb1",
    title: "Flutter Advanced Course: Bloc and MVVM Pattern",
    issuer: "Udemy",
    instructor: "Tharwat Samy",
    date: "July 23, 2025",
    hours: "16h",
    topic: "Architecture",
    accent: "#8b5cf6",
    verifyUrl: "https://ude.my/UC-dc63d372-7ca4-4739-bc69-fd5d1203ebb1",
    pdf: "certificates/UC-dc63d372-7ca4-4739-bc69-fd5d1203ebb1.pdf",
    image: "optimized/cert-bloc-mvvm.webp",
  },
  {
    id: "UC-37f23f61-26a6-4c4c-ad0f-4c0e41e64747",
    title: "Mastering Flutter: Responsive & Adaptive UI Design",
    issuer: "Udemy",
    instructor: "Tharwat Samy",
    date: "Oct. 1, 2025",
    hours: "14.5h",
    topic: "Responsive UI",
    accent: "#ec4899",
    verifyUrl: "https://ude.my/UC-37f23f61-26a6-4c4c-ad0f-4c0e41e64747",
    pdf: "certificates/UC-37f23f61-26a6-4c4c-ad0f-4c0e41e64747.pdf",
    image: "optimized/cert-responsive-ui.webp",
  },
  {
    id: "UC-cc3b1997-be5f-4ca5-9b3d-21171d7e1de0",
    title: "Flutter App Creation: Google Maps Integration Guide",
    issuer: "Udemy",
    instructor: "Tharwat Samy",
    date: "March 13, 2026",
    hours: "10h",
    topic: "Google Maps",
    accent: "#22c55e",
    verifyUrl: "https://ude.my/UC-cc3b1997-be5f-4ca5-9b3d-21171d7e1de0",
    pdf: "certificates/UC-cc3b1997-be5f-4ca5-9b3d-21171d7e1de0.pdf",
    image: "optimized/cert-google-maps.webp",
  },
  {
    id: "UC-327b8274-a8be-4f24-8658-1065a5937599",
    title: "Flutter Payment Integration: Stripe, PayPal & More!",
    issuer: "Udemy",
    instructor: "Tharwat Samy",
    date: "Aug. 20, 2026",
    hours: "8h",
    topic: "Payments",
    accent: "#f59e0b",
    verifyUrl: "https://ude.my/UC-327b8274-a8be-4f24-8658-1065a5937599",
    pdf: "certificates/UC-327b8274-a8be-4f24-8658-1065a5937599.pdf",
    image: "optimized/cert-payments.webp",
  },
];
