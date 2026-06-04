"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  // Section 1: The Name and Position fading out and sliding up IMMEDIATELY on first scroll
  // Widen interval slightly from 0.02 to 0.08
  const opacity1 = useTransform(scrollYProgress, [0, 0.04, 0.08, 1], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.04, 0.08, 1], [0, 0, -40, -40]); 

  // The rest of the information fading in right after (sliding up)
  const opacity2 = useTransform(scrollYProgress, [0, 0.06, 0.12, 0.40, 0.46, 1], [0, 0, 1, 1, 0, 0]);
  const y2 = useTransform(scrollYProgress, [0, 0.06, 0.12, 0.40, 0.46, 1], [40, 40, 0, 0, -40, -40]);
  
  // Final section sliding in and fading completely out way before the Canvas ends
  const opacity3 = useTransform(scrollYProgress, [0, 0.44, 0.52, 0.85, 0.92, 1], [0, 0, 1, 1, 0, 0]);
  const y3 = useTransform(scrollYProgress, [0, 0.44, 0.52, 0.85, 0.92, 1], [40, 40, 0, 0, -40, -40]);

  // Unified Container Class for every element so they perfectly share the exact spot
  const containerClass = "absolute left-4 right-4 bottom-12 md:left-8 md:right-auto flex flex-col items-start justify-end text-left max-w-xl pr-4 md:pr-0";

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      
      {/* SECTION 1: Identity (Moved back to Bottom Left) */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className={containerClass}
      >
        <span className="mb-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 font-mono">
          // Profile
        </span>
        <h1 className="text-2xl md:text-4xl font-bold uppercase tracking-tight text-white drop-shadow-xl font-syne">
          RITESH KALE.
        </h1>
        <p className="text-sm md:text-base font-medium tracking-widest text-neutral-400 drop-shadow-md font-mono mt-1">
          UI/UX Designer.
        </p>
      </motion.div>

      {/* INFO 1: Raw Monospace block */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute left-4 right-4 bottom-12 md:left-8 md:right-auto max-w-full md:max-w-xl pr-4 md:pr-0"
      >
        <p className="text-[10px] md:text-[12px] leading-[1.6] md:leading-[1.8] uppercase tracking-[0.1em] text-white font-mono drop-shadow-md">
          BASED IN PUNE, I AM A UI/UX DESIGNER TURNING DIGITAL CHAOS INTO USER-FRIENDLY ART.
        </p>
      </motion.div>

      {/* INFO 2: Raw Monospace block */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute left-4 right-4 bottom-12 md:left-8 md:right-auto max-w-full md:max-w-xl pr-4 md:pr-0"
      >
        <p className="text-[10px] md:text-[12px] leading-[1.6] md:leading-[1.8] uppercase tracking-[0.1em] text-white font-mono drop-shadow-md">
          I DON'T JUST DESIGN INTERFACES, I CRAFT COMPLETE DIGITAL EXPERIENCES DRIVEN BY USER PSYCHOLOGY.
        </p>
      </motion.div>
    </div>
  );
}
