"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight } from "lucide-react";


import CertificationBadges from "./CertificationBadges";
import HowIWork from "./HowIWork";
import Projects from "./Projects";

const RubiksCube = dynamic(() => import("./RubiksCube"), { ssr: false });

const services = [
  {
    title: "UI/UX DESIGN",
    id: "(01)",
    items: [
      "USER RESEARCH & STRATEGY",
      "WIREFRAMING & PROTOTYPING",
      "HIGH-FIDELITY MOCKUPS",
      "DESIGN SYSTEMS",
    ],
  },
  {
    title: "INTERACTION",
    id: "(02)",
    items: [
      "MOTION DESIGN",
      "MICRO-INTERACTIONS",
      "FRAMER MOTION CONSTRUCTS",
      "WEBGL & CANVAS 2D",
    ],
  },
];

const experience = [
  { role: "VX Designer",         company: "Yuj Designs",           type: "On-Site · Pune", period: "2024 — Present", duration: "4 months" },
  { role: "UI UX Consultant",    company: "Solytics Partners",     type: "Remote",         period: "2024 — 2024",    duration: "4 months" },
  { role: "Jr. Product Designer",company: "DriveMo",               type: "Remote",         period: "2023 — 2024",    duration: "8 months" },
  { role: "UI UX Design Intern", company: "Thinkitive Technologies",type: "On-Site",        period: "2023 — 2023",    duration: "3 months" },
];

const education = [
  { degree: "User Experience Designer",  institution: "Design Boat UI UX School",   period: "2023" },
  { degree: "Mechanical Engineering",    institution: "JSPM ICOER · Pune",           period: "2015 — 2016" },
];

const tools = [
  "Figma","Framer","Adobe Photoshop","Illustrator",
  "After Effects","Adobe XD","ChatGPT / AI","Maze","Notion","Miro","Grammarly",
];

const certifications = [
  { name: "Professional UX Designer",      issuer: "DesignBoat" },
  { name: "Lo-Fi to Hi-Fi Prototype",      issuer: "Google / Coursera" },
  { name: "Conducting Usability Testing",  issuer: "GrowthSchool" },
];

const spotify = [
  { 
    song: "Bye-Bye", 
    artist: "Magic City Hippies", 
    url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
    cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2070&auto=format&fit=crop"
  },
  { 
    song: "SoundHelix 1", 
    artist: "SoundHelix", 
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop"
  },
  { 
    song: "Lofi Vibes", 
    artist: "Placeholder", 
    url: "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3",
    cover: "https://images.unsplash.com/photo-1459749411177-d0d6259f9762?q=80&w=2070&auto=format&fit=crop"
  },
];

const stats = [
  { value: "2+",   label: "Years Experience" },
  { value: "10+",  label: "Projects Completed" },
  { value: "04+",  label: "Overseas Projects" },
  { value: "1.4",  label: "Years in UI/UX" },
];

// ── Subtle vertical-column grid lines like the screenshot
const GridLines = () => (
  <div className="pointer-events-none absolute inset-0 z-0 flex justify-between px-4 md:px-12">
    {Array.from({ length: 12 }).map((_, i) => (
      <div key={i} className="w-px bg-white/[0.04] h-full" />
    ))}
  </div>
);

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const RevealText = () => {
  const textRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 90%", "end 60%"]
  });

  const words = [
    { text: "DIGITAL", color: "text-white" },
    { text: "EXPERIENCES", color: "text-white" },
    { text: "MADE", color: "text-white" },
    { text: "FROM", color: "text-neutral-500" },
    { text: "PASSION.", color: "text-neutral-500" },
  ];

  return (
    <h2 ref={textRef} className="flex flex-wrap gap-x-[2vw] gap-y-2 md:gap-y-0 text-[11vw] md:text-[7.5vw] leading-[0.82] font-black uppercase tracking-[-0.04em] font-syne">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + (1 / words.length);
        const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
        return (
          <motion.span 
            key={i} 
            style={{ opacity }}
            className={word.color}
          >
            {word.text}
          </motion.span>
        );
      })}
    </h2>
  );
};

