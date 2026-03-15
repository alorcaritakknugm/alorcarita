"use client";

import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, Autoplay } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

import "swiper/css";
import "swiper/css/effect-cards";

const photos = [
  { id: 1, src: "/images/view-1.jpg", alt: "Pesona Maritim Alor", label: "Alam & Laut", desc: "Keindahan alam bawah laut dan pesisir Alor yang masih alami dan menakjubkan." },
  { id: 2, src: "/images/culture-1.jpg", alt: "Senyum Generasi Alor", label: "Generasi", desc: "Semangat kebersamaan dan keceriaan masyarakat lokal Alor." },
  { id: 3, src: "/images/view-2.jpg", alt: "Pantai yang Tenang", label: "Landscape", desc: "Suasana pantai yang memberikan ketenangan di ujung Nusa Tenggara." },
  { id: 4, src: "/images/culture-2.jpg", alt: "Budaya Lokal", label: "Budaya & Tradisi", desc: "Kekayaan budaya dan tradisi lokal yang terus dijaga kelestariannya." },
  { id: 5, src: "/images/dugong.jpg", alt: "Pesona Dugong", label: "Fauna Laut", desc: "Mamalia laut yang menjadi ikon pesona perairan Alor yang memukau." },
  { id: 6, src: "/images/culture-3.jpg", alt: "Karya Nyata Warga", label: "Karya Nyata", desc: "Setiap langkah bersama masyarakat adalah wujud pengabdian nyata." },
  { id: 7, src: "/images/view-4.jpg", alt: "Alam Alor yang Indah", label: "Alam Alor", desc: "Panorama alam Alor — permata tersembunyi di Timur Indonesia." },
  { id: 8, src: "/images/culture-4.jpg", alt: "Kearifan Lokal", label: "Kehidupan", desc: "Interaksi dan kehangatan yang mencerminkan harmoni kehidupan desa." },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const current = lightbox !== null ? photos[lightbox] : null;

  const prev = () => setLightbox(l => l !== null ? (l - 1 + photos.length) % photos.length : null);
  const next = () => setLightbox(l => l !== null ? (l + 1) % photos.length : null);

  return (
    <section id="galeri" className="py-16 md:py-28 bg-white relative overflow-hidden">
      {/* Diversified Background Ornament */}
      <motion.div 
        animate={{ 
          y: [0, 40, -20, 0],
          x: [0, -30, 15, 0],
          rotate: [0, 15, -10, 0]
        }}
        transition={{ 
          duration: 22, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-6 right-4 w-64 h-64 md:w-96 md:h-96 opacity-[0.04] pointer-events-none"
      >
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </motion.div>


      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-alor-cyan/10 border border-alor-cyan/15 text-alor-cyan text-xs font-medium mb-5">
            <Camera className="w-3.5 h-3.5" />
            <span>Galeri Pengabdian</span>
          </div>
          <h2 className="font-title text-4xl md:text-6xl text-ocean-blue mb-2">
            Jejak <span className="text-alor-cyan italic">Langkah</span>
          </h2>
          <p className="text-slate-400 text-sm">Klik foto untuk membuka galeri penuh.</p>
        </motion.div>

        {/* Main layout: card deck left + info right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-24">

          {/* LEFT — Swiper EffectCards */}
          <motion.div
            className="flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Swiper
              modules={[EffectCards, Autoplay]}
              effect="cards"
              grabCursor={true}
              loop={true}
              autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
              cardsEffect={{ slideShadows: false, perSlideOffset: 10, perSlideRotate: 4 }}
              className="w-[260px] md:w-[320px] lg:w-[380px]"
            >
              {photos.map((photo, idx) => (
                <SwiperSlide key={photo.id}>
                  <div 
                    className="bg-white rounded-3xl p-3 border border-slate-100 cursor-pointer group"
                    onClick={() => setLightbox(idx)}
                  >
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        priority={idx < 2}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <span className="text-[9px] font-bold uppercase tracking-widest bg-alor-cyan/80 text-white px-2.5 py-1 rounded-full">
                          {photo.label}
                        </span>
                        <p className="text-white font-title text-lg mt-1">{photo.alt}</p>
                      </div>
                      {/* Click to expand hint */}
                      <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm text-white text-[9px] px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        Klik untuk perbesar
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>

          {/* RIGHT — static photo grid thumbnail strip */}
          <motion.div
            className="relative z-10 pt-4 lg:pt-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-slate-500 text-sm mb-5 leading-relaxed">
              Deretan foto dari perjalanan pengabdian kami di Kecamatan Kabola, mengabadikan setiap momen bersama masyarakat Alor.
            </p>
            
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 auto-rows-[100px] md:auto-rows-[120px]">
              {photos.map((photo, idx) => {
                // Bento Layout Logic
                let spanClasses = "relative rounded-xl overflow-hidden group focus:outline-none";
                if (idx === 0) spanClasses += " col-span-2 row-span-2"; // Featured
                else if (idx === 3) spanClasses += " col-span-2"; // Wide
                else if (idx === 5) spanClasses += " row-span-2"; // Tall
                
                return (
                  <motion.button
                    key={photo.id}
                    onClick={() => setLightbox(idx)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={spanClasses}
                  >
                    <Image 
                      src={photo.src} 
                      alt={photo.alt} 
                      fill 
                      className={`object-cover group-hover:scale-110 transition-transform duration-700 ${idx === 0 ? 'object-bottom' : 'object-center'}`} 
                    />
                    <div className="absolute inset-0 bg-ocean-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.button>
                );
              })}
              
              {/* View all placeholder - fits naturally in the bento gap */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-xl border-2 border-dashed border-alor-cyan/30 flex items-center justify-center cursor-pointer group hover:border-alor-cyan/60 transition-colors bg-alor-cyan/5"
              >
                <div className="text-center p-2">
                   <div className="text-alor-cyan text-[10px] font-black uppercase tracking-tighter mb-0.5">Explore</div>
                   <div className="text-alor-cyan/60 text-[8px] font-medium uppercase tracking-[0.2em]">More</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-12 md:h-16">
          <path d="M0,40 C360,0 720,80 1080,40 C1260,20 1380,60 1440,40 L1440,80 L0,80 Z" fill="#FFFFFF" />
        </svg>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      <AnimatePresence>
        {lightbox !== null && current && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Close */}
            <button
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Photo */}
            <motion.div
              key={lightbox}
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative max-w-4xl max-h-[85vh] w-[90vw] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl p-3 border border-white/10 w-full overflow-hidden">
                <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden">
                  <Image src={current.src} alt={current.alt} fill className="object-cover" priority />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                  
                  {/* Internal Counter */}
                  <div className="absolute top-4 left-6 px-3 py-1.5 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-white/90 text-[10px] font-mono tracking-widest z-20">
                    {String(lightbox + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-[9px] font-bold uppercase tracking-widest bg-alor-cyan/80 text-white px-2.5 py-1 rounded-full">
                      {current.label}
                    </span>
                    <h3 className="text-white font-title text-xl md:text-3xl mt-2">{current.alt}</h3>
                    <p className="text-white/70 text-sm mt-1 max-w-2xl">{current.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Next */}
            <button
              className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
