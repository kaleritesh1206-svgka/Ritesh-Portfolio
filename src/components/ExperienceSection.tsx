"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const experience = [
  {
    year: "2024",
    current: true,
    role: "VX Designer",
    company: "Yuj Designs",
    type: "On-Site · Pune",
    period: "2024 — Present",
    duration: "4 months",
    description:
      "Crafting visually rich digital experiences. Responsible for UI design, motion, and pixel-perfect production handoffs across product teams.",
    tags: ["Figma", "Motion Design", "UI Systems", "Prototyping"],
    color: "#00e5ff",
  },
  {
    year: "2024",
    current: false,
    role: "UI UX Consultant",
    company: "Solytics Partners",
    type: "Remote",
    period: "2024 — 2024",
    duration: "4 months",
    description:
      "Consulted on enterprise-level UX challenges for data-heavy dashboards. Delivered user research insights and high-fidelity wireframes for global clients.",
    tags: ["UX Research", "Wireframing", "Data Dashboards", "Figma"],
    color: "#a78bfa",
  },
  {
    year: "2023",
    current: false,
    role: "Jr. Product Designer",
    company: "DriveMo",
    type: "Remote",
    period: "2023 — 2024",
    duration: "8 months",
    description:
      "Designed the full end-to-end product experience for a mobility tech startup. Led user flows, built a design system from scratch, and ran usability testing.",
    tags: ["Product Design", "Design System", "Usability Testing", "Agile"],
    color: "#34d399",
  },
  {
    year: "2023",
    current: false,
    role: "UI UX Design Intern",
    company: "Thinkitive Technologies",
    type: "On-Site",
    period: "2023 — 2023",
    duration: "3 months",
    description:
      "Gained hands-on experience shipping real product features. Contributed to healthcare UI redesigns, accessibility improvements, and component library maintenance.",
    tags: ["Healthcare UX", "Accessibility", "Figma", "Component Library"],
    color: "#fb923c",
  },
];

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Sticky horizontal scroll — 300vh per section feels smooth
  const stickyHeight = `${experience.length * 100 + 100}vh`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Move the track horizontally from 0% to -(n-1) cards width
  // Each card is 80vw wide — so total travel = (count - 1) * 80vw
  const cardWidth  = 80; // vw
  const totalTravel = (experience.length - 1) * cardWidth;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${totalTravel}vw`]
  );

  return (
    <div ref={containerRef} style={{ height: stickyHeight }} className="relative">
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen overflow-hidden bg-black">

        {/* Section label */}
        <div className="absolute top-8 left-4 md:left-12 z-20">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-400">
            // Experience
          </span>
        </div>

        {/* Scroll progress bar at top */}
        <motion.div
          className="absolute top-0 left-0 h-[2px] bg-cyan-400 z-30 origin-left"
          style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
        />

        {/* Horizontal track */}
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="absolute top-0 left-0 flex h-full items-stretch"
        >
          {experience.map((e, i) => (
            <div
              key={i}
              className="relative flex flex-col justify-between h-full shrink-0 px-10 md:px-16 pt-24 pb-12 border-r border-white/10"
              style={{ width: `${cardWidth}vw` }}
            >
              {/* Vertical timeline line */}
              <div className="absolute left-8 md:left-12 top-20 bottom-12 flex flex-col items-center">
                <div
                  className="w-[1px] flex-1 mt-2"
                  style={{ background: `linear-gradient(to bottom, ${e.color}, transparent)` }}
                />
                <div
                  className="w-2 h-2 rounded-full border shrink-0"
                  style={{ borderColor: e.color, background: e.current ? e.color : "transparent" }}
                />
              </div>

              {/* Card content — left section */}
              <div className="pl-8">
                {/* Giant Year */}
                <p
                  className="text-[22vw] md:text-[18vw] font-black uppercase tracking-[-0.05em] leading-none select-none"
                  style={{ color: "transparent", WebkitTextStroke: `1px ${e.color}30` }}
                >
                  {e.year}
                </p>
              </div>

              {/* Bottom: Company + Description + Tags */}
              <div className="pl-8 flex flex-col gap-6 max-w-2xl">
                {/* Meta */}
                <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-neutral-600">
                  <span>{e.period}</span>
                  <span>·</span>
                  <span>{e.type}</span>
                  <span>·</span>
                  <span>{e.duration}</span>
                  {e.current && (
                    <span className="flex items-center gap-1.5 text-cyan-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      Present
                    </span>
                  )}
                </div>

                {/* Role + Company */}
                <div className="flex flex-col gap-1">
                  <h3
                    className="font-syne text-3xl md:text-5xl font-black uppercase tracking-tight leading-none"
                    style={{ color: e.color }}
                  >
                    {e.company}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-400">
                    {e.role}
                  </p>
                </div>

                {/* Description */}
                <p className="font-mono text-[11px] md:text-[12px] leading-[2] uppercase tracking-[0.05em] text-neutral-500 max-w-lg">
                  {e.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {e.tags.map((tag, t) => (
                    <span
                      key={t}
                      className="border px-3 py-1 font-mono text-[9px] uppercase tracking-widest transition-colors"
                      style={{ borderColor: `${e.color}40`, color: `${e.color}90` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Index */}
                <p className="font-mono text-[10px] text-neutral-700">
                  {String(i + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          ))}

          {/* End Card */}
          <div
            className="relative flex flex-col justify-center items-center h-full shrink-0 px-16"
            style={{ width: "50vw" }}
          >
            <p className="font-syne text-5xl md:text-7xl font-black uppercase tracking-tight text-neutral-800 text-center leading-none">
              THAT'S<br />A WRAP.
            </p>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-neutral-600 text-center">
              More in the making ↓
            </p>
          </div>
        </motion.div>

        {/* Scroll hint (visible only at start) */}
        <motion.div
          className="absolute bottom-8 right-8 md:right-12 font-mono text-[9px] uppercase tracking-widest text-neutral-700 flex items-center gap-3 pointer-events-none"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
        >
          scroll to explore
          <span className="animate-pulse">→</span>
        </motion.div>
      </div>
    </div>
  );
}