export default function About() {
  const [activeImage, setActiveImage] = useState<"photo" | "cube">("photo");
  
  // ── MUSIC PLAYER STATE ──
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = spotify[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) {
        audioRef.current = new Audio(currentTrack.url);
    } else {
        audioRef.current.src = currentTrack.url;
    }

    const audio = audioRef.current;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
      setCurrentTime(formatTime(audio.currentTime));
      setDuration(formatTime(audio.duration || 0));
    };

    const handleEnded = () => handleNext();

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("loadedmetadata", updateProgress);

    if (isPlaying) {
        audio.play().catch(e => console.log("Audio play blocked", e));
    }

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("loadedmetadata", updateProgress);
    };
  }, [currentTrackIndex]);

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play().catch(e => console.log("Audio play blocked", e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const formatTime = (time: number) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handlePlayPause = () => setIsPlaying(!isPlaying);
  const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % spotify.length);
  const handlePrev = () => setCurrentTrackIndex((prev) => (prev - 1 + spotify.length) % spotify.length);
  const handleTrackSelect = (index: number) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  return (
    <section className="relative w-full bg-black text-white overflow-hidden z-20">
      <GridLines />

      {/* ── BIG HEADER (matches screenshot top) ── */}
      <div className="relative z-10 border-b border-white/10 px-4 md:px-12 pt-24 pb-16">
        <RevealText />

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <p className="text-5xl md:text-6xl font-black font-syne tracking-tight">{s.value}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">{s.label}</p>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* ── SELECTED WORK ── */}
      <FadeIn delay={0.1}>
        <Projects />
      </FadeIn>

      {/* ── BIO ── */}
      <div className="relative z-10 border-b border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-0">
        <FadeIn className="px-4 md:px-12 py-16 border-r border-white/10" delay={0.1}>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-400">// Bio</span>
          <p className="mt-6 font-mono text-[11px] leading-[2.2] uppercase tracking-[0.08em] text-neutral-400 max-w-md">
            UI/UX REBEL FROM PUNE. I DON'T JUST DESIGN — I DISRUPT.
            TRANSITIONED FROM MECHANICAL ENGINEERING & CAD TO UI/UX
            TO FUSE TECHNICAL PRECISION WITH CREATIVE VISION.
            BRACE FOR IMPACT.
          </p>
        </FadeIn>
        <FadeIn className="px-4 md:px-12 py-16 flex flex-col justify-end gap-4" delay={0.2}>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-400">// Links</span>
          <div className="flex gap-8 mt-2 font-mono text-[10px] uppercase tracking-widest">
            <a href="https://www.linkedin.com/in/ritesh-kale-9806211b3/" target="_blank" rel="noreferrer"
              className="border-b border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-colors pb-1">
              LinkedIn ↗
            </a>
            <a href="https://drive.google.com/file/d/1MnBnNCks6XwNHdFlcHHb2MOeVZJ0ew1R/view" target="_blank" rel="noreferrer"
              className="border-b border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-colors pb-1">
              Resume ↗
            </a>
            <a href="https://rare-book-967302.framer.app/" target="_blank" rel="noreferrer"
              className="border-b border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-colors pb-1">
              Old Portfolio ↗
            </a>
          </div>
        </FadeIn>
      </div>

      {/* ── SERVICES + RIGHT IMAGE ── */}
      <div className="relative z-10 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_380px]">

          {/* Left: 3-col service grid scrolls naturally */}
          <FadeIn className="divide-y divide-white/10 border-r border-white/10" delay={0.1}>
            {services.map((s, i) => (
              <div
                key={i}
                className="grid grid-cols-[180px_1fr] md:grid-cols-[220px_1fr] gap-4 px-4 md:px-12 py-14 hover:bg-white/[0.02] transition-colors group"
              >
                {/* Left label column */}
                <div className="flex flex-col gap-0.5">
                  <span className="font-mono text-[11px] md:text-[12px] uppercase tracking-widest text-white font-bold group-hover:text-cyan-400 transition-colors">
                    {s.title}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-600">
                    {s.id}
                  </span>
                </div>

                {/* Right items column */}
                <div className="flex flex-col gap-1.5">
                  {s.items.map((item, j) => (
                    <span
                      key={j}
                      className="font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-neutral-500 group-hover:text-neutral-300 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* ── EDUCATION INSIDE LEFT PANE ── */}
            <div className="px-4 md:px-12 py-16">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-400">// Education</span>
              <div className="mt-8 divide-y divide-white/10">
                {education.map((e, i) => (
                  <div key={i} className="grid grid-cols-12 py-6 font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-neutral-500 hover:text-neutral-300 transition-colors">
                    <span className="col-span-12 md:col-span-5 text-white font-bold">{e.degree}</span>
                    <span className="col-span-12 md:col-span-5">{e.institution}</span>
                    <span className="col-span-12 md:col-span-2 text-right">{e.period}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right: sticky image panel (matches screenshot) */}
          <div className="relative hidden lg:flex flex-col">
            <div className="sticky top-0 h-screen flex flex-col">
              {/* Toggle: photo / cube */}
              <div className="shrink-0 flex border-b border-white/10">
                <button
                  onClick={() => setActiveImage("photo")}
                  className={`flex-1 py-3 font-mono text-[9px] uppercase tracking-widest transition-colors ${activeImage === "photo" ? "text-white bg-white/5" : "text-neutral-600 hover:text-white"}`}
                >
                  Photo
                </button>
                <button
                  onClick={() => setActiveImage("cube")}
                  className={`flex-1 py-3 font-mono text-[9px] uppercase tracking-widest border-l border-white/10 transition-colors ${activeImage === "cube" ? "text-cyan-400 bg-white/5" : "text-neutral-600 hover:text-white"}`}
                >
                  3D Cube
                </button>
              </div>

              <div className="flex-1 relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-[1200ms] group">
                {activeImage === "photo" ? (
                  <>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-1000 z-10" />
                    <Image
                      src="/about_me_new.jpg"
                      alt="Ritesh Kale"
                      fill
                      className="object-cover scale-105 group-hover:scale-100 transition-transform duration-[2000ms]"
                    />
                  </>
                ) : (
                  <div className="w-full h-full bg-[#030303] grayscale-0">
                    <RubiksCube />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* ── TOOLS ── */}
      <FadeIn className="relative z-10 border-b border-white/10 px-4 md:px-12 py-16" delay={0.2}>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-400">// Tools & Skills</span>
        <div className="mt-8 flex flex-wrap gap-3">
          {tools.map((t, i) => (
            <span key={i}
              className="border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-neutral-500 hover:border-cyan-400 hover:text-cyan-400 transition-colors cursor-default">
              {t}
            </span>
          ))}
        </div>
      </FadeIn>


      {/* ── CERTIFICATIONS ── */}
      <CertificationBadges />

      {/* ── METHODOLOGY PROCESS ── */}
      <HowIWork />

      {/* ── CINEMATIC MUSIC EXPERIENCE ── */}
      <FadeIn className="relative z-10 w-full h-[700px] md:h-[900px] overflow-hidden border-t border-white/10 group" delay={0.1}>
        {/* Background Image: The City Sunset */}
        <Image 
          src="/music_bg.png" 
          alt="Spider-Verse City Background" 
          fill 
          className="object-cover transition-transform duration-[10s] group-hover:scale-110 ease-out brightness-50"
        />
        
        {/* Gritty Comic Overlay */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '4px 4px' }} />

        {/* TOP LEFT: Section Header */}
        <div className="absolute top-12 left-6 md:top-20 md:left-20 z-20 flex flex-col gap-2">
            <span className="font-mono text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-[#1DB954] font-bold">
                // THE SOUNDTRACK
            </span>
            <h2 className="font-syne font-black text-4xl md:text-6xl text-white uppercase tracking-tighter leading-none">
                CURATED <br /> VIBES.
            </h2>
            <div className="w-12 h-1 bg-white/20 mt-4" />
        </div>

        {/* BOTTOM LEFT: Playlist UI */}
        <div className="absolute bottom-12 left-6 md:bottom-20 md:left-20 z-20 max-w-sm hidden md:flex flex-col gap-6">
            <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">Universe 1610 // Playlist</span>
            <div className="flex flex-col gap-3">
                {spotify.map((track, i) => (
                    <button 
                        key={i}
                        onClick={() => handleTrackSelect(i)}
                        className={`flex items-center gap-4 text-left group/item transition-all ${i === currentTrackIndex ? "translate-x-2" : "hover:translate-x-1"}`}
                    >
                        <span className={`font-mono text-[10px] ${i === currentTrackIndex ? "text-[#1DB954]" : "text-neutral-600"}`}>
                            0{i + 1}
                        </span>
                        <div className="flex flex-col">
                            <span className={`font-syne font-bold text-sm uppercase tracking-tight ${i === currentTrackIndex ? "text-white" : "text-neutral-400 group-hover/item:text-white"}`}>
                                {track.song}
                            </span>
                            <span className="font-mono text-[8px] uppercase tracking-widest text-neutral-600 group-hover/item:text-neutral-400">
                                {track.artist}
                            </span>
                        </div>
                        {i === currentTrackIndex && isPlaying && (
                            <div className="flex items-end gap-[2px] h-3 ml-2">
                                {[6, 12, 8].map((h, b) => (
                                    <div key={b} className="w-[2px] bg-[#1DB954] animate-bounce" style={{ height: `${h}px`, animationDelay: `${b * 0.1}s` }} />
                                ))}
                            </div>
                        )}
                    </button>
                ))}
            </div>
        </div>

        {/* RIGHT BOTTOM: Spotify Card */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", damping: 20 }}
          className="absolute bottom-8 right-4 md:bottom-12 md:right-12 z-20 w-full max-w-[320px] md:max-w-[380px]"
        >
          <div className="bg-[#121212]/90 backdrop-blur-3xl border border-white/5 rounded-2xl p-6 shadow-[0_32px_64px_rgba(0,0,0,0.8)] flex flex-col gap-6 group/card hover:bg-[#181818]/95 transition-all duration-500">
            {/* Album Art Section */}
            <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl transition-transform duration-700 group-hover/card:scale-[1.03]">
              <Image 
                src={currentTrack.cover} 
                alt={currentTrack.song} 
                fill
                className={`object-cover transition-opacity duration-1000 ${isPlaying ? "opacity-100" : "opacity-80"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              
              {/* Play state indicator */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
                    <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                </div>
              )}
            </div>

            {/* Title / Artist Info */}
            <div className="flex flex-col">
              <h3 className="font-syne font-black text-2xl text-white tracking-tight uppercase group-hover/card:text-[#1DB954] transition-colors truncate">
                {currentTrack.song}
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-neutral-500 mt-1">
                {currentTrack.artist}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="flex flex-col gap-2">
              <div className="w-full h-1 bg-white/10 rounded-full relative group/progress cursor-pointer">
                <div 
                    className="absolute top-0 left-0 h-full bg-[#1DB954] rounded-full group-hover/progress:bg-[#1ed760] transition-all duration-100" 
                    style={{ width: `${progress}%` }}
                />
                <div 
                    className="absolute top-1/2 w-3 h-3 bg-white rounded-full -translate-y-1/2 opacity-0 group-hover/progress:opacity-100 shadow-xl transition-all" 
                    style={{ left: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between font-mono text-[9px] text-neutral-500 tabular-nums">
                <span>{currentTime}</span>
                <span>{duration}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between px-2">
              <button className="text-neutral-500 hover:text-[#1DB954] transition-colors rotate-12">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><path d="M13.151.922a.75.75 0 1 0-1.06 1.06L13.109 3H11.16a3.75 3.75 0 0 0-2.848 1.328L3.52 10.218a2.25 2.25 0 0 1-1.708.782H.75a.75.75 0 0 0 0 1.5h1.062a3.75 3.75 0 0 0 2.848-1.328l4.792-5.89a2.25 2.25 0 0 1 1.708-.782h1.95l-1.018 1.018a.75.75 0 1 0 1.06 1.06L15.151 4.3a.75.75 0 0 0 0-1.06L13.15 .922z"/></svg>
              </button>
              <div className="flex items-center gap-6">
                <button 
                    onClick={handlePrev}
                    className="text-white hover:text-[#1DB954] transition-colors active:scale-90"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M11 18V6l-8.5 6L11 18zM11.5 12l8.5 6V6l-8.5 6z"/></svg>
                </button>
                <button 
                    onClick={handlePlayPause}
                    className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-2xl"
                >
                  {isPlaying ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="ml-1"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>
                <button 
                    onClick={handleNext}
                    className="text-white hover:text-[#1DB954] transition-colors active:scale-90"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z"/></svg>
                </button>
              </div>
              <button className="text-neutral-500 hover:text-[#1DB954] transition-colors -rotate-12">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><path d="M0 4.75A.75.75 0 0 1 .75 4h14.5a.75.75 0 0 1 0 1.5H.75A.75.75 0 0 1 0 4.75zM0 11.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1-.75-.75z"/></svg>
              </button>
            </div>
          </div>
        </motion.div>


        {/* Ambient Glitch Text (Decorative) */}
        <div className="absolute top-12 right-12 font-mono text-[10px] text-white/20 uppercase tracking-[.5em] vertical-rl hidden md:block">
           Vibe Control // Universe 1610
        </div>
      </FadeIn>
    </section>
  );
}
