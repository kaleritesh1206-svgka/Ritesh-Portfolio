export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  client: string;
  description: string;
  longDescription: string;
  tags: string[];
  mainImage: string;
  images: string[];
  externalLink?: string;
  
  // Metadata for loook.ai Cases style
  industryTags?: string[];
  productTags?: string[];
  experienceTags?: string[];
  resultText?: string;
  stats?: { label: string; value: string }[];
}

export const projectsData: Project[] = [
  {
    id: "flying-flea",
    title: "Flying Flea",
    category: "Connected Mobility",
    year: "2024",
    role: "Product Designer",
    client: "Royal Enfield",
    description: "A premium connected motorcycle experience app designed for modern riders.",
    longDescription: "Flying Flea is a comprehensive connected riding companion app that seamlessly connects the rider to their motorcycle, featuring smart insights, real-time telemetry, remote controls, and a gorgeous premium design.",
    tags: ["Product Design", "Connected Vehicles", "Automotive Tech"],
    mainImage: "/mockups/hero-bg.jpg",
    images: [
      "/mockups/impact-bg.png",
      "/mockups/mobile.png"
    ],
    industryTags: ["AUTOMOTIVE", "IOT", "PREMIUM"],
    productTags: ["CONNECTED APP"],
    experienceTags: ["RIDER TELEMETRY"],
    resultText: "Redefined rider connectivity and built a highly engaged global rider ecosystem.",
    stats: [
      { label: "ENGAGEMENT", value: "+32%" },
      { label: "COMMUNITY", value: "2.3X" }
    ]
  },
  {
    id: "jupiter-wealth",
    title: "Jupiter Wealth",
    category: "Wealth Management",
    year: "2024",
    role: "UX Designer",
    client: "Jupiter Wealth",
    description: "A premium wealth management platform tailored for modern investors and financial growth.",
    longDescription: "Jupiter Wealth reimagines personal finance and wealth management by offering smart insights, personalized portfolio recommendations, and high-yield asset tracking in a premium, secure environment.",
    tags: ["Wealth Tech", "Fintech", "UX Design"],
    mainImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=2340",
    images: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2340"
    ],
    industryTags: ["FINTECH", "SAAS", "FINANCE"],
    productTags: ["WEALTH APP"],
    experienceTags: ["PORTFOLIO UX"],
    resultText: "Designed a secure and highly intuitive personal investment and asset growth dashboard.",
    stats: [
      { label: "RETENTION", value: "92%" },
      { label: "GROWTH RATE", value: "4.5X" }
    ]
  },
  {
    id: "saleswing",
    title: "Hero Digital Factory",
    category: "Manufacturing Intelligence",
    year: "2024",
    role: "UX Designer",
    client: "Hero Digital",
    description: "Enterprise manufacturing intelligence platform for smart factory operations.",
    longDescription: "Hero Digital Factory is an enterprise manufacturing intelligence platform designed to centralize operational visibility across production, maintenance, quality, and performance management functions.",
    tags: ["Enterprise", "SaaS", "Dashboard"],
    mainImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    images: [
      "/mockups/mobile.png"
    ],
    industryTags: ["MANUFACTURING", "SAAS", "ENTERPRISE"],
    productTags: ["INTELLIGENCE PLATFORM"],
    experienceTags: ["FACTORY OPERATIONS"],
    resultText: "Unified fragmented factory workflows into a centralized digital ecosystem.",
    stats: [
      { label: "EFFICIENCY", value: "+40%" },
      { label: "MANUAL EFFORT", value: "-90%" }
    ]
  },
  {
    id: "smilebites",
    title: "Global Calcium Carbonate",
    category: "Industrial Manufacturing",
    year: "2024",
    role: "UX Strategy",
    client: "GCCI",
    description: "Building industrial excellence through purity, precision, and global scale.",
    longDescription: "Global Calcium Carbonate Industries (GCCI) is one of Jordan's leading manufacturers. The project focused on designing a modern digital experience that communicates GCCI's industrial capabilities, scale, and global reach.",
    tags: ["Manufacturing", "B2B", "Industrial Design"],
    mainImage: "/mockups/gcci-banner.png",
    images: [
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop"
    ],
    industryTags: ["INDUSTRIAL", "MINING", "MANUFACTURING"],
    productTags: ["ENTERPRISE WEB"],
    experienceTags: ["B2B SOURCING"],
    resultText: "Transformed a manufacturing company into a trusted digital-first global industrial brand.",
    stats: [
      { label: "RESERVES", value: "15M+ tons" },
      { label: "INQUIRIES", value: "+38%" }
    ]
  },
  {
    id: "zywa",
    title: "Zywa",
    category: "Finance",
    year: "2023",
    role: "Lead Designer",
    client: "Zywa Fintech",
    description: "Next-gen banking experience tailored for the youth and Gen-Z demographic.",
    longDescription: "Zywa provides a gamified financial experience for teenagers, teaching them financial literacy through real-world transactions. The design is bold, energetic, and departs from traditional banking aesthetics.",
    tags: ["Fintech", "Gen Z", "Mobile App"],
    mainImage: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=2342",
    images: [
      "https://images.unsplash.com/photo-1559526324-593bc853d999?auto=format&fit=crop&q=80&w=2342"
    ],
    industryTags: ["FINTECH", "GEN Z", "BANKING"],
    productTags: ["GAMIFIED APP"],
    experienceTags: ["YOUTH EDUCATION"],
    resultText: "Pioneered a youth-centric financial ecosystem that avoids typical boring banking frameworks.",
    stats: [
      { label: "GEN-Z USERS", value: "150K+" },
      { label: "STORE RATING", value: "4.8★" }
    ]
  },
  {
    id: "phn",
    title: "PHN Techlab",
    category: "E-Learning",
    year: "2023",
    role: "UI Designer",
    client: "Techlab",
    description: "An advanced e-learning platform focusing on technical skills and mentorship.",
    longDescription: "PHN Techlab is designed to facilitate high-impact learning. It features interactive coding environments, live mentorship sessions, and a structured curriculum that helps students transition into tech roles.",
    tags: ["Education", "LMS", "Skill Building"],
    mainImage: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=2400",
    images: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2400"
    ],
    industryTags: ["ED-TECH", "LMS", "ACADEMY"],
    productTags: ["MENTORSHIP PORTAL"],
    experienceTags: ["CURRICULUM FLOW"],
    resultText: "Built interactive coding environments and live technical classrooms for students.",
    stats: [
      { label: "STUDENTS PLACED", value: "1.2K+" },
      { label: "RETAIN RATE", value: "94%" }
    ]
  }
];
