export const LIVE_ORIGIN = "https://apps.coachingsinsikar.com";

export const SEARCH_POSTS = [
  {
    id: "1",
    title: "How to Compare NEET Coaching Programs Beyond Results: PCP Sikar vs Other Institutes",
    excerpt:
      "How to Compare NEET Coaching Programs Beyond Results: A Detailed Guide for Students in Sikar Choosing a NEET coaching institute is a major d...",
    url_path: "/compare-neet-coaching-programs-beyond-results",
  },
  {
    id: "2",
    title: "How to Choose the Right Batch for Your NEET Preparation at PCP Sikar: A Complete Guide",
    excerpt:
      "Choosing the right NEET preparation batch is an important decision for every medical aspirant. Students often compare batches based only on...",
    url_path: "/how-to-choose-right-neet-batch-pcp-sikar",
  },
  {
    id: "3",
    title: "Prince Olympiad 2026: Talent Discovery & Scholarship Exam for Classes V–XII",
    excerpt:
      "Students from Classes V to XII can take part in the Prince Olympiad 2026, an academic talent discovery and scholarship examination designed...",
    url_path: "/prince-olympiad-2026-talent-discovery-scholarship-exam-for-classes-v-xii",
  },
  {
    id: "4",
    title: "Prince Olympiad 2026: A Gateway to Scholarships, Recognition and Academic Excellence",
    excerpt:
      "For students of Classes V to XII, academic competitions can be more than just examinations—they can provide opportunities to test knowledge,...",
    url_path: "/prince-olympiad-2026-a-gateway-to-scholarships-recognition-and-academic-excellence",
  },
  {
    id: "5",
    title:
      "Prince Olympiad 2026: Think Hard, Win Big with Scholarships, Cash Prizes & Educational Opportunities",
    excerpt:
      "Prince Olympiad 2026 is an opportunity for school students to test their academic abilities, discover their potential and compete for schola...",
    url_path:
      "/prince-olympiad-2026-think-hard-win-big-with-scholarships-cash-prizes-educational-opportunities",
  },
  {
    id: "6",
    title:
      "Why Prince Career Pioneer (PCP) is Among the Best IIT-JEE & NEET Coaching Institutes in Sikar",
    excerpt:
      "Sikar has become one of India's fastest-growing education destinations for IIT-JEE and NEET preparation, attracting thousands of students fr...",
    url_path:
      "/why-prince-career-pioneer-pcp-is-among-the-best-iit-jee-neet-coaching-institutes-in-sikar",
  },
  {
    id: "7",
    title:
      "Best Coaching for IIT-JEE & NEET in Sikar : Facilities, Faculty, Hostel & Success Stories",
    excerpt:
      "Sikar has become one of India's fastest-growing education hubs for IIT-JEE and NEET preparation. Every year, thousands of students from Raja...",
    url_path: "/best-coaching-for-iit-jee-neet-in-sikar-facilities-faculty-hostel-success-stories",
  },
  {
    id: "8",
    title: "Sikar vs Kota for IIT-JEE & NEET Preparation: Why Thousands of Students Choose Sikar",
    excerpt:
      "For decades, Kota has been known as India's coaching capital. However, in recent years, Sikar has emerged as one of the fastest-growing dest...",
    url_path: "/sikar-vs-kota-iit-jee-neet-preparation",
  },
  {
    id: "9",
    title:
      "Best Areas to Stay in Sikar for Education & Coaching (2026): A Complete Student & Parent Guide",
    excerpt:
      "Why Sikar is a Preferred Education Destination How to Choose the Best Area to Stay in Sikar Top Areas for Students in Sika...",
    url_path: "/best-localities-in-sikar-for-education",
  },
  {
    id: "10",
    title: "Best CLAT Coaching in Rajasthan (2026): Complete Guide for Law Aspirants",
    excerpt:
      "The Common Law Admission Test (CLAT) is the gateway to the National Law Universities (NLUs) and several other leading law schools across Ind...",
    url_path: "/best-clat-coaching-in-rajasthan-2026",
  },
];

export const SEARCH_CATEGORIES = [
  { id: "jee-coachings", name: "Jee Coachings", slug: "jee-coachings" },
  { id: "neet-ug", name: "NEET UG", slug: "neet-ug" },
  { id: "cbse-schools", name: "CBSE Schools", slug: "cbse-schools" },
  {
    id: "pre-medical-test-coaching",
    name: "Pre-Medical Test Coaching",
    slug: "pre-medical-test-coaching",
  },
  { id: "defence-coaching", name: "Defence Coaching", slug: "defence-coaching" },
  { id: "colleges", name: "Colleges", slug: "colleges" },
];

export const NAV_DROPDOWNS = [
  {
    id: "courses",
    mobId: "mob-sub-courses",
    label: "Courses",
    href: `${LIVE_ORIGIN}/courses`,
    ariaLabel: "Toggle Courses menu",
    mobAriaLabel: "Toggle Courses submenu",
    hasReportCard: true,
    columns: [
      {
        heading: "Engineering Wing (IIT-JEE)",
        links: [
          {
            label: "Best JEE Coaching in Sikar",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar`,
          },
          {
            label: "IIT-JEE (Main + Advanced)",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar`,
          },
          {
            label: "JEE Dropper / Target Batch",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#courses`,
          },
        ],
      },
      {
        heading: "Medical Division (NEET-UG)",
        links: [
          {
            label: "NEET-UG Medical Division",
            href: `${LIVE_ORIGIN}/courses/neet-ug`,
          },
        ],
      },
      {
        heading: "Foundation & Programs",
        links: [
          { label: "All Coaching Programs", href: `${LIVE_ORIGIN}/courses` },
          {
            label: "Pre-Foundation (7th to 10th)",
            href: `${LIVE_ORIGIN}/courses/pre-foundation`,
          },
          {
            label: "Fee Structure & Scholarships",
            href: `${LIVE_ORIGIN}/fee-structure`,
          },
        ],
      },
    ],
  },
  {
    id: "results",
    mobId: "mob-sub-results",
    label: "Results",
    href: `${LIVE_ORIGIN}/results`,
    ariaLabel: "Toggle Results menu",
    mobAriaLabel: "Toggle Results submenu",
    columns: [
      {
        heading: "IIT-JEE Results",
        links: [
          {
            label: "JEE Advanced Results (AIR 225)",
            href: `${LIVE_ORIGIN}/results/jee-advanced`,
          },
          {
            label: "JEE Main Results (Yearwise)",
            href: `${LIVE_ORIGIN}/results/jee-main`,
          },
          {
            label: "JEE Toppers & Selections Track",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#results-track`,
          },
        ],
      },
      {
        heading: "NEET-UG Results",
        links: [
          { label: "NEET-UG Results (AIR 1)", href: `${LIVE_ORIGIN}/results/neet` },
        ],
      },
      {
        heading: "Hall of Fame & Overview",
        links: [
          { label: "PCP Sikar Results (Overview)", href: `${LIVE_ORIGIN}/results` },
        ],
      },
    ],
  },
  {
    id: "campuses",
    mobId: "mob-sub-campuses",
    label: "Campuses & Life",
    href: null,
    ariaLabel: "Toggle Campuses submenu",
    mobAriaLabel: "Toggle Campuses submenu",
    columns: [
      {
        heading: "Our Campuses",
        links: [
          {
            label: "PCP Sikar (Piprali Road Campus)",
            href: "#campuses",
            isHashClose: true,
          },
          {
            label: "PCP Jaipur Campus (Gopalpura)",
            href: `${LIVE_ORIGIN}/jaipur`,
          },
        ],
      },
      {
        heading: "Academic Infrastructure",
        links: [
          {
            label: "Navigate Life at PCP Sikar",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#campus-life`,
          },
          {
            label: "12-Hour Continuous Doubt Desks",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#infra-spotlight`,
          },
          {
            label: "500+ NTA CBT Simulator Lab",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#campus-life`,
          },
        ],
      },
      {
        heading: "Residential & Life",
        links: [
          {
            label: "Hostel, Dining & Residential Life",
            href: "#facilities",
            isHashClose: true,
          },
        ],
      },
    ],
  },
  {
    id: "about",
    mobId: "mob-sub-about",
    label: "About Us",
    href: `${LIVE_ORIGIN}/about-us`,
    ariaLabel: "Toggle About Us menu",
    mobAriaLabel: "Toggle About Us submenu",
    columns: [
      {
        heading: "PCP Sikar Legacy",
        links: [
          { label: "About PCP Sikar Legacy", href: `${LIVE_ORIGIN}/about-us` },
          {
            label: "Why PCP vs Other Coachings",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#inquiry-form`,
          },
        ],
      },
      {
        heading: "Testimonials & Admissions",
        links: [
          {
            label: "Parents & Toppers Testimonials",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#testimonials`,
          },
          {
            label: "Admissions FAQs",
            href: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar#faqs`,
          },
          {
            label: "Fee Structure & Scholarships",
            href: `${LIVE_ORIGIN}/fee-structure`,
          },
        ],
      },
    ],
  },
];

