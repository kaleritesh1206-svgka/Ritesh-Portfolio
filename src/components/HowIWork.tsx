"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const steps = [
    {
        id: "01",
        title: "DISCOVERY & RESEARCH",
        heading: "Listen",
        description: "Before pixels, there are people. I sit with stakeholders, users, and the mess in between — absorbing context until the real problem surfaces.",
        tags: ["INTERVIEWS", "AUDITS", "ANALYTICS"]
    },
    {
        id: "02",
        title: "STRATEGY & ARCHITECTURE",
        heading: "Frame",
        description: "Turn ambiguity into architecture. Strategy, structure, and a point of view — the scaffolding everything else hangs on.",
        tags: ["MAPPING", "WIREFRAMES", "SPECS"]
    },
    {
        id: "03",
        title: "DESIGN & PROTOTYPE",
        heading: "Shape",
        description: "Rapid sketches become prototypes. Every layout, micro-interaction, and transition is tested against real scenarios — not gut feeling.",
        tags: ["FIGMA", "PROTOTYPING", "TESTING"]
    },
    {
        id: "04",
        title: "DEVELOPMENT & QA",
        heading: "Build",
        description: "Embedded with engineering, sweating the details so the product that ships is the product that was designed.",
        tags: ["HANDOFF", "REVIEWS", "QA"]
    },
    {
        id: "05",
        title: "LAUNCH & ITERATE",
        heading: "Evolve",
        description: "Launching is chapter one. Data, feedback, and iteration close the gap between what we assumed and what actually works.",
        tags: ["METRICS", "FEEDBACK", "ITERATION"]
    }
];

const Arch = ({ step }: { step: number }) => {
    const rotate = step * -45;
    
    return (
        <motion.div 
            animate={{ rotate }}
            transition={{ type: "spring", stiffness: 40, damping: 20 }}
            className="absolute bottom-[-550px] md:bottom-[-600px] left-1/2 -translate-x-1/2 w-[1100px] md:w-[1200px] h-[1100px] md:h-[1200px] pointer-events-none z-0"
        >
            <svg viewBox="0 0 1000 1000" className="w-full h-full">
                {/* Reference-accurate Concentric Circles */}
                <circle cx="500" cy="500" r="498" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.05" />
                <circle cx="500" cy="500" r="460" fill="none" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
                
                {/* The "Gear" Rim with specific dash pattern */}
                <circle cx="500" cy="500" r="445" fill="none" stroke="white" strokeWidth="24" strokeOpacity="0.03" strokeDasharray="2 12" />
                
                {/* Inner Ticks */}
                {Array.from({ length: 120 }).map((_, i) => (
                    <line 
                        key={i}
                        x1="500" y1="50"
                        x2="500" y2={i % 5 === 0 ? "80" : "65"}
                        stroke="white"
                        strokeWidth={i % 5 === 0 ? "1" : "0.5"}
                        strokeOpacity={i % 5 === 0 ? "0.2" : "0.1"}
                        transform={`rotate(${i * 3} 500 500)`}
                    />
                ))}

                {/* Spokes - matching Screenshot 2 */}
                {Array.from({ length: 24 }).map((_, i) => (
                    <line 
                        key={i}
                        x1="500" y1="500"
                        x2="500" y2="100"
                        stroke="white"
                        strokeWidth="0.5"
                        strokeOpacity="0.03"
                        transform={`rotate(${i * 15} 500 500)`}
                    />
                ))}

                {/* Orange Indicator Pin */}
                <g transform="translate(500, 50)">
                    <circle r="6" fill="#f97316" fillOpacity="0.2" />
                    <circle r="3" fill="#f97316" />
                    <circle r="1" fill="white" />
                </g>
            </svg>
        </motion.div>
    );
};

