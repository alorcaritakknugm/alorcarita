"use client";

import { ArrowRight, Signal, Globe, BookOpen, ShoppingBag, Heart, Navigation2, Compass, Palmtree } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useState, useRef } from "react";

export default function CTA() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const sx = useSpring(mouseX, springConfig);
  const sy = useSpring(mouseY, springConfig);

  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="py-24 md:py-40 relative overflow-hidden bg-[#f0f9f9]"
    >
      {/* Narrative Background Layers */}
      <div className="absolute inset-0 opacity-[0.3] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />

      {/* Diversified Background Ornaments (consistent with other sections) */}
      <motion.div 
        animate={{ 
          y: [0, -70, 35, 0],
          x: [0, 50, -25, 0],
          rotate: [0, 25, -15, 0]
        }}
        transition={{ 
          duration: 18, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-12 right-12 w-44 h-44 md:w-64 md:h-64 opacity-[0.06] pointer-events-none"
      >
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </motion.div>

      <div className="absolute bottom-12 left-12 w-32 h-32 md:w-48 md:h-48 opacity-[0.05] pointer-events-none animate-[spin_120s_linear_infinite_reverse]">
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </div>

      {/* Narrative Topographic Pulses */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
         {[1, 2, 3].map((i) => (
           <motion.div 
            key={i}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 2, opacity: 1 }}
            transition={{ duration: 10, repeat: Infinity, delay: i * 3, ease: "linear" }}
            className="absolute border-2 border-ocean-blue rounded-full w-[800px] aspect-square"
           />
         ))}
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* LEFT: THE NAVIGATOR'S COMPASS (Maritime Discovery + Digital Progress) */}
          <div className="w-full lg:w-1/2 perspective-[1500px]">
            <motion.div 
              style={{ rotateX, rotateY }}
              className="relative w-full aspect-square max-w-[500px] mx-auto"
            >
              {/* Compass Floor Shadow */}
              <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-[60%] h-[10%] bg-ocean-blue/10 blur-3xl rounded-full" />
              
              {/* COMPASS SVG */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <svg viewBox="0 0 400 400" className="w-[90%] h-[90%] drop-shadow-2xl overflow-visible">
                    {/* Outer Decorative Ring */}
                    <circle cx="200" cy="200" r="160" fill="none" stroke="#D4AF37" strokeWidth="2" strokeDasharray="4 8" className="opacity-40" />
                    
                    {/* Main Brass Body */}
                    <circle cx="200" cy="200" r="140" fill="#F4EBD0" stroke="#8B5E3C" strokeWidth="8" />
                    <circle cx="200" cy="200" r="130" fill="none" stroke="#8B5E3C" strokeWidth="1" className="opacity-30" />
                    
                    {/* Cardinal Markings */}
                    <g fill="#5D4037" fontSize="20" fontWeight="bold" fontFamily="serif" className="opacity-60">
                       <text x="189" y="95">N</text>
                       <text x="310" y="208">E</text>
                       <text x="192" y="320">S</text>
                       <text x="75" y="208">W</text>
                    </g>

                    {/* Degree Markings */}
                    {[...Array(72)].map((_, i) => (
                      <line 
                        key={i}
                        x1="200" y1="70" x2="200" y2={i % 9 === 0 ? "85" : "78"} 
                        stroke="#8B5E3C" 
                        strokeWidth={i % 9 === 0 ? "3" : "1"}
                        transform={`rotate(${i * 5} 200 200)`}
                        className="opacity-40"
                      />
                    ))}

                    {/* Rose Petals (Large) */}
                    <path d="M 200 85 L 212 200 L 200 200 Z" fill="#8B5E3C" />
                    <path d="M 200 85 L 188 200 L 200 200 Z" fill="#5D4037" />
                    <path d="M 200 315 L 212 200 L 200 200 Z" fill="#8B5E3C" />
                    <path d="M 200 315 L 188 200 L 200 200 Z" fill="#5D4037" />
                    <path d="M 315 200 L 200 188 L 200 200 Z" fill="#8B5E3C" />
                    <path d="M 315 200 L 200 212 L 200 200 Z" fill="#5D4037" />
                    <path d="M 85 200 L 200 188 L 200 200 Z" fill="#8B5E3C" />
                    <path d="M 85 200 L 200 212 L 200 200 Z" fill="#5D4037" />

                    {/* THE DIGITAL NEEDLE */}
                    <motion.g 
                      animate={{ rotate: [45, 47, 43, 45], scale: [1, 1.02, 1] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      style={{ originX: "200px", originY: "200px" }}
                    >
                       {/* NORTH TIP (Digital Blue) - Split for 3D effect */}
                       <path d="M 200 70 L 200 200 L 185 200 Z" fill="#0077B6" />
                       <path d="M 200 70 L 215 200 L 200 200 Z" fill="#00A9E0" />
                       
                       {/* SOUTH TIP (Bronze/Classic) - Split for 3D effect */}
                       <path d="M 200 330 L 200 200 L 185 200 Z" fill="#5D4037" className="opacity-40" />
                       <path d="M 200 330 L 215 200 L 200 200 Z" fill="#8B5E3C" className="opacity-40" />

                       {/* Glowing Point at Tip */}
                       <circle cx="200" cy="70" r="4" fill="#00F5FF" className="blur-[2px]" />
                       
                       {/* Center Pivot */}
                       <circle cx="200" cy="200" r="10" fill="#F4EBD0" stroke="#8B5E3C" strokeWidth="2" />
                       <circle cx="200" cy="200" r="3" fill="#003566" />
                    </motion.g>
                 </svg>
              </div>

              {/* FLOATING NAVIGATIONAL POI CARDS */}
              {[
                { icon: <Heart className="w-5 h-5" />, pos: { top: "15%", left: "15%" }, label: "Health Hub" },
                { icon: <BookOpen className="w-5 h-5" />, pos: { top: "25%", left: "75%" }, label: "Education" },
                { icon: <ShoppingBag className="w-5 h-5" />, pos: { top: "65%", left: "20%" }, label: "Economy" },
                { icon: <Palmtree className="w-5 h-5" />, pos: { top: "70%", left: "80%" }, label: "Tourism" }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5 + idx, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white shadow-lg flex flex-col items-center gap-1 z-20"
                  style={{ top: item.pos.top, left: item.pos.left }}
                >
                  <div className="w-9 h-9 bg-alor-cyan/15 rounded-xl flex items-center justify-center text-ocean-blue">
                    {item.icon}
                  </div>
                  <span className="text-[9px] font-bold text-ocean-blue/50 uppercase tracking-tighter">{item.label}</span>
                </motion.div>
              ))}

              {/* Subtle Hub Glowing Dot (Where needle points) */}
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-[22%] right-[22%] w-4 h-4 rounded-full bg-alor-cyan blur-sm"
              />

              {/* Mascot Ghost */}
              <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 opacity-[0.03] pointer-events-none">
                <Image src="/images/dugong.jpg" alt="" fill className="object-contain" />
              </div>
            </motion.div>
          </div>

          {/* RIGHT: CONTENT (Narrative Alignment) */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-ocean-blue/5 text-ocean-blue/60 font-mono text-[10px] uppercase tracking-[0.3em] mb-6 border border-ocean-blue/10 rounded-full">
                <Compass className="w-3 h-3 text-alor-cyan" /> Menavigasi Masa Depan
              </div>
              
              <h2 className="font-title text-5xl md:text-7xl text-ocean-blue leading-[1.1] mb-6">
                Kabola <br /> <span className="text-alor-cyan italic">Digital Hub</span>
              </h2>
              
              <p className="text-slate-600 font-satoshi text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                Sejarah Alor adalah sejarah para penjelajah. Kini, kita membentangkan layar menuju samudra digital, menciptakan kompas keadilan dan kemajuan bagi seluruh masyarakat Kabola.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3.5 bg-alor-cyan text-white rounded-full font-bold text-sm shadow-lg shadow-alor-cyan/20 transition-all flex items-center gap-3"
                >
                  <span>Kabola Digital Hub</span>
                  <span className="px-2 py-0.5 bg-white/20 text-white text-[9px] rounded-full font-black uppercase tracking-tighter">Soon</span>
                </motion.button>

                <motion.a 
                  whileHover={{ x: 5 }}
                  href="#pilar" 
                  onClick={(e) => {
                    e.preventDefault();
                    // @ts-ignore
                    if (window.lenis) window.lenis.scrollTo("#pilar");
                  }}
                  className="text-ocean-blue font-bold text-sm transition-all flex items-center gap-2 group underline-offset-4 hover:underline"
                >
                  Ikuti Jejak Kami
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </div>

              {/* Stats / Final Summary */}
              <div className="mt-16 flex items-center justify-center lg:justify-start gap-12">
                 <div className="text-center lg:text-left">
                    <div className="text-slate-400 font-mono text-[9px] uppercase tracking-[0.3em] mb-1">Navigation Mode</div>
                    <div className="text-xl font-title text-ocean-blue tracking-wider uppercase">Future-Proof</div>
                 </div>
                 <div className="w-px h-10 bg-ocean-blue/10" />
                 <div className="text-center lg:text-left">
                    <div className="text-slate-400 font-mono text-[9px] uppercase tracking-[0.3em] mb-1">Status Proyek</div>
                    <div className="text-xl font-title text-alor-cyan tracking-wider uppercase">Integrated</div>
                 </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Narrative Mouse Glow (Soft Blue) */}
      <motion.div 
        className="fixed top-0 left-0 w-[500px] h-[500px] bg-alor-cyan/10 rounded-full blur-[120px] pointer-events-none z-0 hidden lg:block"
        animate={{ 
          x: mousePos.x - 250, 
          y: mousePos.y - 250 
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200 }}
      />
    </section>
  );
}
