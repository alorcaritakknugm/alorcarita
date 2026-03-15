"use client";

import { useRef, useEffect, useState } from "react";
import { Waves, Sprout, Sailboat, Store, HeartPulse, GraduationCap, Laptop, Users, Target } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

// Helper for Book Pages faces
const PageFace = ({ children, isBack = false, className = "" }: { children: React.ReactNode, isBack?: boolean, className?: string }) => (
  <div 
    className={`absolute inset-0 w-full h-full flex flex-col ${className}`}
    style={{ 
      backfaceVisibility: "hidden", 
      WebkitBackfaceVisibility: "hidden",
      transform: isBack ? "rotateY(180deg)" : "rotateY(0deg)",
      backgroundColor: className.includes('bg-') ? undefined : "#fdfbf5",
    }}
  >
    {children}
  </div>
);

export default function Pillars() {
  const pillars = [
    { id: 1, title: "Alor Maju", subtitle: "Infrastruktur", desc: "Mitigasi bencana, pengelolaan sampah berbasis masyarakat, dan penyediaan air bersih.", icon: <Waves className="w-5 h-5" />, accent: "text-sky-600", accentBg: "bg-sky-100 border-sky-200" },
    { id: 2, title: "Alor Mandiri", subtitle: "Potensi Lokal", desc: "Pengerahan sektor pertanian, ketahanan pangan, dan pelestarian budaya lokal.", icon: <Sprout className="w-5 h-5" />, accent: "text-emerald-600", accentBg: "bg-emerald-50 border-emerald-200" },
    { id: 3, title: "Alor Pesona Bahari", subtitle: "Pariwisata", desc: "Pariwisata pesisir berbasis masyarakat dan fasilitas pendukung.", icon: <Sailboat className="w-5 h-5" />, accent: "text-blue-600", accentBg: "bg-blue-50 border-blue-200" },
    { id: 4, title: "Alor Niaga", subtitle: "Ekonomi", desc: "Pengembangan UMKM lokal dan peningkatan nilai tambah produk masyarakat.", icon: <Store className="w-5 h-5" />, accent: "text-amber-600", accentBg: "bg-amber-50 border-amber-200" },
    { id: 5, title: "Alor Sehat", subtitle: "Kesehatan", desc: "Edukasi kesehatan preventif dan kesadaran hidup bersih dan sehat.", icon: <HeartPulse className="w-5 h-5" />, accent: "text-rose-600", accentBg: "bg-rose-50 border-rose-200" },
    { id: 6, title: "Alor Belajar", subtitle: "Pendidikan", desc: "Penguatan literasi, nonformal, dan pendampingan pembelajaran anak.", icon: <GraduationCap className="w-5 h-5" />, accent: "text-violet-600", accentBg: "bg-violet-50 border-violet-200" },
    { id: 7, title: "Alor Cakap Teknologi", subtitle: "Teknologi", desc: "Pelatihan teknologi untuk pemasaran digital dan sistem informasi desa.", icon: <Laptop className="w-5 h-5" />, accent: "text-indigo-600", accentBg: "bg-indigo-50 border-indigo-200" },
    { id: 8, title: "Alor Bersinergi", subtitle: "Kelembagaan", desc: "Sinergi antar lembaga desa dan kapasitas organisasi masyarakat.", icon: <Users className="w-5 h-5" />, accent: "text-teal-600", accentBg: "bg-teal-50 border-teal-200" }
  ];

  const PillarItem = ({ pillar }: { pillar: typeof pillars[0] }) => (
    <div className="flex gap-5 group items-start">
      <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${pillar.accentBg} border ${pillar.accent} transition-transform group-hover:-rotate-6 group-hover:scale-110`}>
        {pillar.icon}
      </div>
      <div>
        <h4 className="font-title text-lg text-ocean-blue group-hover:text-alor-cyan transition-colors leading-tight mb-1">{pillar.title}</h4>
        <div className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-alor-cyan/80 mb-1.5">{pillar.subtitle}</div>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed font-satoshi">{pillar.desc}</p>
      </div>
    </div>
  );

  // Desktop Scroll Animation Logic
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"] // Track progress throughout the 400vh container
  });

  // 0.0 - 0.2: Book opens (Cover flips)
  const coverRotate = useTransform(scrollYProgress, [0, 0.2], [0, -180]);
  const coverZ = useTransform(scrollYProgress, (v) => v < 0.1 ? 40 : 10);
  const coverShadow = useTransform(scrollYProgress, [0, 0.2], ["10px 0px 20px rgba(0,0,0,0.4)", "-10px 0px 20px rgba(0,0,0,0.1)"]);

  // 0.35 - 0.55: Page 1 flips
  const page1Rotate = useTransform(scrollYProgress, [0.3, 0.5], [0, -180]);
  const page1Z = useTransform(scrollYProgress, (v) => v < 0.4 ? 30 : 20);

  // 0.65 - 0.85: Page 2 flips
  const page2Rotate = useTransform(scrollYProgress, [0.6, 0.8], [0, -180]);
  const page2Z = useTransform(scrollYProgress, (v) => v < 0.7 ? 20 : 30);

  // 0.9 - 1.0: Back Cover Closes
  const backCoverRotate = useTransform(scrollYProgress, [0.93, 0.99], [0, -180]);
  const backCoverZ = useTransform(scrollYProgress, (v) => v < 0.96 ? 5 : 50);

  // Book slight X rotation effect
  const bookRotateX = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [15, 0, 0, 15]);
  const bookScale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.9, 1, 1, 0.9]);
  
  // Center book when closed (start & end), pan to 0 for open state
  const bookX = useTransform(scrollYProgress, [0, 0.2, 0.9, 1], ["-25%", "0%", "0%", "25%"]);

  return (
    <section id="pilar" className="py-20 md:py-28 bg-white relative border-t border-slate-100">
      {/* Diversified Background Ornaments */}
      <motion.div 
        animate={{ 
          y: [0, 50, -25, 0],
          x: [0, -40, 20, 0],
          rotate: [0, -15, 10, 0]
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-6 left-4 w-36 h-36 md:w-48 md:h-48 opacity-[0.06] pointer-events-none"
      >
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </motion.div>

      <div className="absolute bottom-8 right-4 w-40 h-40 md:w-52 md:h-52 opacity-[0.05] pointer-events-none animate-[spin_60s_linear_infinite_reverse]">
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </div>

      {/* UNIFIED: 3D Scrollable Book with Integrated Sticky Title (Desktop & Mobile) */}
      <div className="relative z-10 w-full">
        <div ref={containerRef} className="h-[500vh] w-full relative">
          <div className="sticky top-0 h-[100vh] w-full flex flex-col items-center justify-center pointer-events-none pb-12" style={{ perspective: "3000px" }}>
            
            <motion.div 
              className="text-center mb-6 md:mb-8 w-full max-w-6xl px-6 md:px-12 pointer-events-auto"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-alor-cyan/10 text-alor-cyan font-medium text-[10px] md:text-xs mb-3 md:mb-4 border border-alor-cyan/15 mx-auto">
                <Target className="w-3 md:w-3.5 h-3 md:h-3.5" />
                <span>Program Kerja Utama</span>
              </div>
              <h2 className="font-title text-4xl md:text-6xl text-ocean-blue mb-2 md:mb-4">
                8 Pilar <span className="text-alor-cyan italic">Pembangunan</span>
              </h2>
              <p className="hidden sm:block text-slate-500 text-sm xl:text-base max-w-xl mx-auto">
                Fokus program kerja kami yang dirancang dengan pendekatan partisipatif dan kolaboratif untuk mendukung desa yang inklusif.
              </p>
            </motion.div>

            <motion.div 
              className="relative w-[345px] xs:w-[385px] sm:w-[600px] md:w-[850px] xl:w-[960px] h-[580px] xs:h-[620px] sm:h-[650px] md:h-[650px] xl:h-[720px] pointer-events-auto"
              style={{ 
                transformStyle: "preserve-3d",
                rotateX: bookRotateX,
                scale: bookScale,
                x: bookX
              }}
            >
              {/* Book Spine Center line / Crease (Fades in/out) */}
              <motion.div 
                className="absolute top-0 bottom-0 left-1/2 w-3 md:w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/20 to-transparent z-[1] pointer-events-none"
                style={{ opacity: useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]) }}
              />

              {/* --- BACK COVER (CLOSING) --- */}
              <motion.div 
                className="absolute top-0 right-0 w-1/2 h-full origin-left bg-[#8B5A2B] rounded-r-xl border-[2px] md:border-[4px] border-l-0 border-[#5c3a1a] shadow-2xl"
                style={{ rotateY: backCoverRotate, zIndex: backCoverZ, transformStyle: "preserve-3d" }}
              >
                <PageFace isBack={false} className="bg-[#e8decb] rounded-r-xl shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')] opacity-20 pointer-events-none" />
                   <div className="h-full flex flex-col items-center justify-center opacity-[0.05]">
                      <Image src="/logos/logo-text.svg" alt="Pattern" width={250} height={250} className="grayscale" />
                   </div>
                </PageFace>
                <PageFace isBack={true} className="bg-[#5c3a1a] rounded-l-xl overflow-hidden shadow-[inset_0_0_50px_rgba(0,0,0,0.6)]">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather-3.png')] opacity-30 mix-blend-multiply pointer-events-none" />
                  <div className="absolute inset-1 md:inset-2 border md:border-2 border-[#d4c3ab]/30 rounded-lg pointer-events-none" />
                  <div className="flex flex-col items-center justify-center h-full text-center p-4 md:p-12">
                     <Image src="/logos/logo-text.svg" alt="Logo" width={90} height={90} className="md:w-[150px]" />
                     <div className="mt-4 md:mt-8 border-t border-[#d4c3ab]/30 pt-4 md:pt-8 w-full">
                        <p className="font-serif text-[#d4c3ab] text-[8px] md:text-xs tracking-widest ">Segera Menyapa</p>
                     </div>
                  </div>
                </PageFace>
              </motion.div>

              {/* --- PAGE 2 (PILLAR 5-8) --- */}
              <motion.div 
                className="absolute top-1 md:top-2 bottom-1 md:bottom-2 right-1 md:right-2 w-[calc(50%-2px)] md:w-[calc(50%-8px)] origin-left"
                style={{ rotateY: page2Rotate, zIndex: page2Z, transformStyle: "preserve-3d" }}
              >
                <PageFace isBack={false} className="rounded-r-sm md:rounded-r-md border-y border-r border-[#d4c3ab] shadow-[-5px_0_15px_rgba(0,0,0,0.05)]">
                  <div className="px-2.5 py-6 md:px-8 md:py-8 xl:px-12 xl:py-10 flex flex-col h-full bg-[linear-gradient(270deg,transparent_90%,rgba(0,0,0,0.03)_100%)]">
                    <h3 className="font-title text-[10px] md:text-[1.4rem] xl:text-3xl text-[#8B5A2B] mb-4 md:mb-5 xl:mb-6 pb-2 md:pb-3 text-center border-b md:border-b-[3px] border-double border-[#d4c3ab]">
                      Bab II: Pembangunan Manusia
                    </h3>
                    <div className="flex flex-col gap-4 md:gap-5 xl:gap-6 mt-1 scale-[0.78] sm:scale-100 origin-top-left">
                      <PillarItem pillar={pillars[4]} />
                      <PillarItem pillar={pillars[5]} />
                    </div>
                    <div className="mt-auto text-right text-[8px] md:text-xs font-serif text-[#d4c3ab]">Halaman 3</div>
                  </div>
                </PageFace>
                <PageFace isBack={true} className="rounded-l-sm md:rounded-l-md border-y border-l border-[#d4c3ab] shadow-[5px_0_15px_rgba(0,0,0,0.05)]">
                  <div className="px-2.5 py-6 md:px-8 md:py-8 xl:px-12 xl:py-10 flex flex-col h-full bg-[linear-gradient(90deg,transparent_90%,rgba(0,0,0,0.03)_100%)]">
                    <div className="flex flex-col gap-4 md:gap-5 xl:gap-6 mt-10 md:mt-14 xl:mt-20 scale-[0.78] sm:scale-100 origin-top-left">
                      <PillarItem pillar={pillars[6]} />
                      <PillarItem pillar={pillars[7]} />
                    </div>
                    <div className="mt-auto pt-4 text-center font-serif text-[#8B5A2B] italic text-[10px] md:text-base">"Membangun Alor"</div>
                    <div className="mt-auto text-left text-[8px] md:text-xs font-serif text-[#d4c3ab]">Halaman 4</div>
                  </div>
                </PageFace>
              </motion.div>

              {/* --- PAGE 1 (PILLAR 1-4) --- */}
              <motion.div 
                className="absolute top-1 md:top-2 bottom-1 md:bottom-2 right-1 md:right-2 w-[calc(50%-2px)] md:w-[calc(50%-8px)] origin-left"
                style={{ rotateY: page1Rotate, zIndex: page1Z, transformStyle: "preserve-3d" }}
              >
                <PageFace isBack={false} className="rounded-r-sm md:rounded-r-md border-y border-r border-[#d4c3ab] shadow-[-5px_0_15px_rgba(0,0,0,0.1)]">
                  <div className="px-2.5 py-6 md:px-8 md:py-8 xl:px-12 xl:py-10 flex flex-col h-full bg-[linear-gradient(270deg,transparent_90%,rgba(0,0,0,0.03)_100%)]">
                    <h3 className="font-title text-[10px] md:text-[1.4rem] xl:text-3xl text-[#8B5A2B] mb-4 md:mb-5 xl:mb-6 pb-2 md:pb-3 text-center border-b md:border-b-[3px] border-double border-[#d4c3ab]">
                      Bab I: Fondasi & Potensi
                    </h3>
                    <div className="flex flex-col gap-4 md:gap-5 xl:gap-6 mt-1 scale-[0.78] sm:scale-100 origin-top-left">
                      <PillarItem pillar={pillars[0]} />
                      <PillarItem pillar={pillars[1]} />
                    </div>
                    <div className="mt-auto text-right text-[8px] md:text-xs font-serif text-[#d4c3ab]">Halaman 1</div>
                  </div>
                </PageFace>
                <PageFace isBack={true} className="rounded-l-sm md:rounded-l-md border-y border-l border-[#d4c3ab] shadow-[5px_0_15px_rgba(0,0,0,0.05)]">
                  <div className="px-2.5 py-6 md:px-8 md:py-8 xl:px-12 xl:py-10 flex flex-col h-full bg-[linear-gradient(90deg,transparent_90%,rgba(0,0,0,0.03)_100%)]">
                    <div className="flex flex-col gap-4 md:gap-5 xl:gap-6 mt-10 md:mt-14 xl:mt-20 scale-[0.78] sm:scale-100 origin-top-left">
                      <PillarItem pillar={pillars[2]} />
                      <PillarItem pillar={pillars[3]} />
                    </div>
                    <div className="mt-auto text-left text-[8px] md:text-xs font-serif text-[#d4c3ab]">Halaman 2</div>
                  </div>
                </PageFace>
              </motion.div>

              {/* --- FRONT COVER --- */}
              <motion.div 
                className="absolute top-0 right-0 w-1/2 h-full origin-left bg-[#8B5A2B] rounded-r-xl border-[2px] md:border-[4px] border-l-0 border-[#5c3a1a]"
                style={{ rotateY: coverRotate, zIndex: coverZ, transformStyle: "preserve-3d", boxShadow: coverShadow }}
              >
                <PageFace isBack={false} className="bg-[#5c3a1a] rounded-r-xl overflow-hidden shadow-[inset_0_0_50px_rgba(0,0,0,0.6)]">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/leather-3.png')] opacity-30 mix-blend-multiply pointer-events-none" />
                  <div className="absolute inset-1 md:inset-2 border md:border-2 border-[#d4c3ab]/30 rounded-lg pointer-events-none shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
                  <div className="absolute inset-2 md:inset-4 border border-[#d4c3ab]/20 rounded pointer-events-none" />
                  <div className="flex flex-col items-center h-full px-4 md:px-12 py-6 md:py-10 text-center relative z-10 bg-[linear-gradient(270deg,transparent_90%,rgba(0,0,0,0.4)_100%)]">
                    <div className="absolute top-4 md:top-6 left-0 right-0 flex justify-center">
                      <Image src="/logos/logo-header.svg" alt="Alor Header" width={80} height={25} className="md:w-[100px] md:h-[35px]" />
                    </div>
                    <div className="flex flex-col items-center flex-grow justify-center mt-2 md:mt-4">
                      <div className="mb-4 md:mb-6 opacity-100">
                        <Image src="/logos/logo-text.svg" alt="Alor Carita Text" width={110} height={110} className="md:w-[190px] md:h-[190px] max-h-24 md:max-h-32 object-contain" />
                      </div>
                      <div className="py-1 md:py-2 w-full mx-auto">
                         <h2 className="text-xl md:text-3xl xl:text-4xl font-title text-white leading-tight">
                           8 Pilar<br className="md:hidden" /> Pembangunan
                         </h2>
                      </div>
                    </div>
                    <div className="absolute bottom-6 md:bottom-10 left-0 right-0">
                      <p className="font-sans font-medium text-[#d4c3ab] text-[6px] md:text-[10px] tracking-widest leading-relaxed">
                        KKN-PPM UGM 2026 <br />
                        Kec. Kabola, Kab. Alor, Nusa Tenggara Timur
                      </p>
                    </div>
                  </div>
                </PageFace>
                <PageFace isBack={true} className="bg-[#e8decb] rounded-l-xl border-l-0 border-r-[2px] md:border-r-[4px] border-[#5c3a1a] shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')] opacity-20 pointer-events-none" />
                   <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_80%,rgba(0,0,0,0.15)_100%)] pointer-events-none" />
                   <div className="h-full flex flex-col items-center justify-center opacity-[0.05]">
                      <Image src="/logos/logo-text.svg" alt="Pattern" width={150} height={150} className="md:w-[250px] grayscale" />
                   </div>
                </PageFace>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