export default function HowIWork() {
    const [currentStep, setCurrentStep] = useState(0);

    const nextStep = () => {
        setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    };

    const prevStep = () => {
        setCurrentStep(prev => (prev > 0 ? prev - 1 : prev));
    };

    return (
        <section className="relative h-[800px] md:h-screen min-h-[700px] w-full bg-[#050505] overflow-hidden">
            {/* SVG Noise Texture for "Exact" feel */}
            <svg className="fixed inset-0 pointer-events-none opacity-[0.020] z-[100]">
                <filter id="noise">
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
                </filter>
                <rect width="100%" height="100%" filter="url(#noise)" />
            </svg>

            <div className="absolute inset-0 w-full flex flex-col items-center justify-center overflow-hidden">
                
                {/* --- TOP FIXED HEADER --- */}
                <div className="absolute top-0 left-0 w-full z-50 flex justify-between items-start pointer-events-none"
                     style={{ padding: 'clamp(32px, 6vw, 80px)' }}>
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.6em] text-neutral-700 font-bold">Process</span>
                            <div className="w-20 h-px bg-white/5" />
                        </div>
                        <h1 className="font-syne font-black text-3xl md:text-5xl text-white uppercase tracking-tighter leading-[0.8]">
                            HOW I WORK<span className="text-orange-600">.</span>
                        </h1>
                    </div>
                </div>

                {/* --- THE WHEEL --- */}
                <Arch step={currentStep} />

                {/* --- CENTRAL CARD STAGE --- */}
                <div className="relative z-30 w-full max-w-4xl flex items-center justify-center px-6 pointer-events-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -30, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute w-full max-w-[400px]"
                        >
                            <div className="bg-[#0a0a0b] border border-white/[0.04] p-8 md:p-10 rounded-sm flex flex-col gap-8 group shadow-2xl relative overflow-hidden text-left">
                                {/* Subtle Top Accent */}
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-orange-600/30" />
                                
                                {/* Card Header matching Screenshot */}
                                <div className="flex flex-col gap-4">
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <span className="font-mono text-orange-600 font-black text-xs tracking-tight">{steps[currentStep].id}</span>
                                        </div>
                                        <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-[0.4em] font-bold">
                                            {steps[currentStep].title}
                                        </span>
                                    </div>
                                    <div className="w-full h-px bg-white/5" />
                                </div>

                                {/* Heading and Description */}
                                <div className="flex flex-col gap-6">
                                    <h2 className="font-syne font-black text-xl md:text-2xl text-white uppercase tracking-tighter leading-none">
                                        {steps[currentStep].heading}<span className="text-orange-600">.</span>
                                    </h2>
                                    <p className="font-mono text-[10px] text-neutral-400 leading-relaxed max-sm uppercase tracking-widest font-medium">
                                        {steps[currentStep].description}
                                    </p>
                                </div>

                                {/* Tags matching Screenshot */}
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {steps[currentStep].tags.map((tag) => (
                                        <span key={tag} className="px-4 py-2 border border-white/10 font-mono text-[8px] uppercase tracking-[0.2em] text-neutral-500 bg-transparent">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                
                                {/* Floating Ref Light */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[64px] pointer-events-none" />
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* --- BOTTOM FIXED FOOTER --- */}
                <div className="absolute bottom-0 left-0 w-full z-50 flex justify-between items-end pointer-events-none"
                     style={{ padding: 'clamp(32px, 6vw, 80px)' }}>
                    <div className="flex flex-col gap-5">
                        <div className="flex items-baseline gap-3">
                            <span className="font-syne font-black text-6xl md:text-7xl text-white leading-none tracking-tighter">
                                {steps[currentStep]?.id || "01"}
                            </span>
                            <div className="flex items-baseline gap-2">
                                <span className="font-mono text-neutral-500 text-2xl font-bold">/</span>
                                <span className="font-mono text-neutral-800 text-lg font-bold">05</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-6">
                            <div className="flex items-center gap-3">
                                {steps.map((_, i) => (
                                    <motion.div 
                                        key={i} 
                                        className="h-2 rounded-full transition-all duration-700"
                                        animate={{ 
                                            width: i === currentStep ? 40 : 8,
                                            backgroundColor: i === currentStep ? "#f97316" : "rgba(255,255,255,0.15)"
                                        }}
                                    />
                                ))}
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.4em] font-bold">
                                    {steps[currentStep]?.heading} — {steps[currentStep]?.title}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chevron Navigation */}
                    <div className="flex items-center gap-4 pointer-events-auto">
                        <button 
                            onClick={prevStep}
                            disabled={currentStep === 0}
                            className="p-3 md:p-4 rounded-full border border-white/10 hover:border-cyan-400 text-neutral-400 hover:text-cyan-400 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                        <button 
                            onClick={nextStep}
                            disabled={currentStep === steps.length - 1}
                            className="p-3 md:p-4 rounded-full border border-white/10 hover:border-orange-500 text-neutral-400 hover:text-orange-500 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                        >
                            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