export const HOME_SLIDES = [
  {
    image: "/images/uploads/pcp/JeeSlide-2026.jpg",
    title: "JEE Main & Advanced 2026",
    link: `${LIVE_ORIGIN}/Best-Coaching-for-JEE-in-Sikar`,
  },
  {
    image: "/images/uploads/pcp/Neet-2026.webp",
    title: "NEET (UG) 2026 Preparation",
    link: `${LIVE_ORIGIN}/courses`,
  },
  {
    image: "/images/uploads/2026/08/prince_olympiad_1780x750.jpg",
    title: "Prince Olympiad 2026: Talent Discovery & Scholarship Exam",
    link: `${LIVE_ORIGIN}/prince-olympiad-2026-talent-discovery-scholarship-exam-for-classes-v-xii`,
  },
  {
    image: "/images/uploads/2026/08/Prince-Olympiad-2026-H.png",
    title: "Your Premier Education & Coaching Guide for Sikar",
    link: `${LIVE_ORIGIN}/how-to-choose-right-neet-batch-pcp-sikar`,
  },
  {
    image: "/images/uploads/2026/08/1780x750.jpg-scaled.jpeg",
    title: "Prince Olympiad 2026: Win Big with ₹108+ Cr Scholarships",
    link: `${LIVE_ORIGIN}/prince-olympiad-2026-think-hard-win-big-with-scholarships-cash-prizes-educational-opportunities`,
  },
];

export const STATS_ITEMS = [
  {
    prefix: "",
    end: 10,
    suffix: "K+",
    title: "Selections in NEET",
    subtitle: "Future Doctors Produced",
  },
  {
    prefix: "",
    end: 5,
    suffix: "K+",
    title: "Selections in JEE",
    subtitle: "IIT & NIT Ranks",
  },
  {
    prefix: "",
    end: 1000,
    suffix: "+",
    title: "MBBS & IIT Annual",
    subtitle: "Selections Every Year",
  },
  {
    prefix: "₹",
    end: 108,
    suffix: "+ Cr",
    title: "P-SAT Scholarships",
    subtitle: "Merit Talent Support",
  },
];

