import silentTalkImg from "../assets/projects/silent-talk.png";
import bazarDorImg from "../assets/projects/bazar-dor.svg";
import fitlogImg from "../assets/projects/fitlog.svg";
import banglaNews24Img from "../assets/projects/bangla-news-24.png";
import wedplanImg from "../assets/projects/wedplan.png";
import sinoverseImg from "../assets/projects/sinoverse.png";
import pixelmartImg from "../assets/projects/pixelmart.svg";

export const projects = [
  {
    id: 8,
    slug: "pixelmart",
    title: "PixelMart — Digital Product Marketplace",
    subtitle: "Full-Stack Marketplace to Explore, Buy & Sell Digital Products",
    category: "Full-Stack Web Application",
    featured: true,
    image: pixelmartImg,
    live: "https://pixelmartclient.vercel.app/",
    liveVerified: true,
    github: "https://github.com/yousufali01/pixelmart-client",
    githubClient: "https://github.com/yousufali01/pixelmart-client",
    githubServer: "https://github.com/yousufali01/pixelmart-server",
    githubVerified: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "JWT",
      "Stripe"
    ],
    purpose:
      "Gives creators a place to sell digital products and gives buyers a single place to explore and purchase them, with separate buyer, seller, and admin experiences.",
    targetUsers:
      "Buyers looking for digital products, independent sellers and creators, and marketplace administrators.",
    description:
      "A full-stack digital product marketplace where users can explore, purchase, and sell digital products. Features include buyer, seller, and admin roles, authentication, product management, dashboards, reviews, and Stripe payment integration.",
    keyFeatures: [
      "Explore and purchase digital products as a buyer",
      "Sell digital products with seller-side product management",
      "Separate buyer, seller, and admin roles with dedicated dashboards",
      "Authentication with Better Auth and JWT",
      "Product reviews",
      "Stripe payment integration"
    ]
  },
  {
    id: 1,
    slug: "silent-talk",
    title: "Silent Talk — Universal Sign Language",
    subtitle: "Universal Assistive Communication for Deaf, Blind & Non-Disabled People",
    category: "Assistive Tech & Universal Accessibility",
    featured: true,
    award: "UIU Hack Day 2026 Champion & Best Idea Award",
    prize: "BDT 5,000",
    team: "405 Found",
    image: silentTalkImg,
    live: "https://cozy-mousse-23d324.netlify.app/",
    liveVerified: true,
    github: "https://github.com/yousufali01/Silent-talk",
    githubVerified: true,
    technologies: [
      "React.js",
      "JavaScript (ES6+)",
      "Web Speech API (Speech Recognition)",
      "SpeechSynthesis (Text-to-Speech)",
      "Tailwind CSS",
      "Assistive UX Design",
      "Netlify"
    ],
    purpose:
      "Eliminates systemic communication barriers by enabling intuitive, tri-directional conversation between deaf, blind, and non-disabled individuals without requiring prior sign language knowledge.",
    targetUsers:
      "Deaf or hard-of-hearing individuals, visually impaired / blind users, non-disabled family members, healthcare workers, and emergency responders.",
    description:
      "Silent Talk is an award-winning assistive web platform built at UIU Hack Day 2026, winning 1st Place Champion & Best Idea Award with Team 405 Found. The application introduces a unified multimodal communication interface: Deaf users compose visual messages using structured symbol blocks (WHO → WHAT → WHERE/WHEN) with quick emergency phrases and emotion color tags; Blind users interact via voice input and speech synthesis; and non-disabled users can read real-time translations and reply with text or voice.",
    keyFeatures: [
      "Universal Symbol-Based Message Composer (WHO, WHAT, WHERE/WHEN structured blocks for rapid communication)",
      "One-Touch Emergency Quick Phrases ('Need help here', 'Food now', 'Ambulance' with SOS indicators)",
      "Integrated Speech-to-Text Voice Recognition for blind and verbal users ('Start speaking' interface)",
      "Text-to-Speech (TTS) Audio Playback bridging non-verbal symbol sentences to spoken words",
      "Emotion-Color Coding (Red, Orange, Yellow, Blue, Green) to convey urgency, sentiment, and emotional tone",
      "High-Contrast Accessible Dark Theme with secret mode toggle and optimized tap targets",
      "Cloud Deployment on Netlify with verified real-time browser audio APIs"
    ],
    challenges: [
      "Architecting a seamless bidirectional state flow between non-verbal symbol selections and natural-sounding speech synthesis",
      "Managing cross-browser Web Speech API permissions, microphone states, and recognition lifecycles under hackathon time limits",
      "Designing an ultra-accessible cognitive UI layout suitable for emergency situations where users cannot type or hear"
    ],
    future: [
      "Computer-vision sign language gesture detection using webcam and MediaPipe hands",
      "Offline progressive web app (PWA) caching for critical emergency use in network dead-zones",
      "Multi-language and local Bangla sign dialect expansion with localized voice models"
    ]
  },
  {
    id: 5,
    slug: "wedplan",
    title: "WedPlan — Complete Wedding Planning & Vendor Management Platform",
    subtitle: "Full-Stack Wedding Event Planning, Vendor Directory & Service Booking System",
    category: "Full-Stack Web Application (MERN)",
    featured: true,
    image: wedplanImg,
    live: "https://wedplan-client-rho.vercel.app/",
    liveVerified: true,
    github: "https://github.com/yousufali01/WedPlan_Client",
    githubClient: "https://github.com/yousufali01/WedPlan_Client",
    githubServer: "https://github.com/yousufali01/WedPlan_Server",
    githubVerified: true,
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "RESTful API",
      "JWT Authentication",
      "Vercel"
    ],
    purpose:
      "Simplifies wedding event planning and vendor hiring by connecting couples with trusted photographers, venues, caterers, and decor specialists through an end-to-end booking ecosystem.",
    targetUsers:
      "Engaged couples, wedding event coordinators, banquet hall managers, photographers, and independent event service providers.",
    description:
      "WedPlan is a production-ready, full-stack wedding planning and vendor booking platform engineered with a decoupled frontend client and a scalable backend server. The platform empowers couples to explore curated wedding service categories, inspect vendor portfolios, review pricing packages, and initiate bookings. It features a comprehensive administrative control panel allowing event operators to oversee vendor catalogs, manage service categories, and handle customer bookings.",
    keyFeatures: [
      "Comprehensive Wedding Services Directory across Venues, Photography, Catering, Decoration, and Bridal Styling",
      "Full-Stack Decoupled Architecture with dedicated React client on Vercel and Express/MongoDB backend API",
      "Integrated Administrative Dashboard for curating vendor listings, categorizing packages, and managing inquiries",
      "Luxury Aesthetic UI/UX designed with responsive dark emerald styling, smooth interactions, and golden accents",
      "Secure Client-Server Communication with RESTful endpoints and authenticated administration workflows",
      "Curated 'How It Works' & Testimonials pipeline providing social proof and guidance for couples"
    ],
    challenges: [
      "Architecting a clean client-server data flow separating consumer booking interfaces from administrative management operations",
      "Designing a high-conversion luxury visual theme optimized for media-heavy photography portfolios without layout shifts",
      "Structuring modular RESTful API endpoints for flexible category and service filtering"
    ],
    future: [
      "Interactive wedding budget estimator and guest RSVP tracker",
      "Direct vendor messaging and appointment scheduling calendar",
      "Integrated online payment gateway processing (SSLCommerz / Stripe)"
    ]
  },
  {
    id: 6,
    slug: "sinoverse",
    title: "SinoVerse BD — Direct Import Chinese Gadgets & E-Commerce Platform",
    subtitle: "Direct-from-Factory Chinese Problem-Solving Gadgets Marketplace with Admin Dashboard",
    category: "E-Commerce & Digital Commerce",
    featured: true,
    image: sinoverseImg,
    live: "https://statuesque-axolotl-bc3cd5.netlify.app/",
    liveVerified: true,
    github: "https://github.com/yousufali01/SinoVerse-BD",
    githubVerified: true,
    technologies: [
      "React.js",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "Context API",
      "REST API",
      "Responsive Design",
      "Netlify"
    ],
    purpose:
      "Bridges Bangladeshi consumers directly with authentic factory-sourced Chinese problem-solving smart gadgets, eliminating middlemen markup with cash-on-delivery convenience.",
    targetUsers:
      "Bangladeshi consumers, tech enthusiasts, gadget shoppers, and smart lifestyle device adopters seeking affordable problem-solving utilities.",
    description:
      "SinoVerse BD is a modern Bangladeshi digital commerce platform focused on 100% authentic, direct-import Chinese problem-solving gadgets and lifestyle electronics. Tailored for Bangladeshi online buyers, it features native Bangla typography, curated product collections, shopping cart management, nationwide Cash on Delivery assurances, 7-day replacement guarantees, and an administrative view dashboard for catalog monitoring.",
    keyFeatures: [
      "Curated Problem-Solving Gadgets Showcase directly imported from Chinese manufacturing hubs",
      "Integrated Admin View Dashboard for monitoring product collections and catalog status",
      "Localized Bangla E-Commerce Experience with nationwide Cash on Delivery and 24/7 customer support trust badges",
      "Trending Imports Carousel highlighting top running unique gadget utilities",
      "Interactive Shopping Cart with real-time item counter, pricing summation, and direct checkout actions",
      "High-Performance Netlify Cloud Deployment ensuring instant page response times across mobile networks"
    ],
    challenges: [
      "Developing a culturally resonant e-commerce interface with clear Bangla typographic hierarchy and trust indicators",
      "Managing seamless shopping cart states and fast client-side navigation without performance bottlenecks",
      "Ensuring robust mobile-first responsive layouts for dense product catalogs on varying screen sizes"
    ],
    future: [
      "Direct Pathao / Steadfast courier delivery API integration for automated order shipment tracking",
      "bKash & Nagad instant mobile financial service (MFS) payment gateway integration",
      "Automated supplier stock synchronization and inventory shortage alerts"
    ]
  },
  {
    id: 7,
    slug: "booknook",
    title: "BookNook — Online Library Management Platform",
    subtitle: "Full-Stack Library Management Platform for Readers & Book Borrowing",
    category: "Full-Stack Web Application",
    featured: true,
    image: wedplanImg, // Fallback preview
    live: "https://booknook-client-psi.vercel.app/",
    liveVerified: true,
    github: "https://github.com/yousufali01/BookNook-Client",
    githubClient: "https://github.com/yousufali01/BookNook-Client",
    githubServer: "https://github.com/yousufali01/BookNook-Server",
    githubVerified: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Tailwind CSS",
      "Vercel"
    ],
    purpose:
      "A full-stack library platform that helps readers explore books, view book information, and manage personal borrowing records.",
    targetUsers:
      "Book readers, students, educators, and library administrators seeking a structured digital book catalog and borrowing system.",
    description:
      "BookNook is a full-stack online library management web application designed to help readers explore books, browse categorized literary works, and manage borrowing records seamlessly. Built with Next.js, TypeScript, Express.js, and MongoDB, it features user authentication, borrowing activity tracking, and complete CRUD management for cataloged books.",
    keyFeatures: [
      "Browse the book collection and view individual book details",
      "Register and sign in to access authenticated features and personal borrowing logs",
      "Borrow books and review personal borrowing records",
      "Manage book records through create, update and delete operations"
    ],
    challenges: [
      "Implementing role-based authentication and secure session tokens with Better Auth and JWT",
      "Ensuring atomic updates to book inventory counts when books are borrowed or returned",
      "Designing an intuitive responsive catalog interface with fast client-side filtering"
    ],
    future: [
      "Automated email notifications for upcoming book return due dates",
      "Community reader reviews and five-star rating systems",
      "Barcode / ISBN scanner integration for rapid book cataloging"
    ]
  },
  {
    id: 2,
    slug: "bazar-dor",
    title: "Bazar-Dor",
    subtitle: "Bangla Daily Grocery Market Price Tracker",
    category: "Full-Stack Web Application",
    featured: true,
    image: bazarDorImg,
    live: "https://bazar-dor-three-xi.vercel.app",
    liveVerified: true,
    github: "https://github.com/yousufali01/Bazar-Dor",
    githubVerified: true,
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "daisyUI",
      "JavaScript (ES6+)",
      "Vercel"
    ],
    purpose:
      "Provides transparent daily market rates for essential household commodities across Bangladesh, mitigating price uncertainty for everyday grocery shoppers.",
    targetUsers:
      "Bangladeshi consumers, household grocery planners, and market researchers looking for reliable, categorized daily prices.",
    description:
      "A modern, high-performance web application tailored for Bangladeshi consumers to browse, track, and monitor daily fluctuating market prices of essential groceries including rice, lentils, edible oils, seasonal vegetables, fresh fish, and meat.",
    keyFeatures: [
      "Dynamic Daily Price Ticker with percentage increases (▲) and decreases (▼)",
      "Categorized Browsing across 8+ essential commodity sections (চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম-দুধ, মসলা)",
      "Instant Market Search & Filter for rapid product and commodity lookup",
      "Clean UI featuring localized Bangla typography and daisyUI component elements",
      "Vercel cloud deployment with optimized server-side rendering and asset delivery"
    ],
    challenges: [
      "Rendering crisp Bangla typography with proper font fallbacks across diverse browser engines",
      "Creating an infinitely scrolling horizontal live price ticker without stutter or high CPU usage",
      "Ensuring fluid mobile responsiveness for dense price and category tables on budget smartphones"
    ],
    future: [
      "Historical price analytics charts to observe seasonal inflation trends over 30 and 90 days",
      "User SMS or Web-push price alerts when targeted commodities drop below specified thresholds",
      "Crowdsourced consumer price feedback and community market verification"
    ]
  },
  {
    id: 3,
    slug: "fitlog",
    title: "FitLog",
    subtitle: "Workout Library & Routine Planning Companion",
    category: "Fitness & Health Web Application",
    featured: true,
    image: fitlogImg,
    live: "https://assignment-6-yousuf19.vercel.app",
    liveVerified: true,
    github: "https://github.com/yousufali01/FitLog",
    githubVerified: false, // Configurable candidate repository
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Lucide Icons",
      "Context API",
      "Vercel"
    ],
    purpose:
      "Empowers gym-goers and fitness enthusiasts to plan, structure, and track their workout regimens with a distraction-free, high-contrast dark fitness companion.",
    targetUsers:
      "Strength athletes, fitness enthusiasts, and gym beginners looking for structured workout directories, instructions, and session planning.",
    description:
      "FitLog is a dark-themed, no-nonsense gym companion that offers a library of 12+ fundamental compound and isolation lifts covering every major muscle group (Chest, Back, Legs, Shoulders, Arms, Core) with calorie estimations, difficulty badges, and custom day-to-day plan creation.",
    keyFeatures: [
      "Curated 12-Lift Exercise Library covering Chest, Back, Legs, Shoulders, Arms, and Core",
      "Interactive Multi-criteria Sorting by Duration, Estimated Calories, and Community Rating",
      "Custom 'My Plan' builder with real-time saved workout state counter in the navigation bar",
      "Detailed step-by-step lift instructions, equipment requirements, and rep/set recommendations",
      "High-contrast dark aesthetic (#0A0A0A) with electric lime accents (#CCFF00) optimized for gym floor use"
    ],
    challenges: [
      "Managing persistent state between the global workout library and user's 'My Plan' session with Context API",
      "Designing responsive high-contrast cards that remain clearly readable under harsh gym lighting",
      "Structuring multi-attribute sorting (duration, calories, rating) without client-side UI lag"
    ],
    future: [
      "Rest timer integration with audio cues between active exercise sets",
      "Interactive video demonstrations for complex compound lift mechanics",
      "Exportable routine summary and weekly progressive overload analytics"
    ]
  },
  {
    id: 4,
    slug: "bangla-news-24",
    title: "Bangla News 24",
    subtitle: "Bangla Digital News Portal & Breaking News Ticker",
    category: "Media & News Web Application",
    featured: true,
    image: banglaNews24Img,
    live: "https://news-the-time.vercel.app",
    liveVerified: false, // Candidate URL / Editable placeholder
    github: "https://github.com/yousufali01/Bangla-News-24",
    githubVerified: false, // Candidate URL / Editable placeholder
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "REST API",
      "JavaScript (ES6+)",
      "Vercel"
    ],
    purpose:
      "Delivers timely, categorized Bangla news updates and breaking bulletins with an intuitive, distraction-free digital newspaper reading experience.",
    targetUsers:
      "Bengali-speaking readers interested in instant national, international, politics, economy, health, sports, and technology news coverage.",
    description:
      "Bangla News 24 is a modern Bangla digital news portal designed to deliver rapid journalistic updates, categorized news sections (হোম, রাজনীতি, বিশ্ব, অর্থনীতি, স্বাস্থ্য, খেলা, প্রযুক্তি), top-read trending rankings, and real-time breaking news tickers in a clean, high-readability newspaper layout.",
    keyFeatures: [
      "Real-time Breaking News Ticker (সর্বশেষ সংবাদ) showcasing live bulletin headlines",
      "Categorized News Exploration across Politics (রাজনীতি), World (বিশ্ব), Economy (অর্থনীতি), Health & Tech",
      "Lead Story Feature with high-resolution journalism imagery, reporter attribution, and timestamps",
      "Top 10 Most-Read Articles ranking sidebar (সর্বাধিক পঠিত) with instant story navigation",
      "Curated Editor's Choice Grid (নির্বাচিত খবর) with accessible Bangla typography"
    ],
    challenges: [
      "Optimizing editorial image loading performance and layout shifts (CLS) on mobile connections",
      "Implementing an accessible, non-intrusive animated breaking news ticker bar",
      "Structuring modular article components for rapid CMS or REST API pluggability"
    ],
    future: [
      "Headless CMS integration (e.g. Sanity or Strapi) for real-time editorial publishing",
      "Text-to-speech Bangla audio news reader for hands-free listening",
      "Dark mode reader toggle with adjustable font scaling"
    ]
  }
];

// Display order: featured projects first, remaining projects keep their existing order.
const displayOrder = ["pixelmart", "wedplan", "booknook", "bazar-dor", "silent-talk"];
const rank = (p) => {
  const i = displayOrder.indexOf(p.slug);
  return i === -1 ? displayOrder.length : i;
};
projects.sort((a, b) => rank(a) - rank(b)); // Array.sort is stable

export default projects;
