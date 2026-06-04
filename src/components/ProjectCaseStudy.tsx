"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowUpRight, Bike, ShieldCheck, 
  Lightbulb, Search, Activity, Bell, FileText, 
  MapPin, Sliders, Crown, User, Diamond, Pointer,
  ArrowUp, ArrowDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ProjectCaseStudyProps {
  projectId?: string;
}

interface CaseStudyData {
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  tickerBg: string;
  tickerBorder: string;
  tickerColor: string;
  tickerText: string[];
  heroBgImage: string;
  logoName: string;
  categoryName: string;
  heroSubtitle: string;
  heroTitle: React.ReactNode;
  heroDescription: string;
  heroFeatures: { icon: React.ReactNode; label: string }[];
  metadata: { label: string; value: string }[];
  glanceTitle: string;
  glanceColor: string;
  glanceItems: { title: string; desc: string; icon: React.ReactNode }[];
  infoRows: {
    icon: React.ReactNode;
    title: string;
    content: string;
    bullets?: { bold?: string; text: string }[];
  }[];
  revolutionTitle: string;
  revolutionFeatures: { icon: React.ReactNode; title: string; desc: string }[];
  revolutionImage: string;
  revolutionMockup: string;
  isLaptopMockup?: boolean;
  liveUrl?: string;
  craftedTitle: string;
  craftedRows: {
    title: string;
    desc: string;
    img: string;
    align: "left" | "right";
  }[];
  designSubtitle: string;
  designTitle: string;
  designDescription: string;
  designSteps: { step: number; title: string; desc: string }[];
  impactSubtitle: string;
  impactTitle: string;
  impactDescription: string;
  impactBgImage: string;
  impactStats: {
    arrow: "up" | "down";
    value: string;
    title: string;
    desc: string;
  }[];
  otherProjects: { id: string; title: string; desc: string; img: string }[];
}

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05
    }
  }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
  }
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
  }
};