export const COURSES_DATA = [
  {
    id: "neet-ug",
    featured: false,
    avatarType: "image",
    avatarImage: "/images/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
    avatarAlt: "Devesh Joshi (AIR 1 AIIMS)",
    avatarIcon: "stethoscope",
    circlePill: "AIR 1 NEET SYSTEM",
    circlePillClass: "bg-[#280063] text-white",
    stream: "MEDICAL DIVISION",
    streamBadgeColor: "bg-purple-50 text-[#280063] border-purple-200",
    title: "NEET-UG Medical Division",
    subtitle: "Class 11th, 12th & 12th Pass Repeaters",
    idlePillText: "AIR 1 Proven System • 1,000+ MBBS Selections",
    description:
      "Intensive medical entrance classroom coaching designed strictly around NCERT line-by-line depth, continuous AIIMS-level test benchmarking, and 12-hour doctor faculty doubt clearance.",
    stats: [
      { value: "1,000+", label: "MBBS Selections" },
      { value: "720/720", label: "Highest Score" },
      { value: "12 Hrs", label: "Daily Doubts" },
    ],
    highlights: [
      "Permanent senior doctor & expert medical faculty team",
      "Daily Practice Problem (DPP) sheets with micro-analysis",
      "North India’s only 12-hour non-stop faculty doubt counters",
      "Integrated Schooling + Coaching + AC Residential campus",
    ],
    ctaTitle: "Target NEET Batch 2026-27",
    ctaSub: "Fresh Batches Starting Every Monday",
    ctaBtnText: "Explore Syllabus",
    subjects: [
      "Physics (Theory + Numericals)",
      "Chemistry (Physical, Organic, Inorganic)",
      "Biology (NCERT Botany & Zoology)",
    ],
    tests:
      "Bi-weekly Minor Tests, Monthly Grand Revision Mocks, Pan-India P-AITS Test Series",
    hostel:
      "Separate Air-Cooled & AC Hostels for Boys & Girls with Resident Wardens and Nutritious Dining",
    scholarship:
      "Up to 100% Coaching & Hostel Fee Concession via P-SAT National Talent Exam",
  },
  {
    id: "iit-jee",
    featured: true,
    featuredBanner: "Premier Flagship Classroom Wing",
    avatarType: "image",
    avatarImage: "/images/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
    avatarAlt: "Vivek Gupta (AIR 225 IIT-B)",
    avatarIcon: "atom",
    circlePill: "SIKAR COACHING TOPPER",
    circlePillClass: "bg-[#FFCC00] text-slate-950 font-black",
    stream: "ENGINEERING WING",
    streamBadgeColor: "bg-amber-50 text-amber-900 border-amber-300",
    title: "IIT-JEE (Main + Advanced)",
    subtitle: "Class 11th, 12th & Super-50 Dropper Batch",
    idlePillText: "AIR 225 Sikar Topper • 1:4 JEE Adv Ratio",
    description:
      "Premier analytical coaching for IIT aspirants mentored by full-time IITian and NITian faculties. Produced Sikar coaching topper (AIR 225) in JEE Advanced with an unprecedented 1:4 selection ratio.",
    stats: [
      { value: "1 in 4", label: "JEE Adv Ratio" },
      { value: "102+", label: "99+ Percentilers" },
      { value: "AIR 225", label: "Sikar Rank 1" },
    ],
    highlights: [
      "100% permanent IITian & NITian core educators pool",
      "Arjuna Advanced & Drona Main dedicated test schedules",
      "High-tech computer lab for real NTA CBT exam simulations",
      "Special Super-50 Rankers Batch with personal mentor",
    ],
    ctaTitle: "Super-50 Rankers Batch",
    ctaSub: "Entrance Merit & Direct Admission Open",
    ctaBtnText: "Enroll Now",
    subjects: [
      "Physics (Mechanics to Modern Physics)",
      "Chemistry (In-depth Mechanisms)",
      "Mathematics (Advanced Calculus & Algebra)",
    ],
    tests:
      "NTA CBT Simulation Tests, Weekly Topic Quizzes, Full Syllabus All-India Ranker Mocks",
    hostel:
      "Strictly monitored residential facilities with high-speed CBT lab access and library counters",
    scholarship:
      "Direct scholarship based on Class 10th Board % or P-SAT National Scholarship Score",
  },
  {
    id: "pre-foundation",
    featured: false,
    avatarType: "trophy",
    circlePill: "EARLY EDGE 5TH-10TH",
    circlePillClass: "bg-[#280063] text-white",
    stream: "PRE-FOUNDATION & OLYMPIAD",
    streamBadgeColor: "bg-purple-50 text-[#280063] border-purple-200",
    title: "Classes 5th to 10th Division",
    subtitle: "Pre-Foundation, Olympiads & Board Mastery",
    idlePillText: "₹108+ Cr Scholarships • 500+ Medals",
    description:
      "Scientific aptitude grooming that builds conceptual brilliance for competitive exams like IJSO, PRMO, NTSE, and STSE while ensuring 95%+ board performance.",
    stats: [
      { value: "₹108+ Cr", label: "Scholarship Fund" },
      { value: "500+", label: "Olympiad Medals" },
      { value: "CBSE & RBSE", label: "School Sync" },
    ],
    highlights: [
      "Dual synchronization: School Board + Olympiad syllabus",
      "Rigorous mental ability, logic & problem-solving drills",
      "Smart digital concept labs & interactive experiment desks",
      "Holistic growth: Sports, Yoga, personality development",
    ],
    ctaTitle: "Junior Olympiad Batch",
    ctaSub: "Classes 5th to 10th • Day & Boarding",
    ctaBtnText: "Explore Batch",
    subjects: [
      "Science (Physics, Chemistry, Biology)",
      "Mathematics & Advanced Mental Ability",
      "Social Science & English Language",
    ],
    tests:
      "Weekly Stage-1 & Stage-2 Olympiad Mocks, Term-wise School Board Simulations",
    hostel:
      "Special junior residential wings with dedicated wardens, evening supervised study tables and sports",
    scholarship:
      "Prince Olympiad & P-SAT Awards with cash prizes and up to 100% fee waivers",
  },
];

export const THREE_YEAR_RESULTS = [
  {
    id: "neet-2025",
    tabLabel: "NEET 2025",
    stream: "NEET",
    year: "2025",
    themeBorder: "border-purple-200/90",
    badgeBg: "bg-purple-50 text-[#280063] border-purple-200",
    badgeText: "AIR 1 & 700+ Score Club",
    heading: "Historic 720/720 & Top AIIMS Admissions",
    description:
      "PCP Sikar set national benchmarks in NEET-UG with an absolute AIR 1 perfect score and 48+ scorers in the 700+ marks club.",
    tags: [
      "AIR 1 (720/720) Perfect Score",
      "1,150+ Premier MBBS Seats",
      "94.6% Selection Ratio",
    ],
    ctaText: "View NEET Yearwise Results",
    ctaLink: `${LIVE_ORIGIN}/results/neet`,
    slides: [
      {
        image: "/images/uploads/pcp/NEET2024.jpg",
        title: "AIR 1 NEET-UG All-India Topper",
        subtitle: "Devesh Joshi • 720/720 Perfect Score",
      },
      {
        image: "/images/uploads/pcp/Neet-2026.webp",
        title: "RE-NEET 2026 AIR 87 AIIMS Selection",
        subtitle: "Saurabh Agarwal • 1000+ MBBS Selections",
      },
      {
        image: "/images/uploads/pcp/NEETUG.webp",
        title: "NEET-UG Medical Division Classroom",
        subtitle: "Continuous 12-Hour Faculty Doubt Counters",
      },
    ],
  },
  {
    id: "jee-2025",
    tabLabel: "JEE Adv 2025",
    stream: "JEE",
    year: "2025",
    themeBorder: "border-amber-200/90",
    badgeBg: "bg-amber-50 text-amber-900 border-amber-300",
    badgeText: "IIT Bombay & 99.9%ile Club",
    heading: "AIR 225 & 62+ in 99.9+ Percentile Club",
    description:
      "Super-50 classroom batch produced Sikar coaching’s top rank in JEE Advanced, leading admissions into IIT Bombay & IIT Delhi.",
    tags: [
      "AIR 225 (IIT Bombay)",
      "62 in 99.9+ %tile Club",
      "740+ Premier IIT/NIT Seats",
    ],
    ctaText: "Explore JEE Advanced Ranks",
    ctaLink: `${LIVE_ORIGIN}/results/jee-advanced`,
    slides: [
      {
        image: "/images/uploads/pcp/JeeMain2026.webp",
        title: "Sikar Coaching's Topper 99.9768%tile",
        subtitle: "Navdeep Mann • 06/11 Sikar Toppers from PCP",
      },
      {
        image: "/images/uploads/pcp/JeeAdv-2026.webp",
        title: "AIR 225 in JEE Advanced Sikar Topper",
        subtitle: "Vivek Gupta • Super-50 Classroom Batch",
      },
      {
        image: "/images/uploads/pcp/Olympiad.jpg",
        title: "5,669 Olympiad Medals in Rajasthan",
        subtitle: "Highest Competitive Talent Milestone",
      },
    ],
  },
  {
    id: "neet-2024",
    tabLabel: "NEET 2024",
    stream: "NEET",
    year: "2024",
    themeBorder: "border-purple-200/90",
    badgeBg: "bg-purple-50 text-[#280063] border-purple-200",
    badgeText: "980+ Govt MBBS Seats",
    heading: "Dominating All India Top 100 Classroom Ranks",
    description:
      "Continuous 12-hour faculty doubt desks and bio-test series delivered 980+ government medical seats across India in a single year.",
    tags: [
      "AIR 28 & AIR 64 Foundation",
      "37 Scorers in 695+ Club",
      "85%+ First-Attempt Qualified",
    ],
    ctaText: "View NEET Yearwise Archive",
    ctaLink: `${LIVE_ORIGIN}/results/neet`,
    slides: [
      {
        image: "/images/uploads/pcp/NEET2024.jpg",
        title: "NEET 2024 All-India Historic Rank 1",
        subtitle: "Devesh Joshi • 720/720 Perfect Score",
      },
      {
        image: "/images/uploads/pcp/Neet-2026.webp",
        title: "Medical Admissions Across 28 States",
        subtitle: "980+ Selections in Central & State GMCs",
      },
    ],
  },
  {
    id: "jee-2024",
    tabLabel: "JEE Adv 2024",
    stream: "JEE",
    year: "2024",
    themeBorder: "border-amber-200/90",
    badgeBg: "bg-amber-50 text-amber-900 border-amber-300",
    badgeText: "740+ Selections in IIT/NIT",
    heading: "Unrivaled IIT Selection Ratio in Shekhawati",
    description:
      "Rigorous daily practice papers (DPPs) and all-India CBT test series produced top percentiles in Physics, Chemistry & Mathematics.",
    tags: [
      "AIR 469 (IIT Delhi)",
      "380+ Premier NIT Admits",
      "100% Super-50 Batch Qualified",
    ],
    ctaText: "View JEE Yearwise Selections",
    ctaLink: `${LIVE_ORIGIN}/results/jee-main`,
    slides: [
      {
        image: "/images/uploads/pcp/JeeAdv-2026.webp",
        title: "Top IIT Branch Selections from PCP",
        subtitle: "IIT Bombay, IIT Delhi, IIT Kanpur",
      },
      {
        image: "/images/uploads/pcp/JeeMain2026.webp",
        title: "Dominance in JEE Main & Advanced",
        subtitle: "Highest Number of 99+ Percentilers",
      },
    ],
  },
];

