"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef } from "react";

interface Certification {
    name: string;
    issuer: string;
    year: string;
    ribbonColor: string;
    icon: React.ReactNode;
    issuerLogo: React.ReactNode;
}

const certifications: Certification[] = [
    {
        name: "Professional UX Designer",
        issuer: "DesignBoat",
        year: "2023",
        ribbonColor: "#0f766e", // Dark Teal
        icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
        issuerLogo: (
            <div className="flex flex-col items-center gap-1 scale-95">
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-black">
                    <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
                </svg>
                <span className="font-mono text-[7px] font-black tracking-widest text-black">DESIGNBOAT</span>
            </div>
        )
    },
    {
        name: "Lo-Fi to Hi-Fi Prototype",
        issuer: "Google",
        year: "2023",
        ribbonColor: "#b91c1c", // Rich Red
        icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2V9h-2V7h4v10zm-4-10v2h2V7h-2z" />
            </svg>
        ),
        issuerLogo: (
            <div className="flex flex-col items-center gap-1 scale-95">
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-black">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="font-mono text-[7px] font-black tracking-widest text-black">GOOGLE</span>
            </div>
        )
    },
    {
        name: "Conducting Usability Testing",
        issuer: "GrowthSchool",
        year: "2023",
        ribbonColor: "#1e3a8a", // Navy Blue
        icon: (
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
            </svg>
        ),
        issuerLogo: (
            <div className="flex flex-col items-center gap-1 scale-95">
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-black">
                    <path d="M13.13 22.19L11.5 18.36c-1.57.11-3.1-.41-4.22-1.53l-.7-.7c-1.56-1.56-1.47-4.14.22-5.59l4.59-3.93c1-.85 2-.85 3-.01l4.59 3.93c1.68 1.45 1.77 4.03.21 5.59l-.7.7c-1.12 1.12-2.65 1.64-4.22 1.53l-1.63 3.84h-.51z" />
                </svg>
                <span className="font-mono text-[7px] font-black tracking-widest text-black">GROWTHSCHOOL</span>
            </div>
        )
    }
];

