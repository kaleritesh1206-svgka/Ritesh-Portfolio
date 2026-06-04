"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "./projectsData";

export default function Projects() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeProject = projectsData[activeIndex];

  return (
    <section className="px-4 md:px-12 py-12 md:py-32 bg-[#050505] relative overflow-hidden">
      
      {/* Background outlined giant Cases text */}
      <div 
        className="absolute top-20 left-1/2 -translate-x-1/2 select-none pointer-events-none font-syne font-black text-[18vw] leading-none text-transparent uppercase tracking-tight whitespace-nowrap opacity-5 hidden md:block z-0"
        style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.4)" }}
      >
        Cases
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        
        {/* Selected Works Header */}
        <div className="w-full flex justify-between items-end border-b border-white/10 pb-6 mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-[4vw] font-syne font-black uppercase tracking-[-0.04em] text-white leading-none"
          >
            SELECTED WORKS
          </motion.h2>
          
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-mono text-xs uppercase text-neutral-500 whitespace-nowrap"
          >
            [{projectsData.length.toString().padStart(2, '0')} Total Records]
          </motion.span>
        </div>

        {/* Split Card cases layout */}
        <div className="flex flex-col lg:flex-row gap-6 w-full min-h-[600px] lg:h-[600px] select-none z-10 items-stretch">
          
          {/* LEFT DETAILS COLUMN: Standalone details card */}
          <motion.div 
            layout="position"
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-[35%] xl:w-[32%] bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 lg:p-10 flex flex-col justify-between shadow-2xl relative min-h-[500px] lg:min-h-0"
          >
            {/* Animate details changes using AnimatePresence */}
            <div className="flex flex-col gap-6 flex-grow">
               <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-6"
                  >
                     {/* Client Subtitle */}
                     <div className="flex flex-col gap-1.5">
                        <span className="text-neutral-500 font-mono text-[10px] uppercase tracking-[0.25em] font-bold block">
                           {activeProject.client}
                        </span>
                        {/* Giant Title */}
                        <h3 className="font-syne font-black text-4xl lg:text-[2.6vw] leading-[1] text-white uppercase tracking-tight">
                           {activeProject.title}
                        </h3>
                     </div>

                     {/* Tag Pills */}
                     <div className="flex flex-wrap gap-2 mt-1">
                        {activeProject.industryTags && activeProject.industryTags.slice(0, 2).map((tag, idx) => (
                           <span key={`ind-${idx}`} className="text-[9px] font-mono text-neutral-300 bg-black/60 px-3 py-1.5 rounded-full border border-white/10 uppercase tracking-wider">
                              IND: {tag}
                           </span>
                        ))}
                        {activeProject.productTags && activeProject.productTags.slice(0, 2).map((tag, idx) => (
                           <span key={`prod-${idx}`} className="text-[9px] font-mono text-neutral-300 bg-black/60 px-3 py-1.5 rounded-full border border-white/10 uppercase tracking-wider">
                              TAG: {tag}
                           </span>
                        ))}
                     </div>

                     {/* Description */}
                     <div className="flex flex-col gap-2 border-t border-white/5 pt-6 mt-2">
                        <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-[0.15em] font-bold block">
                           PROJECT DESCRIPTION
                        </span>
                        <p className="text-sm text-neutral-400 leading-relaxed font-sans font-medium">
                           {activeProject.description}
                        </p>
                     </div>
                  </motion.div>
               </AnimatePresence>
            </div>

            {/* Red button centered at the bottom of the card */}
            <div className="mt-8 pt-4">
               <Link 
                 href={`/projects/${activeProject.id}`} 
                 className="w-full bg-[#e23636] hover:bg-[#c92d2d] text-white flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-mono text-xs uppercase tracking-widest font-black transition-all duration-300 transform active:scale-[0.98] shadow-lg shadow-red-500/10"
               >
                  <span>DISCOVER CASE STUDY →</span>
               </Link>
            </div>
          </motion.div>

          {/* RIGHT ACCORDION COLUMN: Standalone image accordion */}
          <div className="w-full lg:w-[65%] xl:w-[68%] flex flex-col md:flex-row gap-4 h-[500px] lg:h-full items-stretch">
             {projectsData.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                   <motion.div
                     key={project.id}
                     onMouseEnter={() => { if (!isActive) setActiveIndex(idx); }}
                     onClick={() => { if (!isActive) setActiveIndex(idx); }}
                     layout
                     transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                     className={`relative rounded-3xl overflow-hidden cursor-pointer group shadow-2xl border border-white/5 flex-grow
                       ${isActive 
                         ? "w-full md:w-[60%] lg:w-[65%] h-full" 
                         : "w-full md:w-[6.5%] h-[80px] md:h-full bg-[#0a0a0a]"
                       }
                     `}
                   >
                      {isActive ? (
                         // Active Image Panel with full bleed image and bottom text overlays
                         <Link href={`/projects/${project.id}`} className="w-full h-full relative overflow-hidden block">
                            <motion.img 
                              layoutId={`img-${project.id}`}
                              src={project.mainImage} 
                              alt={project.title} 
                              className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                            />
                            {/* Gradient Overlay for bottom text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none transition-opacity duration-500 group-hover:opacity-70" />
                            
                            {/* Floating VIEW CTA that appears on hover */}
                            <div className="absolute inset-0 z-20 flex justify-center items-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                               <div className="w-28 h-28 bg-black/40 backdrop-blur-md border border-white/30 rounded-full flex justify-center items-center text-white font-mono text-[10px] font-bold uppercase tracking-[0.2em] scale-75 group-hover:scale-100 transition-all duration-500 shadow-2xl">
                                  View
                               </div>
                            </div>

                            {/* Bottom-left: EST. and Giant Title */}
                            <div className="absolute bottom-8 left-8 flex flex-col gap-1.5 z-10 transition-transform duration-500 group-hover:-translate-y-2">
                               <span className="text-[#e23636] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
                                  EST. {project.year}
                               </span>
                               <h3 className="font-syne font-black text-3xl lg:text-4xl text-white uppercase tracking-tight leading-none">
                                  {project.title}
                               </h3>
                            </div>

                            {/* Bottom-right: RECORD // 0X */}
                            <div className="absolute bottom-8 right-8 z-10 hidden md:block transition-transform duration-500 group-hover:-translate-y-2">
                               <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold">
                                  RECORD // 0{idx + 1}
                                </span>
                            </div>
                         </Link>
                      ) : (
                         // Inactive Vertical Panel/Strip
                         <div className="w-full h-full relative flex flex-row md:flex-col justify-between items-center py-8 px-4 overflow-hidden z-10">
                            {/* Grayscale faint image background */}
                            <div className="absolute inset-0 z-0">
                               <img 
                                 src={project.mainImage} 
                                 alt={project.title} 
                                 className="w-full h-full object-cover opacity-10 group-hover:opacity-20 group-hover:scale-105 transition-all duration-700 ease-out grayscale"
                               />
                               <div className="absolute inset-0 bg-black/80 pointer-events-none" />
                            </div>

                            {/* Centered record number at the top of the strip */}
                            <span className="relative z-10 font-mono text-xs text-neutral-400 group-hover:text-white font-bold tracking-widest transition-colors duration-300">
                               0{idx + 1}
                            </span>

                            {/* Vertical Rotated Title in the middle/bottom of the strip */}
                            <div className="relative z-10 w-full flex md:justify-center items-center flex-grow mb-12">
                               <h3 className="font-syne font-black uppercase text-xs md:text-sm tracking-[0.15em] text-neutral-400 group-hover:text-white transition-colors duration-300 md:[writing-mode:vertical-lr] md:rotate-180 md:whitespace-nowrap">
                                  {project.title}
                               </h3>
                            </div>
                         </div>
                      )}
                   </motion.div>
                );
             })}
          </div>

        </div>

      </div>
    </section>
  );
}