export const ORBIT_TOPPERS = [
  {
    id: 1,
    name: "Devesh Joshi",
    exam: "NEET-UG 2024",
    rank: "AIR 1",
    score: "720/720 Perfect Score",
    college: "AIIMS New Delhi Selected",
    badge: "All India Rank 1",
    stream: "neet",
    story:
      "Devesh made history as the first classroom student from Sikar coaching history to deliver All India Rank 1 with an absolute 720/720 score in NEET. His structured daily testing and residential doubt support laid the bedrock for this milestone.",
    image: "/images/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
    batch: "NEET Elite Classroom",
  },
  {
    id: 2,
    name: "Vivek Gupta",
    exam: "JEE Advanced",
    rank: "AIR 225",
    score: "99.9677 %tile Club",
    college: "IIT Bombay Qualified",
    badge: "Sikar Coaching Topper",
    stream: "jee",
    story:
      "Vivek secured AIR 225 in JEE Advanced alongside his 12th board exams, marking the highest rank produced by any coaching institute in Sikar. He is currently pursuing Engineering at IIT Bombay.",
    image: "/images/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
    batch: "Super-50 JEE Batch",
  },
  {
    id: 3,
    name: "Saurabh Agarwal",
    exam: "NEET-UG",
    rank: "AIR 87",
    score: "710/720 Marks",
    college: "AIIMS New Delhi Selected",
    badge: "Top-100 All India",
    stream: "neet",
    story:
      "Saurabh is one of only two students in the entire Sikar district to secure a Top-100 All India Rank in NEET-UG with 710/720 marks, qualifying directly for AIIMS New Delhi through intensive faculty guidance.",
    image: "/images/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg",
    batch: "Target Medical Pioneer",
  },
  {
    id: 4,
    name: "Navdeep Mann",
    exam: "JEE Advanced",
    rank: "AIR 469",
    score: "99.9768 %tile (Sikar #1)",
    college: "IIT Delhi Qualified",
    badge: "Sikar JEE-Main Topper",
    stream: "jee",
    story:
      "Navdeep topped Sikar coaching in JEE Main Session-1 with a remarkable 99.9768 percentile and cracked JEE Advanced in his very first attempt with Class 12th through PCP's integrated academic system.",
    image: "/images/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg",
    batch: "Class 12th Integrated",
  },
  {
    id: 5,
    name: "Nikhil",
    exam: "JEE Main",
    rank: "99.9478 %tile",
    score: "99.9478 %tile Club",
    college: "Top NIT / IIT Selected",
    badge: "With XII • 99.94%tile",
    stream: "jee",
    story:
      "Nikhil achieved 99.9478 percentile in JEE Main with Class 12th board exams. PCP's round-the-clock faculty doubt counters and disciplined hostel schedule ensured his uninterrupted focus.",
    image: "/images/uploads/pcp/theme_toppers/nikhil_jeemain.jpg",
    batch: "PCP Residential Wing",
  },
  {
    id: 6,
    name: "Braj Kishor Meena",
    exam: "JEE Advanced",
    rank: "AIR 677",
    score: "99.9451 %tile Club",
    college: "IIT Roorkee Qualified",
    badge: "First Attempt IITian",
    stream: "jee",
    story:
      "Braj Kishor cracked JEE Advanced alongside 12th standard with a high national rank, transitioning seamlessly from pre-foundation to elite JEE batches at PCP Sikar.",
    image: "/images/uploads/pcp/theme_toppers/braj_kishor_air677.jpg",
    batch: "Board + IIT Pioneer",
  },
  {
    id: 7,
    name: "Aman Nehra",
    exam: "NEET-UG",
    rank: "AIR 240",
    score: "695/720 Marks",
    college: "SMS Medical College, Jaipur",
    badge: "Top State Ranker",
    stream: "neet",
    story:
      "Aman excelled in NEET-UG with an extraordinary 695 marks, securing a top MBBS seat at Rajasthan's premier SMS Medical College through disciplined NCERT revision and daily faculty mentoring.",
    image: "/images/uploads/pcp/theme_toppers/devesh_joshi.jpg",
    batch: "NEET Dropper Pinnacle",
  },
  {
    id: 8,
    name: "Vikas Dhakharwal",
    exam: "JEE Advanced",
    rank: "AIR 779",
    score: "99.9519 %tile Club",
    college: "IIT Kanpur Qualified",
    badge: "Premier Tech College",
    stream: "jee",
    story:
      "Vikas secured top percentile in JEE Main (99.9519) and conquered JEE Advanced in the same year, qualifying for prestigious engineering branches at IIT Kanpur.",
    image: "/images/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg",
    batch: "Target JEE Advanced",
  },
  {
    id: 9,
    name: "Rahul Kumawat",
    exam: "JEE Main",
    rank: "99.9423 %tile",
    score: "99.9423 %tile Marks",
    college: "Premier Tech Institute",
    badge: "Target Batch Star",
    stream: "jee",
    story:
      "Rahul was part of PCP's dedicated Target batch, systematically mastering advanced physics and mathematics through comprehensive test desk series to score 99.9423 percentile.",
    image: "/images/uploads/pcp/theme_toppers/rahul_kumawat_jeemain.jpg",
    batch: "Target Achiever Batch",
  },
  {
    id: 10,
    name: "Priya Sharma",
    exam: "NEET-UG",
    rank: "AIR 312",
    score: "690/720 Marks",
    college: "AIIMS Jodhpur Qualified",
    badge: "AIIMS Medical Star",
    stream: "neet",
    story:
      "Priya converted her medical dream into reality with 690 marks in NEET, achieving a prestigious AIIMS Jodhpur admission powered by PCP's 12-hour continuous doctor faculty doubt desks.",
    image: "/images/uploads/pcp/theme_toppers/saurabh_agarwal.jpg",
    batch: "Target Medical Star",
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    num: "01",
    delay: "0ms",
    badge: "AIR 1 NEET Proven System",
    title: "NEET-UG Medical Classroom Division",
    desc: "Rigorous NCERT-centric medical curriculum, daily practice problem (DPP) sessions, and continuous bi-weekly minor tests crafted by experienced medical coaching faculties with AIIMS benchmarks.",
    href: `${LIVE_ORIGIN}/category/neet-ug`,
  },
  {
    num: "02",
    delay: "60ms",
    badge: "AIR 225 Sikar Topper",
    title: "IIT-JEE Engineering Wing (Main & Advanced)",
    desc: "Deep analytical and problem-solving pedagogy, daily mathematics and physics doubt counters, and national-level Computer-Based Tests (CBT) rivaling Kota & Hyderabad standards.",
    href: `${LIVE_ORIGIN}/category/jee-coachings`,
  },
  {
    num: "03",
    delay: "120ms",
    badge: "Classes 5th - 10th",
    title: "Pre-Foundation & Olympiad Division",
    desc: "Early competitive aptitude grooming, mental ability drills, and science Olympiad mentorship that builds an unbreakable conceptual base before entering Class 11.",
    href: "#psat-test-series",
  },
  {
    num: "04",
    delay: "180ms",
    badge: "8:00 AM - 8:00 PM Daily",
    title: "12-Hour Continuous Faculty Doubt Counters",
    desc: "Dedicated, continuous one-on-one doubt counters operating from 8:00 AM to 8:00 PM daily. Students sit directly with subject HODs to clear every question on the spot.",
    href: `${LIVE_ORIGIN}/about-us`,
  },
  {
    num: "05",
    delay: "240ms",
    badge: "Safe & Disciplined Hostels",
    title: "Disciplined Residential Campus & Separate Hostels",
    desc: "Separate, air-cooled/AC hostels for boys and girls with strict biometric monitoring, nutritious home-style meals, hygienic dining halls, and resident faculty supervision.",
    href: `${LIVE_ORIGIN}/about-us`,
  },
  {
    num: "06",
    delay: "300ms",
    badge: "Up to 100% Scholarships",
    title: "P-SAT National Talent Scholarship Test",
    desc: "Prince Eduhub's signature scholarship test identifying and rewarding young talent across Rajasthan, Haryana, UP, and Bihar with up to 100% coaching & hostel fee concessions.",
    href: "#psat-test-series",
  },
];

