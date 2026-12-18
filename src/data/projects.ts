export interface ProjectGalleryItem {
  src?: string;
  caption: string;
  alt?: string;
}

export interface Social {
  label: string;
  href: string;
  handle: string;
  deepLink?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];

  year?: string;
  status?: string;
  tagline?: string;
  overview?: string;
  objectives?: string[];
  features?: { title: string; text: string }[];
  role?: string;
  contributions?: string[];
  implementation?: string[];
  challenges?: { challenge: string; solution: string }[];
  gallery?: ProjectGalleryItem[];
  liveUrl?: string;
  repoUrl?: string;
  accent?: [string, string];
}

export const profile = {
  name: "Mohammad Ehsan Ehsani",
  handle: "Ehsan.Ehsani",
  role: "Full-stack developer",
  age: 15,
  city: "Herat",
  country: "Afghanistan",
  timezone: "AFT",
  utcOffset: "UTC+4:30",
  bio: "A young guy who wants to become a code master.",
  email: "bruh098715@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/satouro0", handle: "/satouro0" },
    { label: "Whatsapp", href: "https://wa.me/780302026", handle: "/wa.me/780302026" },
    { label: "Telegram", href: "https://t.me/sat0ru0_G0j0", handle: "@sat0ru0_G0j0", deepLink: "tg://resolve?domain=sat0ru0_G0j0" },
    { label: "Instagram", href: "https://instagram.com/chill_with_gojo", handle: "/instagram/chill_with_gojo" },
  ] as Social[],
};

export const projects: Project[] = [
  {
    id: "tasallot-training-center",
    title: "Tasallot Training Center",
    category: "Web project",
    accent: ["#FFFFFF", "#D9D9D9"],
    tagline: "One of the biggest English & Computer training center in Jebraeel",
    summary: "Tasallot Training Center: where you can study grow and succeed, with our academic teaching system",
    overview: "In the website, you can see what Tasallot actually is, through current classes, events and graduations",
    objectives: [
      "Exhibiting the Tasallot Training Center in an online webpage",
      "Showing the classes, teachers and our academic environment to the users",
      "helping visitors to understand, explore and experience the best in our webpage",
    ],
    features: [
      { title: "Advanced Design and theme", text: "Giving the user the feeling of comfort and advancement." },
      { title: "Active classes", text: "The user can see the current classes and information of the Center online" },
      { title: "Connected backend", text: "The relationship between the front-end classes with the backend modules with DRF" },
    ],
    stack: ["Frontend", "Backend", "Database"],
    role: "I built the front end of Tasallot, taking it from a blank screen to a site that feels like a real academy, with every pixel placed on purpose.",
    contributions: [
      "Designed the dark, modern theme so the site feels like a place you want to learn in",
      "Built the Home, Classes and About pages with reusable components",
      "Made every page responsive, so it looks good on phones, tablets and desktops",
      "Added smooth animations and hover effects, because details are what people remember",
      "Compressed and resized every photo so pages load fast without losing quality",
    ],
    implementation: [
      "The interface is built from reusable components styled with Tailwind, so every card, button and section looks like it belongs to the same family",
      "Mobile-first layouts with flexbox and grid, so the site adapts to any screen without breaking",
      "The front end fetches classes and center info from the Django REST Framework API, so the page updates with live data instead of hardcoded text",
      "Optimized images (WebP and proper sizing) and lazy loading keep the site quick, even on slow connections",
    ],
    challenges: [
      { challenge: "Hardcore Error", solution: "By using the right function rules through modules and functions" },
      { challenge: "Pictures Compatibility", solution: "Changing all of the picture's size and formats into a clear, size compatible images." },
    ],
    gallery: [
      { src: "/projects/tasallot-training-center/01.webp", caption: "Home page", alt: "Tasallot home page" },
      { src: "/projects/tasallot-training-center/02.webp", caption: "Classes page", alt: "Tasallot classes page" },
      { src: "/projects/tasallot-training-center/03.webp", caption: "About page", alt: "Tasallot about page" },
    ],
    liveUrl: "https://tasallot.vercel.app/",
  },
  {
    id: "hindukush-bridge",
    title: "Hindukush Bridge",
    category: "Web project",
    accent: ["#6B6B6B", "#FFFFFF"],
    tagline: "Hindukush Bridge, among the largest internet providers in AFG.",
    summary: "Hindukush Bridge is a major company offering internet packages for every need: daily, monthly, half-day, nightly, yearly and more.",
    overview: "Browse a wide range of internet packages, pick the one that suits you, and reach support around the clock.",
    objectives: [
      "Modernize the way people across the country get online",
      "Speed up connections with a range of flexible packages",
      "Serve tens of thousands of people every day",
    ],
    features: [
      { title: "Bold design", text: "Built with the best current design ideas, working together" },
      { title: "Plenty of packages", text: "Users pick the package that fits them best" },
      { title: "Round-the-clock support", text: "User questions get answered 24/7" },
    ],
    stack: ["Frontend", "Backend", "Database"],
    role: "I mainly built the UI and the front-end features and look of the site",
    contributions: [
      "A vibrant, colorful interface",
      "A layout that adapts to any device",
      "Reusable card designs and templates",
    ],
    implementation: [
      "Data moves between the front end and the back end through DRF",
      "The project is deployed on Vercel, with its source code on GitHub",
    ],
    challenges: [
      { challenge: "Indexing bugs", solution: "Fixed by going through the functions carefully" },
      { challenge: "TypeScript errors", solution: "Fixed by reviewing the whole codebase." },
    ],
    gallery: [
      { src: "/projects/hindukush-bridge/01.webp", caption: "Home page", alt: "Hindukush Bridge home page" },
      { src: "/projects/hindukush-bridge/02.webp", caption: "Internet management app", alt: "Hindukush Bridge HKB ICT internet management app" },
      { src: "/projects/hindukush-bridge/03.webp", caption: "Internet packages", alt: "Hindukush Bridge internet packages" },
      { src: "/projects/hindukush-bridge/04.webp", caption: "Contact page", alt: "Hindukush Bridge contact page" },
    ],
    liveUrl: "https://final-project-ehsan-o94h.vercel.app",
  },
];

export const skills = [
  { name: "Python", note: "Powering backend systems, scripting automation, and data-driven tools." },
  { name: "Django", note: "Creating robust REST APIs, authentication systems, and database-driven web apps." },
  { name: "Next.js", note: "Building modern full-stack web apps with dynamic routing and seamless UX." },
  { name: "Tailwind", note: "Crafting clean, responsive, and modern user interfaces with utility-first styling." },
  { name: "Full-Stack Web Development", note: "Connecting intuitive frontends with secure, high-performance backend servers." },
  { name: "JavaScript", note: "Bringing web interfaces to life with dynamic interactivity and asynchronous logic." },
];

export const buildNotes = [
  { title: "Typed frontend", text: "Mirroring backend data models in TypeScript for predictable, type-safe React components." },
  { title: "API first", text: "Designing clean REST endpoints and database models in Django before touching the UI." },
];
