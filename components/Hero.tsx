"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax effects for content
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <section 
      id="hero" 
      ref={ref}
      className="relative flex flex-col items-center justify-center overflow-hidden w-full pt-16 bg-[#f0f9f9]"
      style={{ minHeight: "calc(100dvh + 6rem)" }} 
    >
      {/* 
         BASE NARRATIVE STYLE & TEXTURE
         This is the foundation that matches the next section.
      */}
      <div className="absolute inset-0 z-0 bg-[#f0f9f9]" />
      
      {/* Background Image Layer (Parallax) */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute -top-10 -bottom-[400px] -left-2 -right-2 z-10"
        style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "10%"]) }}
      >
        <Image 
          src="/images/view-5.jpg" 
          alt="Alor Island" 
          fill 
          className="object-cover object-center" 
          priority 
        />
        {/* Gradient that fades to TRANSPARENT to let the base texture shine through at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-ocean-blue/70 via-ocean-blue/40 to-transparent" />
      </motion.div>

      {/* TEXTURE & PULSES LAYER (Placed above image to ensure consistency) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.25] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />
        
        {/* Topographic pulses centered on the transition */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02]">
           {[1, 2, 3].map((i) => (
             <motion.div 
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 2.5, opacity: 1 }}
              transition={{ duration: 15, repeat: Infinity, delay: i * 5, ease: "linear" }}
              className="absolute border border-ocean-blue rounded-full w-[1000px] aspect-square"
             />
           ))}
        </div>
      </div>

      {/* Diversified Background Ornaments */}
      <motion.div 
        animate={{ 
          y: [0, -40, 20, 0],
          x: [0, 30, -15, 0],
          rotate: [0, 10, -5, 0]
        }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute bottom-20 left-4 w-24 h-24 md:w-32 md:h-32 opacity-[0.08] pointer-events-none z-20"
      >
        <Image src="/ornaments/ornament-white.svg" alt="" fill className="object-contain" />
      </motion.div>

      <div className="absolute top-20 right-4 w-32 h-32 md:w-44 md:h-44 opacity-[0.06] pointer-events-none z-20 animate-[spin_70s_linear_infinite_reverse]">
        <Image src="/ornaments/ornament-white.svg" alt="" fill className="object-contain" />
      </div>

      {/* Content wrapper with scroll animations */}
      <motion.div 
        className="container mx-auto px-4 relative z-20 flex flex-col items-center text-center mt-8 md:mt-6 lg:mt-4"
        style={{ y, opacity, scale }}
      >
        
        {/* Logo - Elegant & Simple Fade In */}
        <div className="relative inline-flex flex-col items-center justify-center">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ 
              duration: 1, 
              delay: 0.2, 
              ease: "easeOut"
            }}
            className="relative w-[300px] md:w-[500px] lg:w-[600px] h-[100px] md:h-[180px] lg:h-[220px] mb-6 z-10 animate-[float_6s_ease-in-out_infinite]"
          >
            <Image
              src="/logos/logo-text.svg"
              alt="Alor Carita Text Typography"
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </div>

        {/* KKN Badge - Subtle Slide Up */}
        <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold tracking-widest uppercase text-xs md:text-sm px-5 py-2 rounded-full">
            KKN-PPM UGM Periode II 2026
          </span>
          <p className="text-white text-sm md:text-base font-medium max-w-md mt-2 opacity-80">
            Kelurahan Kabola, Desa Alila Timur, dan Desa Pante Deere, Kab. Alor, Nusa Tenggara Timur
          </p>
        </motion.div>

        {/* CTA - Clean & Professional Entrance */}
        <motion.div
           initial={{ y: 10, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ 
             duration: 0.8, 
             delay: 0.9,
             ease: "easeOut"
           }}
        >
          <a 
            href="#profil" 
            onClick={(e) => {
              e.preventDefault();
              // @ts-ignore
              if (window.lenis) window.lenis.scrollTo("#profil");
            }}
            className="mt-12 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-alor-cyan text-white hover:bg-alor-cyan-dark transition-all duration-300 text-sm font-semibold tracking-wide group hover:shadow-xl active:scale-95"
          >
            Mulai Menjelajah
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </motion.div>

      {/* Wavy bottom edge - narrative-styled transition */}
      <div className="absolute bottom-[-2px] -left-2 -right-2 z-30 pointer-events-none">
        <div className="relative w-full h-20 md:h-32 overflow-hidden">
          {/* Background styled wave */}
          <svg 
            viewBox="0 0 1440 100" 
            preserveAspectRatio="none" 
            className="w-full h-full relative z-10 block scale-x-[1.05]"
          >
            <path 
              d="M-10,40 C360,100 720,0 1080,60 C1260,80 1380,50 1450,40 L1450,110 L-10,110 Z" 
              fill="#f0f9f9" 
            />
          </svg>
          
          {/* The texture overlay that makes the wave match the "About" section style */}
          <div className="absolute inset-0 z-20 opacity-[0.3] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />

          {/* Topographic Background Pulses (Centered on the transition) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none z-15">
             <div className="absolute bottom-[-200px] w-full flex justify-center">
                {[1, 2].map((i) => (
                  <motion.div 
                    key={i}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 2.5, opacity: 1 }}
                    transition={{ duration: 12, repeat: Infinity, delay: i * 6, ease: "linear" }}
                    className="absolute border border-ocean-blue rounded-full w-[800px] aspect-square"
                  />
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