export const FACILITIES_DATA = [
  {
    number: "01",
    title: "Smart AC Classrooms",
    badge: "4K Digital Boards",
    image: "/images/uploads/pcp/pcp_classroom_smart_board.png",
    desc: "Acoustically treated lecture theaters with ultra-HD digital smart boards and high-clarity faculty audio systems.",
  },
  {
    number: "02",
    title: "12-Hour Daily Doubt Desks",
    badge: "8 AM - 8 PM Non-Stop",
    image: "/images/uploads/pcp/pcp_doubt_counter_mentoring.png",
    desc: "Dedicated personal faculty counters open throughout the day where teachers personally clear individual doubts without token limits.",
  },
  {
    number: "03",
    title: "Secure AC Hostels",
    badge: "Separate Boys & Girls",
    image: "/images/uploads/pcp/pcp_hostel_study_room.png",
    desc: "Separate high-security residential wings for boys and girls with AC rooms, study desks, attached washrooms, and round-the-clock wardens.",
  },
  {
    number: "04",
    title: "Hygienic Pure-Veg Dining",
    badge: "4 Balanced Meals",
    image: "/images/uploads/2024/07/best-residential-schools-india-guide.webp",
    desc: "Nutritious and delicious meals prepared under strict dietitian supervision: breakfast, energetic lunch, evening tea snacks, and balanced dinner.",
  },
  {
    number: "05",
    title: "Sports & Fitness Arena",
    badge: "Cricket & Yoga Grounds",
    image: "/images/uploads/2024/06/sports-facilities-in-sikar-coaching-institutes.webp",
    desc: "Expansive green grounds for cricket, basketball, volleyball, badminton, and regular morning yoga to keep students refreshed and stress-free.",
  },
  {
    number: "06",
    title: "Advanced CBT Testing Labs",
    badge: "Exact NTA Simulation",
    image: "/images/uploads/2024/09/Best-JEE-Test-Series-2026.webp",
    desc: "Modern computer labs equipped with high-speed testing software simulating the exact NTA JEE Main and Advanced exam interface.",
  },
  {
    number: "07",
    title: "On-Campus Health Infirmary",
    badge: "24/7 Care & Ambulance",
    image: "/images/uploads/2026/07/Best-Hospital-in-Sikar.webp",
    desc: "Dedicated first-aid infirmary, routine wellness checkups, emergency ambulance tie-up, and visiting doctors to ensure student well-being.",
  },
];