function HexShieldBadge({ cert }: { cert: Certification }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["18deg", "-18deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-18deg", "18deg"]);

    const sheenX = useTransform(mouseXSpring, [-0.5, 0.5], ["-50%", "50%"]);
    const sheenY = useTransform(mouseYSpring, [-0.5, 0.5], ["-50%", "50%"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = (mouseX / width) - 0.5;
        const yPct = (mouseY / height) - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <div className="flex flex-col items-center gap-10 group">
            <div 
                className="relative perspective-1000"
                style={{ perspective: "1500px" }}
            >
                <motion.div
                    ref={cardRef}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    whileHover={{ scale: 1.05 }}
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                    }}
                    className="relative w-52 h-60 cursor-pointer"
                >
                    {/* Hover Glow Effect */}
                    <div className="absolute inset-[-40px] bg-white opacity-0 group-hover:opacity-20 blur-[80px] rounded-full transition-opacity duration-500 pointer-events-none"
                         style={{ backgroundColor: cert.ribbonColor }} />

                    {/* External Ribbon Ends (Darker Wrapped Parts) */}
                    <div 
                        className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[108%] h-14 z-0 flex justify-between px-1"
                    >
                        <div 
                            className="w-8 h-full skew-y-6"
                            style={{ 
                                backgroundColor: cert.ribbonColor, 
                                filter: "brightness(0.5) contrast(1.2)",
                                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 40% 50%)" 
                            }} 
                        />
                        <div 
                            className="w-8 h-full -skew-y-6"
                            style={{ 
                                backgroundColor: cert.ribbonColor, 
                                filter: "brightness(0.5) contrast(1.2)",
                                clipPath: "polygon(0% 0%, 100% 0%, 60% 50%, 100% 100%, 0% 100%)" 
                            }} 
                        />
                    </div>

                    {/* Badge Lift Shadow */}
                    <div className="absolute inset-10 bg-black/60 blur-3xl rounded-full transform translate-z-[-50px]" />

                    {/* MAIN HEXAGON SHIELD */}
                    <div 
                        className="absolute inset-0 z-10 flex items-center justify-center"
                        style={{ 
                            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                            background: "linear-gradient(145deg, #ffffff 0%, #e5e7eb 40%, #9ca3af 60%, #4b5563 100%)",
                            padding: "4px" // Thick 3D Bevel Edge
                        }}
                    >
                        {/* Inner Body (Polished Silver) */}
                        <div 
                            className="w-full h-full relative overflow-hidden flex flex-col items-center justify-center"
                            style={{ 
                                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                                background: "radial-gradient(circle at center, #f9fafb 0%, #d1d5db 70%, #9ca3af 100%)",
                                boxShadow: "inset 0 10px 20px rgba(0,0,0,0.2), inset 0 -10px 20px rgba(255,255,255,0.5)"
                            }}
                        >
                            {/* Subtle Metallic Bevel Overlay */}
                            <div className="absolute inset-0 border border-white/40 pointer-events-none rounded-[inherit]" 
                                 style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }} />

                            {/* Top Issuer Info (Embossed Logos) */}
                            <div className="absolute top-8 flex flex-col items-center mix-blend-multiply opacity-50 drop-shadow-[1px_1px_1px_rgba(255,255,255,0.6)]">
                                {cert.issuerLogo}
                            </div>

                            {/* MAIN OVERLAY RIBBON (3D LIFT) - NOW SHOWS ISSUER */}
                            <motion.div 
                                className="absolute top-[40%] left-[-2%] right-[-2%] h-14 shadow-[0_8px_16px_rgba(0,0,0,0.3)] z-30 flex items-center justify-center"
                                style={{ 
                                    backgroundColor: cert.ribbonColor,
                                    transform: "translateZ(30px)" 
                                }}
                            >
                                <span className="font-mono text-[12px] font-black text-white/90 uppercase tracking-[0.2em] px-4 text-center select-none"
                                      style={{ 
                                          textShadow: "-1px -1px 0px rgba(0,0,0,0.4), 1px 1px 0px rgba(255,255,255,0.15)",
                                          filter: "drop-shadow(0px 2px 2px rgba(0,0,0,0.3))"
                                      }}>
                                    {cert.issuer}
                                </span>
                                {/* Ribbon Depth Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20 pointer-events-none" />
                            </motion.div>

                            {/* Bottom Identity Block (Rating Style) */}
                            <div className="absolute bottom-7 flex flex-col items-center gap-1.5 opacity-90 scale-90">
                                <div className="w-7 h-7 flex items-center justify-center text-black/80">
                                    <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                </div>
                                <span className="font-mono text-[8px] text-black font-black tracking-widest uppercase">RANK: S</span>
                            </div>

                            {/* Dynamic Polished Highlight */}
                            <motion.div 
                                className="absolute inset-[-100%] bg-gradient-to-tr from-transparent via-white/50 to-transparent pointer-events-none"
                                style={{ x: sheenX, y: sheenY, rotate: 35 }}
                            />
                        </div>
                    </div>

                    {/* Outer Bezel Rim Reflection */}
                    <div className="absolute inset-0 border-[2px] border-white/50 z-20 pointer-events-none opacity-20"
                         style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }} />
                </motion.div>
            </div>

            {/* Label Below - NOW SHOWS CERT NAME */}
            <div className="flex flex-col items-center gap-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">Credential</span>
                <span className="font-syne font-black text-sm uppercase tracking-tight text-center text-white border-b border-white/10 pb-1 max-w-[200px] leading-tight">
                    {cert.name}
                </span>
            </div>
        </div>
    );
}

export default function CertificationBadges() {
    return (
        <section className="w-full py-32 px-4 md:px-12 bg-black relative overflow-hidden border-t border-white/5">
            {/* Dark Studio Lighting */}
            <div className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-white/10 to-transparent" />
            <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-white/10 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col items-center mb-24 gap-4 text-center">
                    <span className="font-mono text-[10px] md:text-[12px] uppercase tracking-[0.5em] text-cyan-400 font-bold animate-pulse">
                        // CREDENTIAL_COLLECTION
                    </span>
                    <h2 className="font-syne font-black text-5xl md:text-7xl text-white uppercase tracking-tighter leading-none">
                        HONORARY <br /> <span className="text-neutral-500">SHIELDS.</span>
                    </h2>
                    <div className="w-12 h-[1px] bg-white/20 mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-12 lg:gap-24">
                    {certifications.map((cert, i) => (
                        <HexShieldBadge key={i} cert={cert} />
                    ))}
                </div>
            </div>
        </section>
    );
}
