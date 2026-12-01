"use client";

import { Compass, Pin } from "lucide-react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

export default function TeamProfile() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="profil" className="py-24 md:py-40 bg-[#f0f9f9] relative overflow-hidden">
      {/* Narrative Background Layers */}
      <div className="absolute inset-0 opacity-[0.3] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />

      {/* Diversified Background Ornaments (Stamped Seal & Floating Relic) */}
      <motion.div 
        animate={{ 
          x: [0, 40, -20, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.15, 0.95, 1],
          rotate: [0, 15, -10, 0]
        }}
        transition={{ 
          duration: 18, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-12 right-12 w-44 h-44 md:w-72 md:h-72 opacity-[0.06] pointer-events-none"
      >
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </motion.div>

      <div className="absolute bottom-12 left-12 w-40 h-40 md:w-64 md:h-64 opacity-[0.05] pointer-events-none animate-[spin_100s_linear_infinite_reverse]">
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </div>

      {/* Topographic Background Pulses */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none">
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
      
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        
        {/* SECTION HEADER (Minimalist Badge) - Soft Entrance */}
        <motion.div 
          className="text-center lg:text-left mb-20"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-ocean-blue/5 text-ocean-blue/60 font-mono text-[10px] uppercase tracking-[0.3em] mb-6 border border-ocean-blue/10 rounded-full">
            <Compass className="w-3 h-3 text-alor-cyan" /> Catatan Ekspedisi
          </div>
          <h2 className="font-title text-4xl md:text-6xl text-ocean-blue leading-tight">
            Tentang <span className="text-alor-cyan italic">Alor Carita</span>
          </h2>
        </motion.div>

        {/* EXPEDITION LOG LAYOUT (Asymmetric Scrapbook) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          
          {/* LEFT: PHOTO SCALED & LAYERED (Polaroid Aesthetic) */}
          <div className="lg:col-span-5 relative h-[500px] md:h-[600px]">
            {/* Primary Polaroid View */}
            <motion.div 
              initial={{ opacity: 0, x: -20, rotate: -3 }}
              whileInView={{ opacity: 1, x: 0, rotate: -3 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-0 left-0 w-[85%] z-20"
            >
              <div className="bg-white p-4 pb-16 rounded shadow-2xl shadow-ocean-blue/20 border border-slate-100 relative group">
                 <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-4">
                    <Image src="/images/view-3.jpg" alt="Pemandangan alam Alor, lokasi kegiatan KKN" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')] pointer-events-none" />
                 </div>
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full text-center">
                    <span className="font-title text-ocean-blue/40 text-lg uppercase tracking-widest">Mission Field #05</span>
                 </div>
                  {/* Glassy Tape Detail - Realistic Overflow & Frosting */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-32 h-10 bg-white/30 backdrop-blur-md border border-white/40 -rotate-2 z-30 shadow-sm" />
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-32 h-10 bg-white/10 pointer-events-none rotate-1 z-30 mix-blend-overlay" />
              </div>
            </motion.div>

            {/* Secondary Sketch/Photo Underneath */}
            <motion.div 
               initial={{ opacity: 0, x: 20, rotate: 8 }}
               whileInView={{ opacity: 0.6, x: 0, rotate: 8 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
               className="absolute bottom-10 right-0 w-[70%] z-10"
            >
              <div className="bg-[#eee6d3] p-3 rounded shadow-xl border border-ocean-blue/5 relative">
                 {/* Secondary Glassy Tape */}
                 <div className="absolute -top-4 right-4 w-20 h-8 bg-white/20 backdrop-blur-[4px] border border-white/30 rotate-12 z-20" />
                 <div className="relative aspect-square opacity-40 grayscale contrast-125">
                    <Image src="/images/view-2.jpg" alt="Pemandangan alam Alor" fill className="object-cover" />
                 </div>
              </div>
            </motion.div>

            {/* Floating Dugong Badge (The Signature Seal) */}
            <motion.div 
               initial={{ scale: 0.8, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
               className="absolute bottom-4 -right-0 z-30 bg-ocean-blue p-2 rounded-full border-2 border-white shadow-lg group hover:scale-110 transition-transform"
            >
               <div className="w-7 h-7 relative">
                  <Image src="/images/dugong-white.png" alt="Maskot dugong Alor Carita" fill className="object-contain invert brightness-0 grayscale-0" />
               </div>
               <div className="absolute -top-1 -right-1 bg-alor-cyan text-white p-1 rounded-full shadow-sm">
                  <Pin className="w-2.5 h-2.5" />
               </div>
            </motion.div>
          </div>

          {/* RIGHT: THE FIELD DOCUMENT (Parchment Texture) */}
          <div className="lg:col-span-7">
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative p-8 md:p-14 bg-[#fdfaf2] shadow-[20px_30px_60px_rgba(0,0,0,0.06)] border border-ocean-blue/5 rotate-1"
              style={{ 
                clipPath: "polygon(0% 1.5%, 99% 0%, 100% 98.5%, 1% 100%)",
                borderRadius: "4px"
              }}
            >
              {/* Paper Texture Overlay */}
              <div className="absolute inset-0 opacity-40 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]" />
              
              {/* Field Stamp Detail */}
              <div className="absolute top-8 right-8 w-24 h-24 border-4 border-alor-cyan/10 rounded-full flex items-center justify-center -rotate-12 pointer-events-none">
                 <span className="font-title text-[10px] text-alor-cyan/20 text-center uppercase leading-tight font-black">Verified Mission<br/>UGM 2026</span>
              </div>

              <motion.div variants={itemVariants} className="mb-8 relative z-10">
                <span className="inline-block text-alor-cyan font-bold text-[10px] uppercase tracking-[0.3em] mb-4">Profil Misi: Alor Carita</span>
                <p className="text-ocean-blue text-base md:text-lg font-satoshi leading-relaxed text-justify italic opacity-85 decoration-alor-cyan/20 underline-offset-8">
                  &ldquo;Tim KKN-PPM Alor Carita merupakan wujud nyata komitmen pengabdian Universitas Gadjah Mada untuk mengurai narasi potensi lokal yang belum tersentuh di jantung Alor.&rdquo;
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-6 relative z-10">
                 <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify font-satoshi">
                   Sejak Periode II Tahun 2026, kami menjejakkan kaki di <span className="font-bold text-ocean-blue border-b-2 border-alor-cyan/30 pb-0.5">Kelurahan Kabola, Desa Alila Timur, dan Desa Pante Deere</span>. Fokus kami sederhana namun mendalam: mendengarkan cerita masyarakat dan mentransformasikannya menjadi kekuatan ekonomi dan pelayanan digital yang mandiri.
                 </p>
                 <p className="text-slate-600 text-sm md:text-base leading-relaxed text-justify font-satoshi opacity-90">
                   Melalui kolaborasi lintas ilmu, kami berupaya memastikan setiap langkah pengabdian memberikan dampak nyata yang berkelanjutan bagi kemajuan ekosistem digital dan kearifan lokal di wilayah Alor.
                 </p>
              </motion.div>

              <div className="mt-12 flex justify-end">
                 <div className="flex items-center gap-4 text-ocean-blue/20">
                    <span className="font-mono text-[10px] tracking-widest uppercase">Archive Ref: AC-001/2026</span>
                    <div className="w-12 h-px bg-current" />
                 </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