export const INFO_HUB_CARDS = [
  {
    id: "neet-medical",
    icon: "microscope",
    iconWrapClass: "bg-purple-50 text-[#280063] border-purple-200",
    division: "Medical",
    divisionClass: "bg-purple-50 text-[#280063] border-purple-200",
    trackBadge: "AIR 1 Track",
    title: "NEET-UG Medical",
    desc: "Targeted MBBS & BDS prep with complete NCERT line-by-line mastery and weekly OMR tests.",
    bullets: ["12-Hr Live Faculty Doubt Desks", "Weekly AIIMS-Pattern OMR Tests"],
    targetText: "Target: Top GMCs / AIIMS",
    btnClass: "bg-[#280063] text-white",
  },
  {
    id: "jee-main",
    icon: "calculator",
    iconWrapClass: "bg-amber-50 text-amber-800 border-amber-200",
    division: "Engineering",
    divisionClass: "bg-amber-50 text-amber-900 border-amber-200",
    trackBadge: "99.9%ile Track",
    title: "JEE Main (NITs)",
    desc: "Comprehensive prep for premier NITs with high-frequency CBT computer lab simulations.",
    bullets: ["NTA-Style CBT Computer Labs", "Daily Practice Problem Sheets"],
    targetText: "Target: Top NITs & IIITs",
    btnClass: "bg-[#FFCC00] text-[#280063]",
  },
  {
    id: "jee-adv",
    icon: "flask",
    iconWrapClass: "bg-purple-50 text-[#280063] border-purple-200",
    division: "Elite IITs",
    divisionClass: "bg-purple-50 text-[#280063] border-purple-200",
    trackBadge: "Super-50 Batch",
    title: "JEE Advanced",
    desc: "Specialized Super-50 batch mentored directly by senior IITian faculty for top 500 ranks.",
    bullets: ["Direct Senior IITian Mentors", "Multi-Concept Problem Sets"],
    targetText: "Target: Top 500 IIT Ranks",
    btnClass: "bg-[#280063] text-white",
  },
  {
    id: "pre-foundation",
    icon: "trophy",
    iconWrapClass: "bg-amber-50 text-amber-800 border-amber-200",
    division: "Foundation",
    divisionClass: "bg-amber-50 text-amber-900 border-amber-200",
    trackBadge: "Classes 5-10",
    title: "Pre-Foundation",
    desc: "Classes 5th to 10th foundation for IJSO, NTSE, PRMO, and early STEM competitive excellence.",
    bullets: ["Olympiad & NTSE Mastery", "Advanced Mental Ability & Math"],
    targetText: "Target: Early STEM Excellence",
    btnClass: "bg-[#FFCC00] text-[#280063]",
  },
];

export const PSAT_STREAM_DETAILS = {
  neet: {
    title: "NEET-UG Medical Division",
    eligibility: "Classes 11th, 12th & 12th Pass (Dropper)",
    scholarship: "Up to 100% Tuition & Hostel Fee Waiver",
  },
  jee: {
    title: "IIT-JEE Engineering Division",
    eligibility: "Classes 11th, 12th & 12th Pass (Dropper)",
    scholarship: "Direct Admission to Super-50 Batch + 100% Concession",
  },
  foundation: {
    title: "Pre-Foundation & Olympiad",
    eligibility: "Classes 5th, 6th, 7th, 8th, 9th & 10th",
    scholarship: "Cash Awards, Gold Medals & School Fee Waivers",
  },
};

export const VIDEO_REVIEWS = [
  {
    id: 1,
    videoSrc: "/images/uploads/pcp/classroom-study.mp4",
    poster: "/images/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
    name: "Devesh Joshi",
    exam: "AIR 1 NEET (720/720)",
    college: "AIIMS, New Delhi",
    quote:
      "Daily 12-hour doubt desks made sure no concept remained unclear before sleeping.",
    tag: "AIR 1 National Ranker",
    tagBg: "bg-amber-400 text-black",
  },
  {
    id: 2,
    videoSrc: "/images/uploads/pcp/classroom-lecture.mp4",
    poster: "/images/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
    name: "Vivek Gupta",
    exam: "AIR 225 JEE Advanced",
    college: "IIT Bombay (CSE)",
    quote:
      "CBT lab tests and experienced Kota-Sikar faculties removed all exam fear.",
    tag: "Sikar Coaching Topper",
    tagBg: "bg-[#FFCC00] text-black",
  },
  {
    id: 3,
    videoSrc: "/images/uploads/pcp/skills-visual.mp4",
    poster: "/images/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg",
    name: "Saurabh Agarwal",
    exam: "AIR 87 AIIMS",
    college: "AIIMS, New Delhi",
    quote:
      "NCERT biology line-by-line revision tests proved to be the winning strategy.",
    tag: "AIIMS Delhi Selected",
    tagBg: "bg-purple-200 text-[#280063]",
  },
  {
    id: 4,
    videoSrc: "/images/uploads/pcp/study-bg-small.mp4",
    poster: "/images/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg",
    name: "Navdeep Mann",
    exam: "AIR 469 IIT Delhi",
    college: "IIT Delhi Qualified",
    quote:
      "Hostel discipline, pure veg food, and 24/7 library kept my focus at 100%.",
    tag: "IIT Delhi Selected",
    tagBg: "bg-purple-200 text-[#280063]",
  },
  {
    id: 5,
    videoSrc: "/images/uploads/pcp/classroom-study.mp4",
    poster: "/images/uploads/pcp/theme_toppers/braj_kishor_air677.jpg",
    name: "Braj Kishor",
    exam: "AIR 677 IIT Roorkee",
    college: "IIT Roorkee Qualified",
    quote:
      "DPP problem sets matched the exact difficulty level of JEE Advanced.",
    tag: "IIT Roorkee Qualified",
    tagBg: "bg-[#FFCC00] text-[#280063]",
  },
  {
    id: 6,
    videoSrc: "/images/uploads/pcp/classroom-lecture.mp4",
    poster: "/images/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg",
    name: "Vikas Dhakharwal",
    exam: "AIR 779 IIT Kanpur",
    college: "IIT Kanpur Qualified",
    quote: "Faculty personal attention at PCP is unmatched across Rajasthan.",
    tag: "IIT Kanpur Selected",
    tagBg: "bg-amber-300 text-slate-950",
  },
];

