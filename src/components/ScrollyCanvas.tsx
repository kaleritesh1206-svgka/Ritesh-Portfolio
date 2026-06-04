"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, useSpring } from "framer-motion";
import Overlay from "./Overlay";

// Using the 40 PNG sequence instances
const frameCount = 40;
const frames = Array.from({ length: frameCount }, (_, i) => 
  `/sequence/ezgif-frame-${String(i + 1).padStart(3, '0')}.png`
);

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Optimal Strategy: Preload all images prior to user scroll usage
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
      // Important to trigger fetch right away
      imgArray[index] = img;
    });

    setImages(imgArray);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start fading frame 1 right when the top hits the top, end exactly at the bottom
    offset: ["start start", "end end"]
  });

  // Adding a spring to smooth out the trackpad/scroll wheel lag
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });

  // Map the 0-1 scroll progress mathematically to our 0-39 array indexes
  const frameIndex = useTransform(smoothProgress, [0, 1], [0, frameCount - 1]);

  // Initial Paint: ensure we draw the first frame when loaded
  useEffect(() => {
    if (!isLoaded || images.length === 0 || !canvasRef.current) return;
    
    // Draw first frame securely once loaded
    drawFrame(0);
    
    // Handle Window Resize optimally
    const handleResize = () => drawFrame(Math.round(frameIndex.get()));
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isLoaded, images]);

  // When scroll changes, fetch the matched index
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!isLoaded) return;
    requestAnimationFrame(() => {
      drawFrame(Math.round(latest));
    });
  });

  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: false }); // alpha: false for huge performance gain on opaque sequences
    if (!context || !images[index]) return;

    // Retrieve high DPI ratios for crisp rendering on Retinas
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    }

    const img = images[index];
    
    // Object-fit: cover exact logic inside canvas context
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

    // Flush and Render
    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-black">
      {/* Sticky tracking zone */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />
        
        {/* Parallax Overlay containing text */}
        <Overlay scrollYProgress={smoothProgress} />
      </div>
    </div>
  );
}
