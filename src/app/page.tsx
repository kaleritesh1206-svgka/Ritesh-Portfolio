import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import SpideyExperience from "@/components/SpideyExperience";
import Projects from "@/components/Projects";

import { Sun } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      {/* Header */}
      <header className="fixed top-6 left-0 w-full z-50 flex justify-between items-center pointer-events-none px-6 md:px-12">
        {/* Logo (Top Left) */}
        <div className="font-syne font-bold text-3xl tracking-tighter text-white pointer-events-auto mix-blend-difference drop-shadow-md">
          RK.
        </div>
        
        {/* Navigation Options (Top Right Pill) */}
        <div className="flex items-center gap-6 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 pointer-events-auto shadow-2xl">
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-neutral-300">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#resume" className="text-[#a882ff] hover:text-[#b895ff] transition-colors">Resume</a>
          </div>
          <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors text-white">
            <Sun size={18} />
          </button>
        </div>
      </header>

      {/* Hero: Restored Canvas Background Sequence */}
      <ScrollyCanvas />

      <About />

      {/* Horizontal Scroll-Jacked Experience Timeline */}
      <SpideyExperience />
      
      {/* Artefakt Footer */}
      <footer className="border-t border-white/10 p-4 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[10px] md:text-xs uppercase tracking-widest text-neutral-500 bg-black">
        <a href="mailto:hello@ritesh.com" className="hover:text-white transition-colors">hello@ritesh.com</a>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Legals</a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