export const GOOGLE_REVIEWS = [
  {
    reviewerName: "varsha rana",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjVoXkzsQtlsK_vrhrB1GdA8xazjJCs_FFJWF2y7KlRz_KsFkMQ=s120-c-rp-mo-br100",
    starRating: 4,
    comment: "Pcp is very nice and caring institute for students. To live and study",
    timeAgo: "1d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Sweta Singh",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJwJT5kI3VnjIXfaluuhTZ6z4_El2_kliaoUUl0eR5PC1UMSQ=s120-c-rp-mo-br100",
    starRating: 5,
    comment: "My experience is very good and teachers and all the stafe are wery supporting",
    timeAgo: "1d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Abubakar Sadique",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLRrKxF7sBstyM3-3DptbzCVnbIhmiOZg5F_p2BXmvhdEZycA=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "Mera beta neet Target irfan ne achhie test me result achha kr rha h aur pcp ka inviroment bhi achha aur all faculty nice.....\n\n(Translated by Google)\nMy son NEET Target Irfan is getting good results in the test and the environment of PCP is also good and all the faculty are nice.....",
    timeAgo: "3d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Bajranglal Naraniya",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLtCjWQ6ZoCUvgWQnYWLk0kf5ROHKsR1EBevv8dUoUv1sXdkQ=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "From school he was there, My son is passout from prince, and seriously the teaching way is good and fabulous,",
    timeAgo: "3d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Durgesh Mahawar",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocK1cZoi2SUO28DPjMc9_HFtJyqpggOeC_3JmFh_OdOK2k85vw=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "My son is pass out from pcp there are very good facilities for the students, academic and hostel,",
    timeAgo: "3d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Muniraj Meena",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIwpidVXPPG_GXNnayUKUI7SdzpGDALED4GGyQYfSczld-vAw=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "Mera beta neet ki coaching kr rha h pcp prime se, hostel ka environment bahut achcha, sath hi agar me teachers ke bare me batau to teachers very good, best neet coaching in sikar\n\n(Translated by Google)\nMy son is taking NEET coaching from PCP Prime, the hostel environment is very good, also if I tell you about the teachers then they are very good, best NEET coaching in Sikar",
    timeAgo: "3d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Akshat Meena",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJfW6Bd--9qNuBYhiaEFo_Qr6GI5UIhgtYzQoXG72FdnQKJ2XU=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "All the faculty members behaviour are good and they have enough experience the environment of pcp prime is good 👍",
    timeAgo: "3d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Anjali Jorwal",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLj75f6I3cixcsqfWTtWVKwuAQkWltDA6KsJk4IfRq_YzZsbw=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "Hostels are good according to study purpose...... faculties are also very nice here ....you can freely ask them your doubts during your journey..... hostel management is also good........most interesting ting is test series.....you will find best test series here...",
    timeAgo: "3d ago",
    ownerReply: null,
  },
  {
    reviewerName: "sanjay meena",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjXJDL8VxFUOhHPqg5UfmlQtIl-hNXwpX1q5YSRqTkY5fFY6mPE=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "Mera bhai jee ki tayri kr rha h aur yha ka inviroment good mess good faculty nice institute.....\n\n(Translated by Google)\nMy brother is preparing for the exam and the environment here is good, mess is good, faculty is good, institute is nice...",
    timeAgo: "4d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Surendra Kumar",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocK5lQb7sy9c58Bim7FDnFaFxh2TMxtByQt3ryItXSAp30RiOg=s120-c-rp-mo-br100",
    starRating: 5,
    comment: "All teachers are formed good\nHostel is very clean\nWourdns behaviour very good 👍",
    timeAgo: "4d ago",
    ownerReply: null,
  },
  {
    reviewerName: "Ram krishan",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLeczA7BC02S7ssKMvea5gFGixVG9uZKtGvclES4v6vO7zH-A=s120-c-rp-mo-br100",
    starRating: 5,
    comment: "Good environment good faculty good mess good institute",
    timeAgo: "5d ago",
    ownerReply:
      "Thank you Ram krishan! We're delighted by your stellar rating for PCP Sikar (Prime Branch). Your encouraging words motivate us to achieve even higher benchmarks.",
  },
  {
    reviewerName: "Karan Mayal",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjVrmG8X7Dih14qYchWJj6BDPh6V-7_lEwMD4nZIYpvaTyOHI8EP=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "mera bhai dipanshu 12th jee ki tayri kr rha aur padai ka inviroment bahut achha nice insititute aal camps nice\n\n(Translated by Google)\nMy brother Dipanshu is preparing for 12th jee and the study environment is very good, nice institute and camps are nice.",
    timeAgo: "1w ago",
    ownerReply:
      "Dhanyawad Karan Mayal ji! PCP Sikar (Prime Branch) ke prati aapka vishwas aur 5-star support hamare liye anmol hai. Aapka din shubh ho!",
  },
  {
    reviewerName: "Rakesh Yogi",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjUNdxgmOAFm-CbaGkdT3UXLIPq15q7xxG5-ZOmVf9XpTVGuTTEH=s120-c-rp-mo-br100",
    starRating: 5,
    comment: "pcp is good in the education",
    timeAgo: "1w ago",
    ownerReply:
      "Hello Rakesh Yogi, Thank you so much for the 5-star rating! The entire team at PCP Sikar (Prime Branch) is thrilled to have your support and trust.",
  },
  {
    reviewerName: "Sachin Bhardwaj",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjWRU8LR0jp7dI6E02ypQMdifxYk9xT-XwvLBo24MS0NyHRJsVvb=s120-c-rp-mo-br100",
    starRating: 5,
    comment: "It is a great way to reach to your success.\nAllways with PCP Prime.",
    timeAgo: "1w ago",
    ownerReply:
      "Greetings Sachin Bhardwaj! Big thanks for sharing your experience with PCP Sikar (Prime Branch). We are committed to providing the highest standards and look forward to continuing to assist you.",
  },
  {
    reviewerName: "Roshni Devi",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocKf8GCLSTzvl8p81FdW602TpVNAExpRfCnZv0b5ULFVcGO-Hw=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "Pcp is a very good coaching center for jee and neet and aal the facilities and councelor team are so good",
    timeAgo: "1w ago",
    ownerReply:
      "Thank you Roshni Devi! We're delighted by your stellar rating for PCP Sikar (Prime Branch). Your encouraging words motivate us to achieve even higher benchmarks.",
  },
  {
    reviewerName: "devender dhull",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLciZHZU7oBBn3dT606_ApUup-FyJb1BbsIha0TZA7hE3NC2w=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "I myself decided to join pcp and the experience which I had in pcp is totally enjoyable and it's a nice journey which I had",
    timeAgo: "1w ago",
    ownerReply:
      "Thank you Devender Dhull! We're delighted by your stellar rating for PCP Sikar (Prime Branch). Your encouraging words motivate us to achieve even higher benchmarks.",
  },
  {
    reviewerName: "Omprakash Chahar",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJcn1M9hUYc9l_IqdSjHHQQv1bw5CQ4dnTW4PWti5ZRt6bGJg=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "Mera beta 12 th jee ka student h pcp prime padai ka inviroment nice good faculty good daubt counter nice.......",
    timeAgo: "1w ago",
    ownerReply:
      "Namaste Omprakash Chahar ji, humein yeh jaankar behad khushi hui ki aapka beta PCP Prime ke mahaul aur hamari faculty ki mehnat se santusht hai. Aapka bharosa hi hamari sabse badi punji hai, aur hum poori koshish karenge ki aapke bete ke JEE preparation ke safar mein doubt counters aur academic support se use har kadam par behtar suvidhayein milti rahein. Aapka yeh feedback hamari poori team ka utsaah badhane ke liye kaafi hai, bahut-bahut shukriya!",
  },
  {
    reviewerName: "sushma sharma",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocKGY3LJX0hZuCZpPrwFPUoX2jIt8O6r0FPOa9K9nSdTEqpakQ=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "I watch this jee instution from facebook, and I visit this. It is a amazing campus with well maintenance of hostel, and provide a delicious food. I love this campus!!",
    timeAgo: "1w ago",
    ownerReply:
      "Hi Sushma Sharma, it was truly a pleasure having you visit our Prime Branch after seeing us on Facebook! We are delighted to hear that our campus environment and the quality of our hostel facilities resonated with you so positively. Providing nourishing, delicious meals alongside a top-tier learning space is a priority for us, and we are so glad you loved the atmosphere here.",
  },
  {
    reviewerName: "Manu Singh",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIaq-vFPS6dMIyH0EvMxQPfH2_M_mXEEOK5TC_S8KhRwLmLUA=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "Most rated jee institute in rajasthan is pcp. Here hostel facilities are very good . Reason behind succes here is self study and guidance by experience faculty",
    timeAgo: "1w ago",
    ownerReply:
      "Hello Manu Singh! It is truly heartening to see you recognize the synergy between our experienced faculty and the culture of self-study we foster here at PCP Sikar. We take great pride in our hostel facilities, as we believe a comfortable and focused living environment is just as vital to your JEE preparation as the classroom guidance. Your appreciation for our approach to success motivates our entire team to keep pushing the boundaries of excellence for every aspirant.",
  },
  {
    reviewerName: "Raju Tanwar",
    profilePhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocK91ojoxirNMh76hz0mSBWZsuVKdKt51Vfau-mA4xIYkm6g0Q=s120-c-rp-mo-br100",
    starRating: 5,
    comment:
      "My son and my nefew is studying in pcp, hostel management and academic management is very caring and supportive.",
    timeAgo: "1w ago",
    ownerReply:
      "Greetings Raju Tanwar, it is truly heartening to hear that both your son and nephew are having such a positive experience under our guidance. We take great pride in ensuring our hostel atmosphere feels like a second home while our academic team remains fully dedicated to the growth of every student. Thank you for placing your trust in PCP Sikar; we are committed to supporting their journey toward excellence every step of the way.",
  },
];