const caseStudies: Record<string, CaseStudyData> = {
  "flying-flea": {
    accentColor: "#F5A623",
    accentBg: "bg-[#F5A623]/5",
    accentBorder: "border-[#F5A623]/30",
    tickerBg: "#180202",
    tickerBorder: "#2c0505",
    tickerColor: "#d63e3e",
    tickerText: ["RIDE CONNECTED", "RIDE ELEVATED", "STAY IN CONTROL"],
    heroBgImage: "/mockups/hero-bg.jpg",
    logoName: "Flying Flea",
    categoryName: "CASE STUDY",
    heroSubtitle: "CONNECTED MOTORCYCLE EXPERIENCE",
    heroTitle: <>Distinctly premium,<br/>deeply connected<br/>app experience.</>,
    heroDescription: "Crafted a digital experience that redefines how riders connect with their machines—seamlessly, intelligently, and with a distinct premium feel.",
    heroFeatures: [
      { icon: <User size={20} className="text-[#F5A623]"/>, label: "Connected\nRiding" },
      { icon: <Activity size={20} className="text-[#F5A623]"/>, label: "Smart\nInsights" },
      { icon: <Crown size={20} className="text-[#F5A623]"/>, label: "Premium\nExperience" },
      { icon: <Sliders size={20} className="text-[#F5A623]"/>, label: "Seamless\nControl" },
    ],
    metadata: [
      { label: "Product", value: "Flying Flea App" },
      { label: "Industry", value: "Automotive" },
      { label: "Type", value: "Mobile Application" },
      { label: "Platform", value: "iOS & Android" },
      { label: "My Role", value: "UI/UX Designer" },
      { label: "Duration", value: "4 Months" },
    ],
    glanceTitle: "At a Glance",
    glanceColor: "#00A859",
    glanceItems: [
      { title: "Connected Experience", desc: "Real-time bike data, health, location tracking and alerts.", icon: <Bike size={24} strokeWidth={1} /> },
      { title: "Premium Lifestyle", desc: "Immersive, aesthetic UI that matches the spirit of modern riders.", icon: <Diamond size={24} strokeWidth={1} /> },
      { title: "Seamless Control", desc: "Everything a rider needs—at their fingertips.", icon: <Pointer size={24} strokeWidth={1} /> },
    ],
    infoRows: [
      {
        icon: <User size={32} strokeWidth={1} className="text-[#F5A623]" />,
        title: "Introduction",
        content: "Flying Flea is a premium motorcycle brand with a vision to build a deeply connected ecosystem for modern riders. The Flying Flea app acts as the digital companion to the motorcycle, offering advanced connectivity, smart insights, and intuitive controls — all in a premium experience.",
        bullets: [
          { text: "This case study highlights the end-to-end design process and impact of the Flying Flea app." }
        ]
      },
      {
        icon: <ShieldCheck size={32} strokeWidth={1} className="text-[#F5A623]" />,
        title: "Client Vision",
        content: "A premium app experience that reflects the brand’s DNA and empowers riders.",
        bullets: [
          { text: "They envisioned an app that is not only functional, but also aspirational — blending cutting-edge technology with a bold, premium aesthetic that grows with the rider." }
        ]
      },
      {
        icon: <Lightbulb size={32} strokeWidth={1} className="text-[#F5A623]" />,
        title: "Innovative Solutions",
        content: "",
        bullets: [
          { text: "Built a clean, premium UI with dark theme and accent lighting to match the brand." },
          { text: "Designed real-time dashboards for ride data, health, location, and performance." },
          { text: "Integrated intuitive controls for bike functions and ride modes." },
          { text: "Created a smooth, immersive experience with micro-interactions and animations." },
          { text: "Focused on clarity, hierarchy, and usability for a distraction-free ride experience." }
        ]
      },
      {
        icon: <Search size={32} strokeWidth={1} className="text-[#F5A623]" />,
        title: "Research",
        content: "To understand rider needs and pain points, we conducted a mix of primary and secondary research. This helped us design an app that is not just feature-rich but also emotionally resonant and reliable.",
        bullets: [
          { bold: "Rider Interviews:", text: "Spoke with 20+ riders to understand daily challenges and expectations." },
          { bold: "User Surveys:", text: "Collected feedback from 150+ riders across different age groups and cities." },
          { bold: "Competitive Analysis:", text: "Analyzed leading motorcycle apps and automotive tech solutions." },
          { bold: "Market Analysis:", text: "Studied trends in connected vehicles and rider behavior." },
          { bold: "Affinity & Journey Mapping:", text: "Identified key moments and opportunity areas." }
        ]
      }
    ],
    revolutionTitle: "Where Flying Flea Meets the Road: A Connected Riding Revolution",
    revolutionFeatures: [
      { icon: <Activity size={18} />, title: "Real-time bike insights", desc: "Track everything that matters." },
      { icon: <Bell size={18} />, title: "Smart alerts & notifications", desc: "Stay informed, stay ahead." },
      { icon: <FileText size={18} />, title: "Ride analytics", desc: "Understand your performance." },
      { icon: <MapPin size={18} />, title: "Location tracking", desc: "Always know where your ride is." },
      { icon: <Sliders size={18} />, title: "Remote controls", desc: "Control your bike with ease." },
      { icon: <Crown size={18} />, title: "Premium experience", desc: "Designed for riders who demand more." },
    ],
    revolutionImage: "https://flyingflea.royalenfield.com/content/dam/flying-flea/c6-product-page/mobile/image/gallery-ff.jpg",
    revolutionMockup: "/mockups/mobile.png",
    liveUrl: "https://flyingflea.royalenfield.com/in/en/product/c6/?utm_source=search&utm_medium=brand&utm_campaign=top-five-cities&utm_content=c6-pdp&gad_source=1&gad_campaignid=23741079572&gbraid=0AAAAADJfrWaeY07N-414gFCbuaS-OdzZR&gclid=Cj0KCQjwof_QBhCgARIsADaMzOfli_gGzUI9dlS40lP392lpPqocAZGVGSipW6yplHH4QE3RCfjL0bkaAkSHEALw_wcB",
    craftedTitle: "The Crafted Experience",
    craftedRows: [
      { title: "Unified Event Hub", desc: "Streamlined access to races, training, and updates—on- and off-season—all in one place.", img: "/mockups/m3.png", align: "left" },
      { title: "Smart Race Calendar & Archive", desc: "Easily track upcoming races and explore past events with intuitive filters and a rich, searchable archive.", img: "/mockups/m2.png", align: "right" },
      { title: "Streamlined Training Hub", desc: "Smooth onboarding and access to world-class instructors make pro-level training easy to begin and elevate.", img: "/mockups/m1.png", align: "left" },
      { title: "Community-Driven Engagement", desc: "Interactive content and expert connections bring fans, riders, and builders closer than ever.", img: "/mockups/emi.png", align: "right" }
    ],
    designSubtitle: "METHODOLOGY",
    designTitle: "Our Design Approach",
    designDescription: "From Discovery to Action — A systematic, rider-centric process followed to build a deeply connected premium ecosystem.",
    designSteps: [
      { step: 1, title: "Discover &\nUnderstand", desc: "Researched riders, analyzed market trends, and defined core user needs." },
      { step: 2, title: "Ideate &\nDefine", desc: "Brainstormed ecosystem solutions and created intuitive user flows & wireframes." },
      { step: 3, title: "Design &\nPrototype", desc: "Crafted high-fidelity UI with a premium aesthetic and smooth interactive prototypes." },
      { step: 4, title: "Test &\nValidate", desc: "Conducted usability testing with actual riders and refined the design based on key feedback." },
      { step: 5, title: "Implement &\nEvolve", desc: "Collaborated closely with development teams and continuously refined based on usage." },
    ],
    impactSubtitle: "BUSINESS & UX IMPACT",
    impactTitle: "Where Tech Meets Passion: Revolutionizing the Connected Ride",
    impactDescription: "Dive into the future where riding isn't just travel, but an adventure.",
    impactBgImage: "/mockups/impact-bg.png",
    impactStats: [
      { arrow: "up", value: "32%", title: "Instant emotional resonance", desc: "Higher activation driven by cinematic entry moments and emotional storytelling." },
      { arrow: "up", value: "27%", title: "Clear premium differentiation", desc: "Contextual design and timely nudges boosted lead conversions." },
      { arrow: "down", value: "40%", title: "Reduced cognitive load", desc: "Faster task completion enabled by intuitive navigation and smart prompts." },
      { arrow: "up", value: "2.3X", title: "Stronger community & loyalty pull", desc: "Repeat engagement driven by clubs, profiles, and personalized journeys." }
    ],
    otherProjects: [
      { id: "jupiter-wealth", title: "Jupiter Wealth Advisors", desc: "Preserving Wealth.\nProtecting Legacy.", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=400&auto=format&fit=crop" },
      { id: "smilebites", title: "SmileBites Platform", desc: "Empowering food NGO\ndistribution", img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400&auto=format&fit=crop" },
      { id: "phn", title: "PHN Techlab Portal", desc: "Smart student technical\nclassrooms", img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  "jupiter-wealth": {
    accentColor: "#D4AF37",
    accentBg: "bg-[#D4AF37]/5",
    accentBorder: "border-[#D4AF37]/30",
    tickerBg: "#0c0802",
    tickerBorder: "#2c1c05",
    tickerColor: "#D4AF37",
    tickerText: ["PRESERVING WEALTH", "PROTECTING LEGACY", "TIMELESS VALUES"],
    heroBgImage: "/mockups/jupiter-banner.jpg",
    logoName: "Jupiter Wealth",
    categoryName: "CASE STUDY",
    heroSubtitle: "PRESERVING WEALTH. PROTECTING LEGACY.",
    heroTitle: <>We Help Create<br/>Generational Wealth.</>,
    heroDescription: "Jupiter Wealth Advisors is a premium wealth advisory firm serving High-Net-Worth Individuals (HNIs), Ultra-HNIs, family offices, and business families.",
    heroFeatures: [
      { icon: <ShieldCheck size={20} className="text-[#D4AF37]"/>, label: "Trust\nDriven" },
      { icon: <User size={20} className="text-[#D4AF37]"/>, label: "Discretion\n& Expertise" },
      { icon: <Crown size={20} className="text-[#D4AF37]"/>, label: "Generational\nLegacy" },
      { icon: <Sliders size={20} className="text-[#D4AF37]"/>, label: "Structured\nPlanning" },
    ],
    metadata: [
      { label: "Product", value: "Jupiter Wealth Portal" },
      { label: "Industry", value: "Fintech / Private Banking" },
      { label: "Type", value: "Premium Client Portal" },
      { label: "Platform", value: "Web, Tablet & Mobile" },
      { label: "My Role", value: "UX Lead Designer" },
      { label: "Duration", value: "4 Months" },
    ],
    glanceTitle: "Philosophy",
    glanceColor: "#D4AF37",
    glanceItems: [
      { title: "Purpose & Legacy", desc: "Structuring asset governance that sustains intergenerational inheritance goals.", icon: <Crown size={24} strokeWidth={1} /> },
      { title: "Human Storytelling", desc: "Using narratives around values and wisdom instead of dry financial charts.", icon: <Diamond size={24} strokeWidth={1} /> },
      { title: "Guided Decision Making", desc: "Structured, calm workflows for navigating wealth succession easily.", icon: <Pointer size={24} strokeWidth={1} /> },
    ],
    infoRows: [
      {
        icon: <User size={32} strokeWidth={1} className="text-[#D4AF37]" />,
        title: "Introduction",
        content: "Jupiter Wealth Advisors is a premium wealth advisory firm serving High-Net-Worth Individuals (HNIs), Ultra-HNIs, family offices, and business families. The challenge was to design a digital experience that moves beyond traditional wealth management and communicates a deeper philosophy — preserving wealth, values, and legacy across generations. The objective was to create a trust-driven experience that transforms complex financial advisory services into a clear, human, and emotionally resonant journey.",
        bullets: []
      },
      {
        icon: <ShieldCheck size={32} strokeWidth={1} className="text-[#D4AF37]" />,
        title: "Client Vision",
        content: "Project Vision: Wealth Is Not Just Built — It's Sustained. Jupiter Wealth believes that wealth is more than financial assets. It represents Purpose, Values, Wisdom, Responsibility, and Family Legacy. The digital experience needed to reflect this philosophy and position Jupiter Wealth as a long-term advisory partner rather than a traditional financial services provider.",
        bullets: []
      },
      {
        icon: <Lightbulb size={32} strokeWidth={1} className="text-[#D4AF37]" />,
        title: "Innovative Solutions",
        content: "To build emotional connection and guide HNIs, we delivered these key experience solutions:",
        bullets: [
          { text: "Presented complex wealth planning and trusts into a clear, intuitive layout." },
          { text: "Used editorial typography and prestige imagery inspired by luxury brands." },
          { text: "Built intuitive workflows for family governance structures." },
          { text: "Designed a secure client portal prioritizing absolute discretion and privacy." },
          { text: "Replaced heavy financial charts with legacy-driven intergenerational narrative sections." }
        ]
      },
      {
        icon: <Search size={32} strokeWidth={1} className="text-[#D4AF37]" />,
        title: "Research",
        content: "To understand the expectations of affluent families and business owners, we conducted extensive market, brand, and audience research. The goal was to uncover how trust, legacy, and wealth transfer influence decision-making among high-net-worth individuals.",
        bullets: [
          { bold: "Understand Wealth Management Behaviors:", text: "Studied how affluent families manage assets, investments, succession planning, and family governance." },
          { bold: "Analyze HNI Expectations:", text: "Identified expectations around discretion, trust, expertise, and personalized advisory relationships." },
          { bold: "Legacy Planning Insights:", text: "Explored how multi-generational families approach wealth transfer, inheritance planning, and family continuity." },
          { bold: "Competitive Benchmarking:", text: "Reviewed leading global wealth management firms, family offices, and private banking institutions." },
          { bold: "Trust Building Factors:", text: "Analyzed key credibility indicators that influence consultation decisions and long-term advisory relationships." },
          { bold: "Content & Messaging Research:", text: "Studied how emotional storytelling can simplify complex financial topics without reducing credibility." },
          { bold: "Service Prioritization & Journey Mapping:", text: "Mapped user priorities and emotional needs across wealth planning, tax structuring, and succession planning." }
        ]
      }
    ],
    revolutionTitle: "Where Wealth Meets Longevity: A Generational Legacy",
    revolutionFeatures: [
      { icon: <Activity size={18} />, title: "Wealth Planning", desc: "Organizing assets and investments." },
      { icon: <Bell size={18} />, title: "Succession Planning", desc: "Ensuring smooth intergenerational transfer." },
      { icon: <FileText size={18} />, title: "Tax & Structuring Advisory", desc: "Optimizing wealth structures efficiently." },
      { icon: <MapPin size={18} />, title: "Trusts & Foundations", desc: "Establishing protective holding systems." },
      { icon: <Sliders size={18} />, title: "Insurance & Contingency", desc: "Building resilience against risks." },
      { icon: <Crown size={18} />, title: "Philanthropy & Giving", desc: "Transforming wealth into social impact." },
    ],
    revolutionImage: "/mockups/jupiter-longevity.jpg",
    revolutionMockup: "/mockups/mobile.png",
    craftedTitle: "The Refined Experience",
    craftedRows: [
      { 
        title: "Clear & Confident Foundations", 
        desc: "Established a calm, premium visual language that signals credibility from the first interaction. Improved hierarchy and spacing make information easier to absorb at a glance.", 
        img: "/mockups/jupiter-exp-1.png", 
        align: "left" 
      },
      { 
        title: "Clarity Through Structure", 
        desc: "Simplified complex information into organised, intuitive layouts. Created a consistent system that supports seamless navigation across devices.", 
        img: "/mockups/jupiter-exp-2.png", 
        align: "right" 
      },
      { 
        title: "Trust Built Through Narrative", 
        desc: "Elevated storytelling to communicate depth, perspective, and long-term thinking. Used visual restraint and editorial rhythm to strengthen confidence and engagement.", 
        img: "/mockups/jupiter-exp-3.png", 
        align: "left" 
      }
    ],
    designSubtitle: "METHODOLOGY",
    designTitle: "Our Design Approach",
    designDescription: "From Discovery to Action — A systematic, trust-driven process followed to build a deeply personal HNI wealth ecosystem.",
    designSteps: [
      { step: 1, title: "Discover &\nUnderstand", desc: "Researched HNI expectations, inheritance values, and family offices." },
      { step: 2, title: "Ideate &\nStructure", desc: "Designed clear information architectures and secure user access pathways." },
      { step: 3, title: "Refined Visuals &\nTypography", desc: "Selected editorial typefaces, beige/gold hues, and prestige imagery." },
      { step: 4, title: "Build &\nSecure", desc: "Prototyped high-fidelity flows emphasizing discretion and data privacy." },
      { step: 5, title: "Launch &\nEvolve", desc: "Iterated with family business leaders to simplify advisory consultation." },
    ],
    impactSubtitle: "BUSINESS & UX IMPACT",
    impactTitle: "Impact by Design: Generational Growth and Emotional Trust",
    impactDescription: "Dive into a digital experience that bridges assets, relationships, and legacy.",
    impactBgImage: "/mockups/jupiter-banner.jpg",
    impactStats: [
      { arrow: "up", value: "35%", title: "Improved consultation inquiries", desc: "Higher request rates driven by emotional trust building and clear credibility signals." },
      { arrow: "up", value: "42%", title: "Increase in service exploration", desc: "Enhanced engagement across wealth structuring, tax planning, and philanthropy." },
      { arrow: "up", value: "30%", title: "Higher user engagement", desc: "Longer sessions reading the intergenerational legacy and governance values." },
      { arrow: "up", value: "2.5X", title: "Growth in qualified leads", desc: "Consultation forms submitted grew by 250% during the post-launch phase." }
    ],
    otherProjects: [
      { id: "flying-flea", title: "Flying Flea", desc: "Connected mobility app\nexperience", img: "/mockups/hero-bg.jpg" },
      { id: "smilebites", title: "SmileBites Platform", desc: "Empowering food NGO\ndistribution", img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=400&auto=format&fit=crop" },
      { id: "phn", title: "PHN Techlab Portal", desc: "Smart student technical\nclassrooms", img: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=400&auto=format&fit=crop" }
    ]
  },
  "saleswing": {
    accentColor: "#007BFF",
    accentBg: "bg-[#007BFF]/5",
    accentBorder: "border-[#007BFF]/30",
    tickerBg: "#010a1f",
    tickerBorder: "#041c4a",
    tickerColor: "#007BFF",
    tickerText: ["INDUSTRIAL INTELLIGENCE", "CONNECTED OPERATIONS", "PREDICTIVE SYSTEMS"],
    heroBgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    logoName: "Hero Digital",
    categoryName: "CASE STUDY",
    heroSubtitle: "REIMAGINING SMART FACTORY OPERATIONS",
    heroTitle: <>One Connected View<br/>Of Factory Operations</>,
    heroDescription: "Hero Digital Factory is an enterprise manufacturing intelligence platform designed to centralize operational visibility across production, maintenance, quality, and performance management functions.",
    heroFeatures: [
      { icon: <Activity size={20} className="text-[#007BFF]"/>, label: "Unified\nVisibility" },
      { icon: <Search size={20} className="text-[#007BFF]"/>, label: "Predictive\nIntelligence" },
      { icon: <User size={20} className="text-[#007BFF]"/>, label: "Role-Centric\nExperiences" },
      { icon: <Lightbulb size={20} className="text-[#007BFF]"/>, label: "Actionable\nInsights" },
    ],
    metadata: [
      { label: "Product", value: "Hero Digital Factory" },
      { label: "Industry", value: "Manufacturing" },
      { label: "Type", value: "Intelligence Platform" },
      { label: "Platform", value: "Enterprise Web" },
      { label: "My Role", value: "UX Designer" },
      { label: "Duration", value: "Ongoing" },
    ],
    glanceTitle: "The Challenge",
    glanceColor: "#007BFF",
    glanceItems: [
      { title: "Complex Navigation", desc: "Users navigated across multiple systems, causing 40% slower issue identification.", icon: <ArrowDown size={24} strokeWidth={1} /> },
      { title: "Scattered Insights", desc: "Production and quality information existed across disconnected tools.", icon: <Search size={24} strokeWidth={1} /> },
      { title: "Delayed Response", desc: "Operational alerts were not proactive, leading to 40% efficiency loss.", icon: <Bell size={24} strokeWidth={1} /> }
    ],
    infoRows: [
      {
        icon: <User size={24} strokeWidth={1.5} />,
        title: "Audience Understanding: Plant Head",
        content: "Responsible for overall factory performance, productivity, quality, and operational efficiency.",
        bullets: [
          { bold: "Needs:", text: "Real-time visibility, centralized KPI tracking, faster decision-making." },
          { bold: "Challenges:", text: "Data scattered across systems, manual reporting dependencies." }
        ]
      },
      {
        icon: <Activity size={24} strokeWidth={1.5} />,
        title: "Audience Understanding: Department Head & Line Incharge",
        content: "Responsible for monitoring performance, targets, and day-to-day operations.",
        bullets: [
          { bold: "Needs:", text: "Department-level analytics, real-time production visibility, quick issue reporting." },
          { bold: "Challenges:", text: "Lack of centralized reporting, delayed communication, manual data collection." }
        ]
      },
      {
        icon: <Search size={24} strokeWidth={1.5} />,
        title: "Research & Key Areas",
        content: "Extensive research was conducted across operational roles, manufacturing processes, and reporting systems.",
        bullets: [
          { bold: "Workflow Analysis:", text: "Studied end-to-end manufacturing processes across production and quality." },
          { bold: "Information Flow:", text: "Analyzed how production data moved and where delays occurred." },
          { bold: "Dashboard Audit:", text: "Reviewed existing monitoring systems to identify visibility gaps." }
        ]
      }
    ],
    revolutionTitle: "From Visibility To Intelligence",
    revolutionFeatures: [
      { icon: <Activity size={18} />, title: "Production Monitoring", desc: "Track performance in real time." },
      { icon: <ShieldCheck size={18} />, title: "Maintenance Intelligence", desc: "Monitor machine health schedules." },
      { icon: <Diamond size={18} />, title: "Quality Management", desc: "Identify deviations and maintain standards." },
      { icon: <MapPin size={18} />, title: "Utilities Monitoring", desc: "Track energy and resource consumption." },
      { icon: <Lightbulb size={18} />, title: "Operational Analytics", desc: "Data-driven dashboards and reporting." },
      { icon: <Crown size={18} />, title: "Executive Visibility", desc: "Strategic performance views for leadership." },
    ],
    revolutionImage: "/mockups/saleswing/factory-worker.jpg",
    revolutionMockup: "",
    craftedTitle: "Solution Framework",
    craftedRows: [
      { title: "Cross-Plant Monitoring Dashboard", desc: "Monitor multiple plants and shop floors from one unified dashboard.", img: "/mockups/saleswing/dashboard-1.png", align: "left" },
      { title: "Production Overview Dashboard", desc: "Analyze production KPIs, targets, and efficiency trends in real time. Enable faster operational decisions through centralized performance visibility.", img: "/mockups/saleswing/dashboard-2.png", align: "right" },
      { title: "Quality Monitoring Dashboard", desc: "Track quality metrics, defect trends, and inspection performance across operations. Improve compliance and reduce production inconsistencies with live monitoring.", img: "/mockups/saleswing/dashboard-3.png", align: "left" }
    ],
    designSubtitle: "UX FRAMEWORK",
    designTitle: "The Digital Factory Journey",
    designDescription: "A seamless journey from identifying issues to continuous improvement.",
    designSteps: [
      { step: 1, title: "Visibility &\nMonitoring", desc: "Providing real-time insights into operations." },
      { step: 2, title: "Alerts &\nInvestigation", desc: "Proactive issue detection and root cause analysis." },
      { step: 3, title: "Action &\nOptimization", desc: "Guided workflows for issue resolution and improvement." },
      { step: 4, title: "Continuous\nImprovement", desc: "Data-driven decisions for long-term efficiency." },
    ],
    impactSubtitle: "IMPACT BY DESIGN",
    impactTitle: "Driving Efficiency and Intelligent Operations",
    impactDescription: "Hero Digital Factory fundamentally shifted how teams monitor and respond to issues.",
    impactBgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2000&auto=format&fit=crop",
    impactStats: [
      { arrow: "up", value: "90%", title: "Reduction in manual efforts", desc: "Significantly decreased time spent on manual monitoring." },
      { arrow: "up", value: "80%", title: "Faster operational response", desc: "Accelerated reaction times to critical factory issues." },
      { arrow: "up", value: "60%", title: "Improved visibility", desc: "Better cross-functional communication and awareness." },
      { arrow: "up", value: "40%", title: "Faster issue identification", desc: "Quicker root cause analysis and resolution." }
    ],
    otherProjects: [
      { id: "flying-flea", title: "Flying Flea", desc: "Connected mobility app\nexperience", img: "/mockups/hero-bg.jpg" },
      { id: "jupiter-wealth", title: "Jupiter Wealth", desc: "Premium wealth advisory\nplatform", img: "/mockups/jupiter-longevity.jpg" }
    ]
  },
  "smilebites": {
    accentColor: "#F58220",
    accentBg: "bg-[#F58220]/5",
    accentBorder: "border-[#F58220]/30",
    tickerBg: "#1a0d01",
    tickerBorder: "#331802",
    tickerColor: "#F58220",
    tickerText: ["INDUSTRIAL EXCELLENCE", "GLOBAL REACH", "PURITY & PRECISION"],
    heroBgImage: "/mockups/gcci-banner.png",
    logoName: "GCCI",
    categoryName: "CASE STUDY",
    heroSubtitle: "BUILDING INDUSTRIAL EXCELLENCE",
    heroTitle: <>From Natural Resource<br/>To Global Solution</>,
    heroDescription: "Global Calcium Carbonate Industries (GCCI) is one of Jordan's leading calcium carbonate manufacturers, serving industries across construction, plastics, paints, coatings, paper, agriculture, and industrial applications.",
    heroFeatures: [
      { icon: <ShieldCheck size={20} className="text-[#F58220]"/>, label: "Unmatched\\nPurity" },
      { icon: <Activity size={20} className="text-[#F58220]"/>, label: "Industrial\\nScale" },
      { icon: <MapPin size={20} className="text-[#F58220]"/>, label: "Global\\nDistribution" },
      { icon: <Diamond size={20} className="text-[#F58220]"/>, label: "Proven\\nReliability" },
    ],
    metadata: [
      { label: "Client", value: "Global Calcium Carbonate Ind." },
      { label: "Industry", value: "Industrial Manufacturing" },
      { label: "Type", value: "Corporate Website" },
      { label: "Market", value: "Global / B2B" },
      { label: "My Role", value: "UX Designer" },
      { label: "Duration", value: "Ongoing" },
    ],
    glanceTitle: "The Challenge",
    glanceColor: "#F58220",
    glanceItems: [
      { title: "Technical Complexity", desc: "Industrial information was difficult for new prospects to understand, causing longer evaluation cycles.", icon: <FileText size={24} strokeWidth={1} /> },
      { title: "Limited Process Visibility", desc: "Buyers lacked visibility into manufacturing processes, reducing trust during supplier evaluation.", icon: <Search size={24} strokeWidth={1} /> },
      { title: "Global Trust Challenges", desc: "International buyers require stronger proof of capability and reliability, creating friction in lead generation.", icon: <Bell size={24} strokeWidth={1} /> }
    ],
    infoRows: [
      {
        icon: <User size={24} strokeWidth={1.5} />,
        title: "Primary Audience: Industrial Manufacturers",
        content: "Organizations sourcing calcium carbonate for production processes.",
        bullets: [
          { bold: "Needs:", text: "Consistent quality, reliable supply chain, technical specifications, and volume availability." }
        ]
      },
      {
        icon: <Pointer size={24} strokeWidth={1.5} />,
        title: "Primary Audience: Procurement Teams & Distributors",
        content: "Responsible for evaluating suppliers, sourcing materials, and regional distribution.",
        bullets: [
          { bold: "Needs:", text: "Product transparency, operational credibility, competitive pricing, and export readiness." }
        ]
      },
      {
        icon: <Search size={24} strokeWidth={1.5} />,
        title: "Key Research Areas",
        content: "Extensive research was conducted across industrial manufacturing websites, mining operations, and B2B platforms.",
        bullets: [
          { bold: "B2B Decision-Making Journey:", text: "Mapped how procurement teams research products, capabilities, and capacity." },
          { bold: "Trust & Credibility Factors:", text: "Identified key indicators such as production capacity, reserves, and certifications." },
          { bold: "Factory Visualization Study:", text: "Explored how manufacturing processes can be represented visually." }
        ]
      }
    ],
    revolutionTitle: "From Resource To Reliability",
    revolutionFeatures: [
      { icon: <MapPin size={18} />, title: "Facility Overview", desc: "Showcase the complete manufacturing journey." },
      { icon: <Diamond size={18} />, title: "Quality Assurance", desc: "Highlight quality standards throughout the process." },
      { icon: <ShieldCheck size={18} />, title: "Supply Chain Strength", desc: "Demonstrate end-to-end operational control." },
      { icon: <Lightbulb size={18} />, title: "Global Distribution", desc: "Communicate international reach and scalability." }
    ],
    revolutionImage: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop",
    revolutionMockup: "/mockups/gcci-laptop-screen.png",
    isLaptopMockup: true,
    liveUrl: "https://gccjo.com/",
    craftedTitle: "Solution Framework",
    craftedRows: [
      { title: "Industrial Excellence", desc: "Present manufacturing operations with clarity and confidence. Highlighting facility overviews, capabilities, and manufacturing technology.", img: "/mockups/gcci-sol-1.jpg", align: "left" },
      { title: "Quality Assurance", desc: "Highlight material purity, testing procedures, quality control systems, and product consistency.", img: "/mockups/gcci-sol-2.jpg", align: "right" },
      { title: "Supply Chain Strength", desc: "Demonstrate end-to-end operational control via quarry ownership, logistics networks, and export readiness.", img: "/mockups/gcci-sol-3.jpg", align: "left" },
      { title: "Global Distribution", desc: "Communicate international reach, regional access, port connectivity, and worldwide supply support.", img: "/mockups/gcci-sol-4.jpg", align: "right" }
    ],
    designSubtitle: "UX FRAMEWORK",
    designTitle: "The Manufacturing Journey",
    designDescription: "A seamless journey from resource extraction to global distribution.",
    designSteps: [
      { step: 1, title: "Quarry\nOperations", desc: "Extraction begins from company-owned reserves in Southern Jordan." },
      { step: 2, title: "Material\nProcessing", desc: "Crushing, sorting, screening, and preparation processes." },
      { step: 3, title: "Advanced\nManufacturing", desc: "Automated production systems process materials." },
      { step: 4, title: "Global\nDistribution", desc: "Products are shipped through regional logistics networks." },
    ],
    impactSubtitle: "IMPACT BY DESIGN",
    impactTitle: "Driving Global Trust & Scale",
    impactDescription: "GCCI transitioned from a traditional manufacturer into a trusted digital-first industrial brand.",
    impactBgImage: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop",
    impactStats: [
      { arrow: "up", value: "45%", title: "Improved product discovery", desc: "Easier access to technical specs and capabilities." },
      { arrow: "up", value: "38%", title: "Increase in inquiry generation", desc: "Higher volume of B2B and distributor leads." },
      { arrow: "up", value: "60%", title: "Better manufacturing transparency", desc: "Clearer communication of processes and scale." },
      { arrow: "up", value: "2.4X", title: "Stronger supplier credibility", desc: "Enhanced global trust perception among buyers." }
    ],
    otherProjects: [
      { id: "saleswing", title: "Hero Digital", desc: "Smart factory operations\nplatform", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400&auto=format&fit=crop" },
      { id: "jupiter-wealth", title: "Jupiter Wealth", desc: "Premium wealth advisory\nplatform", img: "/mockups/jupiter-longevity.jpg" }
    ]
  }
};

export default function ProjectCaseStudy({ projectId = "flying-flea" }: ProjectCaseStudyProps) {
  const currentId = caseStudies[projectId] ? projectId : "flying-flea";
  const data = caseStudies[currentId];

  return (
    <main className="bg-[#050505] text-white min-h-screen selection:bg-[#D4AF37] selection:text-white font-sans overflow-x-hidden">
      
      {/* NAVIGATION */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full p-6 md:px-12 md:py-8 flex justify-between items-center absolute top-0 left-0 z-50 bg-gradient-to-b from-black/85 to-transparent"
      >
        <div className="flex items-center gap-3">
          {/* Logo */}
          <div className="flex gap-1.5 items-center">
             {[1, 2, 3].map(i => (
                <div 
                  key={i} 
                  className="w-1.5 h-6 rounded-full" 
                  style={{ backgroundColor: data.accentColor }} 
                />
             ))}
          </div>
          <span className="font-figtree font-semibold text-xl tracking-tight text-white">{data.logoName}</span>
        </div>
        <Link href="/" className="border border-white/10 hover:border-white/20 bg-[#0a0a0a] px-5 py-2 rounded-full transition-all duration-300 transform active:scale-95 shadow-lg shadow-black/20">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-neutral-400 hover:text-white transition-colors">HOME</span>
        </Link>
      </motion.nav>
 
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[85vh] flex flex-col justify-center pt-20">
        {/* Full Bleed Background Image */}
        <div className="absolute inset-0 z-0">
           <img 
             src={data.heroBgImage} 
             alt={`${data.logoName} Hero`} 
             className="w-full h-full object-cover object-center md:object-[center_35%]"
           />
           {/* Dark Gradient Overlays for optimal text contrast and mood */}
           <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-transparent" />
           <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </div>

        {/* Content overlaid on image */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 px-6 md:px-12 w-full max-w-[1600px] mx-auto flex flex-col"
        >
          <motion.span 
            variants={fadeInUp}
            className="text-[10px] uppercase tracking-widest font-bold mb-6 drop-shadow-md"
            style={{ color: data.accentColor }}
          >
            {data.heroSubtitle}
          </motion.span>
          <motion.h1 
            variants={fadeInUp}
            className="font-figtree font-semibold text-4xl md:text-5xl lg:text-[4rem] leading-[1.1] mb-6 text-white max-w-3xl drop-shadow-2xl"
          >
            {data.heroTitle}
          </motion.h1>
          <motion.p 
            variants={fadeInUp}
            className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl mb-12 drop-shadow-lg font-sans font-medium"
          >
            {data.heroDescription}
          </motion.p>
          
          {/* Hero Feature Icons */}
          <motion.div 
            variants={fadeInUp}
            className="flex flex-wrap gap-4 border border-white/10 bg-black/40 backdrop-blur-md rounded-2xl p-4 md:p-6 w-fit shadow-2xl"
          >
            {data.heroFeatures.map((feat, i) => (
              <div key={i} className="flex items-center gap-3 pr-6 border-r border-white/10 last:border-0 last:pr-0">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-black/50 shadow-inner">
                  {feat.icon}
                </div>
                <span className="text-[10px] text-white font-bold uppercase whitespace-pre-line leading-tight drop-shadow-md">{feat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* TICKER MARQUEE */}
      <div 
        className="w-full border-y py-4 overflow-hidden flex items-center whitespace-nowrap select-none"
        style={{ backgroundColor: data.tickerBg, borderColor: data.tickerBorder }}
      >
         <div 
           className="flex items-center gap-12 animate-marquee text-[11px] tracking-[0.25em] font-bold uppercase"
           style={{ color: data.tickerColor }}
         >
            {[...Array(2)].map((_, loopIdx) => (
              <div key={loopIdx} className="flex items-center gap-12 shrink-0">
                 {[...Array(5)].map((_, i) => (
                   <React.Fragment key={i}>
                      {data.tickerText.map((txt, textIdx) => (
                        <React.Fragment key={textIdx}>
                          <span className="font-syne">{txt}</span>
                          <svg className="w-3.5 h-3.5 shrink-0" style={{ fill: data.tickerColor }} viewBox="0 0 24 24">
                            <path d="M 12 2 L 13.5 11 L 20.7 17 L 12 14 L 3.3 17 L 10.5 11 Z" />
                          </svg>
                        </React.Fragment>
                      ))}
                   </React.Fragment>
                 ))}
              </div>
            ))}
         </div>
      </div>

      {/* METADATA & AT A GLANCE */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-100px" }}
        variants={staggerContainer}
        className="max-w-[1600px] mx-auto px-6 md:px-12 py-24 flex flex-col lg:flex-row gap-16 lg:gap-24"
      >
        {/* Left: Metadata */}
        <motion.div variants={fadeInUp} className="w-full lg:w-[35%] flex flex-col gap-6">
           {data.metadata.map((item, i) => (
             <div key={i} className="flex items-center border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <span className="w-1/2 text-sm text-neutral-400 font-medium">{item.label}</span>
                <span className="w-1/2 text-sm text-white font-bold uppercase">{item.value}</span>
             </div>
           ))}
        </motion.div>

        {/* Right: At a Glance Card */}
        <motion.div 
          variants={fadeInUp} 
          className="w-full lg:w-[65%] bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 md:p-10 flex flex-col gap-8 transition-colors duration-500 shadow-2xl"
          style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}
        >
           <div className="flex items-center gap-3 mb-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.accentColor }} />
              <h3 className="font-figtree font-semibold text-lg text-white tracking-wider">{data.glanceTitle}</h3>
           </div>
           
           <div className="flex flex-col gap-6">
             {data.glanceItems.map((item, idx) => (
               <div key={idx} className="flex items-center justify-between border-b border-white/5 pb-6 last:border-0 last:pb-0">
                  <div className="flex flex-col gap-1.5 pr-6">
                     <h4 className="font-bold text-white text-sm tracking-wide">{item.title}</h4>
                     <p className="text-neutral-400 text-xs leading-relaxed font-medium">{item.desc}</p>
                  </div>
                  <div className="w-24 h-12 border border-white/10 rounded-lg flex items-center justify-center shrink-0 bg-[#111]" style={{ color: data.accentColor }}>
                     {item.icon}
                  </div>
               </div>
             ))}
           </div>
        </motion.div>
      </motion.section>

      {/* INFORMATION ROWS */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 pb-32 flex flex-col gap-4">
         {data.infoRows.map((row, idx) => (
            <motion.div 
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-100px" }}
              variants={fadeInUp}
              className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-8 md:gap-16 items-start hover:border-white/10 transition-all duration-300"
            >
               <div className="w-full md:w-1/3 flex items-center gap-4">
                  <div style={{ color: data.accentColor }}>{row.icon}</div>
                  <h2 className="font-figtree text-2xl font-semibold tracking-tight">{row.title}</h2>
               </div>
               <div className="w-full md:w-2/3 flex flex-col gap-4 text-sm text-neutral-400 leading-relaxed font-medium">
                  {row.content && <p>{row.content}</p>}
                  {row.bullets && (
                     <div className="flex flex-col gap-3">
                        {row.bullets.map((bullet, bIdx) => (
                           <div key={bIdx} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full shrink-0 mt-2" style={{ backgroundColor: data.accentColor }} />
                              <span className="text-neutral-300">
                                 {bullet.bold && <strong className="text-white font-bold">{bullet.bold} </strong>}
                                 {bullet.text}
                              </span>
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            </motion.div>
         ))}
      </section>

      {/* SPLIT SECTION: REVOLUTION */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 pb-32">
        <div className="bg-[#0a0a0a] border border-white/5 rounded-[2rem] overflow-hidden flex flex-col lg:flex-row items-center shadow-2xl">
           
           <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: false, margin: "-100px" }}
             variants={staggerContainer}
             className="w-full lg:w-[45%] p-10 md:p-16 flex flex-col gap-10"
           >
              <motion.h2 variants={fadeInUp} className="font-figtree font-semibold text-3xl md:text-4xl leading-[1.2] text-white tracking-tight">
                 {data.revolutionTitle}
              </motion.h2>
              <motion.div variants={staggerContainer} className="flex flex-col gap-6">
                 {data.revolutionFeatures.map((item, i) => (
                    <motion.div variants={fadeInUp} key={i} className="flex items-start gap-5 group">
                       <div 
                         className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 bg-black/40 shadow-inner group-hover:scale-105 transition-transform duration-300"
                         style={{ borderColor: data.accentBorder, color: data.accentColor }}
                       >
                         {item.icon}
                       </div>
                       <div className="flex flex-col gap-0.5 mt-0.5">
                         <span className="font-bold text-sm text-white tracking-wide">{item.title}</span>
                         <span className="text-xs text-neutral-400 font-medium">{item.desc}</span>
                       </div>
                    </motion.div>
                 ))}
              </motion.div>
           </motion.div>

           <motion.div 
             initial="hidden"
             whileInView="visible"
             viewport={{ once: false }}
             variants={scaleUp}
             className="w-full lg:w-[55%] h-[600px] relative bg-[#050505] overflow-hidden border-l border-white/5"
           >
              {currentId === "jupiter-wealth" || currentId === "saleswing" ? (
                <div className="absolute inset-0 p-6 md:p-8 flex justify-center items-center">
                  <img 
                    src={data.revolutionImage} 
                    alt={data.logoName} 
                    className="w-full h-full object-cover rounded-[1.5rem] shadow-2xl border border-white/10" 
                  />
                </div>
              ) : (
                <>
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity" 
                    style={{ backgroundImage: `url(${data.revolutionImage})` }}
                  />
                  {/* actual mockup */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[580px] w-full z-10 flex flex-col justify-center items-center gap-6 pt-10">
                     {data.revolutionMockup && (
                        data.isLaptopMockup ? (
                          <div className="relative w-[85%] max-w-[550px] aspect-[16/10] bg-black rounded-t-2xl border-[8px] border-[#1a1a1a] shadow-2xl flex flex-col items-center overflow-visible mt-4">
                            <div className="absolute top-1 w-1.5 h-1.5 bg-[#050505] rounded-full z-20" /> 
                            <div className="w-full h-full bg-[#111] overflow-hidden relative z-10">
                              <img src={data.revolutionMockup} alt={`${data.logoName} website`} className="w-full h-auto min-h-full object-cover object-top" />
                            </div>
                            <div className="w-[112%] h-4 bg-gradient-to-b from-[#333] to-[#0a0a0a] rounded-b-[20px] absolute -bottom-4 z-0 shadow-[0_30px_60px_rgba(0,0,0,0.9)] flex justify-center">
                               <div className="w-16 h-1 bg-[#222] rounded-b-md absolute top-0" />
                            </div>
                          </div>
                        ) : (
                          <img src={data.revolutionMockup} alt={`${data.logoName} app`} className="h-[400px] md:h-[450px] object-contain drop-shadow-2xl" />
                        )
                     )}
                     
                     {data.liveUrl && (
                        <a 
                          href={data.liveUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="mt-6 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm md:text-base font-medium flex items-center gap-2 hover:bg-white/20 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:scale-105 group z-20 relative"
                        >
                          Visit Live Website
                          <ArrowUpRight size={18} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                        </a>
                     )}
                  </div>
                </>
              )}
           </motion.div>

        </div>
      </section>

      {/* THE CRAFTED EXPERIENCE (MOCKUPS) */}
      <section className="relative w-full bg-black py-32 overflow-hidden text-white border-y border-white/5 shadow-inner">
        {/* Subtle Checkered Background */}
        <div className="absolute inset-0 z-0 opacity-10" 
             style={{ 
               backgroundImage: 'linear-gradient(45deg, #111 25%, transparent 25%, transparent 75%, #111 75%, #111), linear-gradient(45deg, #111 25%, transparent 25%, transparent 75%, #111 75%, #111)', 
               backgroundSize: '100px 100px',
               backgroundPosition: '0 0, 50px 50px'
             }} 
        />
        
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col gap-32">
           
           <motion.h2 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: false }}
             transition={{ duration: 0.8 }}
             className="font-figtree font-semibold text-4xl md:text-5xl lg:text-[3.2rem] text-white"
           >
             {data.craftedTitle}
           </motion.h2>

           {data.craftedRows.map((row, idx) => {
              const isLeft = row.align === "left";
              return (
                 <div key={idx} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${isLeft ? "" : "lg:flex-row-reverse"}`}>
                    <motion.div 
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, margin: "-100px" }}
                      variants={isLeft ? slideInLeft : slideInRight}
                      className={`w-full lg:w-2/3 flex justify-center ${isLeft ? "lg:justify-end" : "lg:justify-start"}`}
                    >
                       <img src={row.img} alt={row.title} className="w-full max-w-[850px] object-contain drop-shadow-2xl rounded-2xl border border-white/5 shadow-black/80" />
                    </motion.div>
                    <motion.div 
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, margin: "-100px" }}
                      variants={isLeft ? slideInRight : slideInLeft}
                      className="w-full lg:w-1/3 flex flex-col gap-4"
                    >
                       <div className="flex items-center gap-4">
                          {isLeft ? null : <div className="w-12 h-[2.5px]" style={{ backgroundColor: data.accentColor }} />}
                          <h3 className="font-figtree font-semibold text-2xl md:text-3xl text-white">{row.title}</h3>
                          {isLeft ? <div className="w-12 h-[2.5px]" style={{ backgroundColor: data.accentColor }} /> : null}
                       </div>
                       <p className="text-neutral-400 leading-relaxed max-w-sm font-sans font-medium text-sm">
                         {row.desc}
                       </p>
                    </motion.div>
                 </div>
              );
           })}
        </div>
      </section>

      {/* DESIGN APPROACH */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-32">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={staggerContainer}
          className="bg-[#0a0a0a] border border-white/5 rounded-[2rem] p-10 md:p-16 flex flex-col shadow-2xl"
        >
           <motion.span variants={fadeInUp} className="text-[10px] uppercase tracking-widest font-bold mb-3" style={{ color: data.accentColor }}>
             {data.designSubtitle}
           </motion.span>
           <motion.h2 variants={fadeInUp} className="font-figtree font-semibold text-3xl md:text-4xl text-white mb-3">
             {data.designTitle}
           </motion.h2>
           <motion.p variants={fadeInUp} className="text-neutral-400 text-sm md:text-base mb-12 max-w-2xl leading-relaxed font-sans font-medium">
             {data.designDescription}
           </motion.p>
           
           <motion.div 
             variants={staggerContainer}
             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
           >
              {data.designSteps.map((item) => (
                 <motion.div 
                   variants={fadeInUp}
                   whileHover={{ borderColor: data.accentColor }}
                   key={item.step} 
                   className="flex flex-col p-8 rounded-3xl border border-white/5 bg-[#050505] transition-all duration-300 group cursor-default"
                 >
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center text-black font-bold text-xs mb-8 group-hover:scale-110 transition-all duration-300"
                      style={{ backgroundColor: data.accentColor }}
                    >
                      {item.step}
                    </div>
                    <h3 className="font-figtree font-semibold text-white text-base whitespace-pre-line mb-4 leading-tight group-hover:text-white transition-colors duration-300">{item.title}</h3>
                    <p className="text-neutral-400 text-xs leading-relaxed font-medium">{item.desc}</p>
                 </motion.div>
              ))}
           </motion.div>
        </motion.div>
      </section>

      {/* IMPACT BY DESIGN */}
      <section className="relative w-full min-h-[90vh] flex flex-col justify-center py-24 md:py-32 overflow-hidden bg-black border-t border-white/5">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={data.impactBgImage} 
            alt="Impact Background" 
            className="w-full h-full object-cover object-[center_35%] lg:object-[center_30%]"
          />
          {/* Heavy gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 via-black/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Heading and Stats */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-8 flex flex-col justify-center"
          >
            
            {/* Main Header */}
            <div className="mb-16">
              <motion.span variants={fadeInUp} className="text-[10px] uppercase tracking-widest font-bold mb-4 block drop-shadow-md" style={{ color: data.accentColor }}>
                {data.impactSubtitle}
              </motion.span>
              <motion.h2 variants={fadeInUp} className="font-figtree font-semibold text-3xl md:text-[2.5rem] leading-[1.2] text-white mb-4 max-w-2xl drop-shadow-2xl">
                {data.impactTitle}
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl drop-shadow-lg font-sans font-medium">
                {data.impactDescription}
              </motion.p>
            </div>

            {/* 2x2 Stats Grid */}
            <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-12">
               {data.impactStats.map((stat, statIdx) => (
                  <motion.div variants={fadeInUp} key={statIdx} className="flex gap-4 items-start group hover:-translate-y-1 transition-all duration-300">
                     <div style={{ color: data.accentColor }} className="pt-1">
                        {stat.arrow === "up" ? (
                           <ArrowUp size={36} className="shrink-0" strokeWidth={1.5} />
                        ) : (
                           <ArrowDown size={36} className="shrink-0" strokeWidth={1.5} />
                        )}
                     </div>
                     <div className="flex flex-col gap-2">
                        <span className="font-syne font-black text-4xl md:text-5xl text-white tracking-tight">{stat.value}</span>
                        <h4 className="font-bold text-white text-base md:text-lg leading-tight group-hover:text-white transition-colors duration-300 tracking-wide">
                           {stat.title}
                        </h4>
                        <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-sans font-medium">
                           {stat.desc}
                        </p>
                     </div>
                  </motion.div>
               ))}
            </motion.div>

          </motion.div>

          {/* Right Column: Spacing to reveal background perfectly */}
          <div className="hidden lg:block lg:col-span-4 h-full" />

        </div>
      </section>

      {/* FOOTER */}
      <footer className="max-w-[1600px] mx-auto px-6 md:px-12 py-16 border-t border-white/10 flex flex-col lg:flex-row justify-between gap-16">
        
        {/* Left: More from portfolio */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
           <h3 className="font-bold text-lg text-white tracking-wider font-syne">More from our portfolio</h3>
           <p className="text-xs text-neutral-500 uppercase tracking-widest font-mono">Projects</p>
           
           <div className="grid grid-cols-3 gap-4">
              {data.otherProjects.map((proj, i) => (
                 <Link href={`/projects/${proj.id}`} key={i} className="flex flex-col gap-3 group cursor-pointer">
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#111] border border-white/5">
                      <img src={proj.img} alt={proj.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-103 transition-all duration-500" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-white font-bold text-xs group-hover:text-white transition-colors tracking-wide truncate">{proj.title}</span>
                      <span className="text-neutral-500 text-[10px] leading-tight whitespace-pre-line truncate">{proj.desc}</span>
                    </div>
                 </Link>
              ))}
           </div>
        </div>

        {/* Right: Contact Links */}
        <div className="w-full lg:w-1/3 grid grid-cols-2 gap-8 border border-white/5 rounded-3xl p-8 bg-[#0a0a0a] shadow-xl">
           <div className="flex flex-col gap-6">
             {["Portfolio", "Clients", "About Us", "Contact Us"].map((link, i) => (
                <Link key={i} href="#" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider">
                  {link} <ArrowUpRight size={12} />
                </Link>
             ))}
           </div>
           <div className="flex flex-col gap-6 font-mono text-[11px]">
             <div className="flex items-center gap-3 text-neutral-400">
                <span className="w-4 flex justify-center text-white font-black">@</span> hello@yuj.design
             </div>
             <div className="flex items-center gap-3 text-neutral-400">
                <span className="w-4 flex justify-center text-white font-black">W</span> www.yuj.design
             </div>
             <div className="flex items-center gap-3 text-neutral-400">
                <span className="w-4 flex justify-center text-white font-black">P</span> +91 98765 43210
             </div>
             <div className="flex items-center gap-3 text-neutral-400">
                <span className="w-4 flex justify-center text-white font-black">M</span> Pune, India
             </div>
           </div>
        </div>

      </footer>

    </main>
  );
}
