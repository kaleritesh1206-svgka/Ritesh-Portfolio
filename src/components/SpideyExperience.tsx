"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, useSpring, useMotionValueEvent, motion, useMotionValue, MotionValue } from "framer-motion";

const frameCount = 280;
const frames = Array.from({ length: frameCount }, (_, i) => 
  `/sequence2/frame_${String(i).padStart(3, '0')}_delay-0.05s.gif`
);

const experienceData = [
  {
    company: "THINKITIVE",
    role: "UI UX INTERN",
    period: "2023 — 2023",
    location: "PUNE, INDIA",
    jobType: "PART TIME",
    desc: "GAINED HANDS-ON EXPERIENCE SHIPPING REAL PRODUCT FEATURES IN HEALTHCARE UI REDESIGNS.",
    range: [0.12, 0.25], 
    label: "PHASE: 01"
  },
  {
    company: "DRIVEMO",
    role: "JR. PRODUCT DESIGNER",
    period: "2023 — 2024",
    location: "REMOTE, IN",
    jobType: "FULL TIME",
    desc: "DESIGNED END-TO-END PRODUCT EXPERIENCES AND BUILT DESIGN SYSTEMS FOR MOBILITY TECH.",
    range: [0.35, 0.48],
    label: "PHASE: 02"
  },
  {
    company: "SOLYTICS PARTNERS",
    role: "UI UX CONSULTANT",
    period: "2024 — 2024",
    location: "PUNE, INDIA",
    jobType: "FULL TIME",
    desc: "CONSULTING ON ENTERPRISE-LEVEL UX CHALLENGES FOR DATA-HEAVY GLOBAL DASHBOARDS.",
    range: [0.58, 0.71],
    label: "PHASE: 03"
  },
  {
    company: "YUJ DESIGNS",
    role: "VX DESIGNER",
    period: "2024 — PRESENT",
    location: "PUNE, INDIA",
    jobType: "FULL TIME",
    desc: "CRAFTING VISUALLY RICH DIGITAL EXPERIENCES WITH HIGH-END MOTION AND PIXEL-PERFECT DESIGN.",
    range: [0.80, 0.93], 
    label: "CURRENT"
  }
];

export default function SpideyExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    frames.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setIsLoaded(true);
        }
      };
      imgArray[index] = img;
    });

    setImages(imgArray);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;
    drawFrame(0);
    const handleResize = () => drawFrame(Math.round(frameIndex.get()));
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isLoaded, images]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!isLoaded) return;
    requestAnimationFrame(() => {
      drawFrame(Math.round(latest));
    });
  });

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context || !images[index]) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    }

    const img = images[index];
    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Determine the active phase index for the global shell
  const [activeIndex, setActiveIndex] = useState(-1);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = experienceData.findIndex(exp => latest >= exp.range[0] && latest <= exp.range[1]);
    setActiveIndex(index);
  });

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      {/* Spider-Verse Global Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" 
             style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '4px 4px' }} />
        <div className="absolute inset-0 opacity-[0.15] mix-blend-soft-light"
             style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-red-500/10 via-transparent to-blue-500/10 mix-blend-screen" />
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />

        {/* Global Progress Bar */}
        <motion.div 
            className="absolute top-0 left-0 h-1 bg-[#e23636] z-[70] origin-left shadow-[0_0_15px_rgba(226,54,54,0.8)]"
            style={{ scaleX: scrollYProgress }}
        />

        {/* --- GLOBAL UI SHELL --- */}
        <div className="absolute inset-0 z-50 p-6 md:p-20 pb-12 pointer-events-none flex flex-col justify-between">
            {/* TOP LEFT: Technical Phase Tabs */}
            <div className="flex gap-6 items-center">
                {experienceData.map((e, i) => (
                    <div key={i} className="flex flex-col gap-1">
                        <div className="flex items-baseline gap-2">
                            <span className={`font-mono text-[9px] tracking-widest transition-colors duration-300 ${i === activeIndex ? "text-white" : "text-white/20"}`}>
                                0{i + 1}
                            </span>
                            <span className={`font-mono text-[7px] uppercase tracking-[0.2em] transition-all duration-500 ${i === activeIndex ? "opacity-100 text-[#e23636]" : "opacity-0"}`}>
                                {e.company}
                            </span>
                        </div>
                        <div className={`h-0.5 w-12 md:w-16 transition-all duration-500 ${i === activeIndex ? "bg-white w-20 md:w-24" : "bg-white/10"}`} />
                    </div>
                ))}
            </div>
        </div>

        {/* --- DYNAMIC EXPERIENCE CONTENT --- */}
        <div className="absolute inset-0 pointer-events-none z-50">
            {experienceData.map((exp, i) => (
                <ExpCard key={i} exp={exp} scrollYProgress={scrollYProgress} index={i} />
            ))}
        </div>
      </div>
    </div>
  );
}

function ExpCard({ exp, scrollYProgress, index }: { exp: any, scrollYProgress: MotionValue<number>, index: number }) {
    // Quick, high-performance spring physics
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 200, // Faster tracking
        damping: 45,    
        restDelta: 0.001
    });

    // Tighten the show/hide padding for quicker transitions
    const showStart = Math.max(0, exp.range[0] - 0.05);
    const showEnd = Math.min(1, exp.range[1] + 0.05);

    const opacity = useTransform(smoothProgress, 
        [showStart, exp.range[0], exp.range[1], showEnd], 
        [0, 1, 1, 0]
    );

    const y = useTransform(smoothProgress,
        [showStart, exp.range[0], exp.range[1], showEnd],
        [15, 0, 0, -15]
    );

    // Sync horizontal motion perfectly with scroll
    const xOffset = useTransform(smoothProgress,
        [showStart, exp.range[0], exp.range[1], showEnd],
        [-20, 0, 0, -20]
    );

    return (
        <motion.div
            style={{ opacity, y }}
            className="absolute inset-0 z-50 flex flex-col justify-end p-6 md:p-20 pb-12 pointer-events-none"
        >
            <div className="flex flex-col gap-8 max-w-5xl">
                {/* Hero Content Content */}
                <div className="flex flex-col gap-1 pt-10">
                    <motion.div style={{ x: xOffset }} className="flex items-center gap-4">
                        <div className="w-5 h-px bg-[#e23636]" />
                        <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-[#e23636] font-bold">
                            {exp.company} // PERSONNEL RECORD
                        </span>
                    </motion.div>
                    
                    <h2 className="font-mono font-bold text-lg md:text-xl leading-none uppercase tracking-[0.2em] text-white">
                        {exp.role}
                    </h2>

                    <p className="font-mono text-[10px] md:text-xs uppercase tracking-widest leading-relaxed text-neutral-100 font-medium max-w-lg mt-2 opacity-70">
                        {exp.desc}
                    </p>
                </div>

                {/* Data Value Strip (Aligned with Shell Labels) */}
                <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/20 pt-8 gap-6 md:gap-0">
                    <div className="md:pr-6">
                        <span className="font-syne font-bold text-sm md:text-base uppercase text-white block mt-2">{exp.company}</span>
                    </div>
                    <div className="md:px-6">
                        <span className="font-syne font-bold text-sm md:text-base uppercase text-white block mt-2">{exp.period}</span>
                    </div>
                    <div className="md:px-6">
                        <span className="font-syne font-bold text-sm md:text-base uppercase text-white block mt-2">{exp.location}</span>
                    </div>
                    <div className="md:pl-6">
                        <span className="font-syne font-bold text-sm md:text-base uppercase text-white block mt-2">{exp.jobType}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