export const FAQ_ITEMS = [
  {
    category: "academics",
    q: "What makes Sikar Rajasthan's premier coaching and education hub?",
    a: "Sikar has emerged as India's leading alternative to overcrowded coaching cities. It offers a distraction-free environment, disciplined residential campuses, 12-hour continuous faculty doubt resolution desks, and proven top national ranks including All India Rank 1 in NEET-UG and AIR 225 in JEE Advanced directly from classroom batches.",
  },
  {
    category: "admissions",
    q: "How to compare and choose the best coaching institute in Sikar?",
    a: "When comparing coaching institutes in Sikar, look for: 1) Verified classroom results (single-institute selections, not distance learning); 2) Permanent, full-time faculty from IITs/NITs; 3) Daily one-on-one faculty doubt desks; 4) Transparent fee structures with merit scholarships; and 5) Disciplined in-house AC residential hostels with round-the-clock mentorship.",
  },
  {
    category: "admissions",
    q: "Does PCP offer scholarships on coaching fees?",
    a: "Yes! Deserving and meritorious students can secure up to 100% scholarship on tuition fees through the annual Prince Olympiad, the P-SAT (PCP Scholarship cum Admission Test), and high marks in Class 10th or 12th Board exams. Over ₹5+ Crores worth of academic scholarships are distributed every academic session.",
  },
  {
    category: "academics",
    q: "What courses and integrated school programs are offered?",
    a: "PCP offers comprehensive classroom programs for: 1) NEET-UG (Classes 11th, 12th & 12th Pass Droppers); 2) IIT-JEE Main + Advanced (Classes 11th, 12th & Repeaters); 3) Pre-Foundation (Classes 7th to 10th for Olympiads, NTSE & STSE); and 4) School-Integrated Programs combining CBSE/RBSE board education with national competitive coaching under one roof.",
  },
  {
    category: "hostel",
    q: "What are the hostel, boarding, and dining facilities for outside students?",
    a: "PCP features dedicated, state-of-the-art residential hostel wings separately for boys and girls within secured gated campuses. Hostels include air-conditioned rooms, 24/7 CCTV surveillance, resident faculty wardens, supervised night study sessions, and pure vegetarian dining halls serving 4 nutritious meals daily.",
  },
  {
    category: "academics",
    q: "How does the 12-Hour Continuous Faculty Doubt Desk system work?",
    a: "Unlike typical institutes where students struggle to find teachers after lectures, PCP operates dedicated continuous doubt resolution counters from 8:00 AM to 8:00 PM. Experienced Kota and Sikar HODs sit one-on-one with students to clarify conceptual doubts, numerical problem-solving, and test desk analyses.",
  },
  {
    category: "academics",
    q: "What is PCP's selection ratio record compared to Kota coachings?",
    a: "PCP holds the highest selection efficiency ratio in North India: 1 out of every 4 students qualifies for JEE Advanced, and 1 out of every 5 students secures a Government MBBS seat in NEET. Over 1,000+ classroom students achieved government medical college selections in 2024-2026 alone.",
  },
  {
    category: "hostel",
    q: "How can parents monitor their child's academic attendance and test progress?",
    a: "Parents receive automated real-time SMS alerts and mobile app updates following every weekly OMR test desk. Detailed performance analytics cover subject-wise percentile, All India Rank predictions, classroom attendance records, and personal teacher feedback.",
  },
  {
    category: "admissions",
    q: "What is the admission procedure and batch commencement schedule for 2026-27?",
    a: "Admissions for Target (12th Pass), Foundation (11th & 12th), and Pre-Foundation batches commence from January 2026. Direct admission is available through academic merit or P-SAT scholarship percentiles. New batches start weekly in April, May, and June.",
  },
  {
    category: "admissions",
    q: "What is the fee installment policy and scholarship criteria?",
    a: "Fees can be deposited in convenient interest-free installments throughout the academic year. Merit concessions are directly mapped to Class 10/12 board percentages and P-SAT scores, with immediate concession certificates provided at the admission desk.",
  },
  {
    category: "hostel",
    q: "Are there separate residential hostel wings and study halls for girls?",
    a: "Yes. PCP provides 100% independent, gated girls' hostel wings managed exclusively by female wardens and security personnel. It includes in-house study libraries, dedicated medical care rooms, biometric attendance, and strict visitor verification.",
  },
  {
    category: "hostel",
    q: "What medical support and recreational facilities are available on campus?",
    a: "The campus houses a 24/7 medical infirmary with visiting doctors and an on-campus ambulance. To keep students mentally sharp and energized, campuses include green sports grounds for cricket, basketball, badminton, and yoga sessions.",
  },
];

export const FOOTER_COURSES_LINKS = [
  { label: "NEET-UG Target (Pre-Medical)", href: `${LIVE_ORIGIN}/courses/neet-ug` },
  { label: "NEET Droppers & Repeaters Batch", href: `${LIVE_ORIGIN}/courses/neet-ug` },
  { label: "IIT-JEE (Main + Advanced)", href: `${LIVE_ORIGIN}/courses/iit-jee` },
  { label: "JEE Repeater / Drop Batch", href: `${LIVE_ORIGIN}/courses/iit-jee` },
  {
    label: "Pre-Foundation (Class 5th to 10th)",
    href: `${LIVE_ORIGIN}/courses/pre-foundation`,
  },
  {
    label: "Prince Defence Academy (NDA)",
    href: `${LIVE_ORIGIN}/courses/nda-defence`,
  },
  {
    label: "Fee Structure & Scholarships",
    href: `${LIVE_ORIGIN}/fee-structure`,
  },
  {
    label: "Explore All Programs →",
    href: `${LIVE_ORIGIN}/courses`,
    bold: true,
  },
];
