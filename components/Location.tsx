"use client";

import { MapPin, Anchor, Compass, Navigation, Map, Search, ChevronRight, Wind, Ship, TentIcon, Trees, MousePointer2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const locations = [
  {
    id: "kabola",
    title: "Kelurahan Kabola",
    subtitle: "Pusat Kecamatan",
    coords: "8°11'48\"S 124°31'27\"E",
    desc: "Sebagai pusat detak nadi administrasi, Kabola merajut harmoni antara birokrasi dan pesisir. Di sinilah seluruh strategi pengabdian di Kecamatan Kabola bermula.",
    icon: <MapPin className="w-5 h-5" />,
    color: "#00A9E0",
    highlights: ["Pusat Administrasi", "Akses Pesisir Strategis", "Zona Koordinasi Utama"],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45000!2d124.5244!3d-8.1969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2cda292cce1d7f6f%3A0xe5f8db97a8a25c64!2sKabola%2C%20Alor%20Regency%2C%20East%20Nusa%20Tenggara!5e0!3m2!1sen!2sid&4v1",
    pinPos: { top: "40%", left: "45%" },
    scenery: { ship: { t: "45%", l: "30%" }, tent: { t: "85%", l: "70%" }, tree: { t: "15%", l: "15%" } }
  },
  {
    id: "alila",
    title: "Desa Alila Timur",
    subtitle: "Mutiara Bahari",
    coords: "8°10'48\"S 124°33'00\"E",
    desc: "Alila Timur adalah beranda maritim yang mempesona, di mana kristal air laut dan ekosistem terumbu karang hidup berdampingan dalam kemurnian alam Alor.",
    icon: <Anchor className="w-5 h-5" />,
    color: "#2563EB",
    highlights: ["Konservasi Bahari", "Terumbu Karang Alami", "Kelompok Nelayan Aktif"],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45000!2d124.5500!3d-8.1800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2cda29!2sAlila%20Timur%2C%20Alor!5e0!3m2!1sen!2sid&4v1",
    pinPos: { top: "20%", left: "75%" },
    scenery: { ship: { t: "25%", l: "60%" }, tent: { t: "85%", l: "20%" }, tree: { t: "60%", l: "90%" } }
  },
  {
    id: "pantedeere",
    title: "Desa Pante Deere",
    subtitle: "Harmoni Tradisi",
    coords: "8°12'36\"S 124°30'36\"E",
    desc: "Menjaga warisan di garis pantai, Pante Deere adalah potret ketangguhan masyarakat dalam mengelola potensi pertanian dan kearifan lokal yang tak lekang waktu.",
    icon: <Wind className="w-5 h-5" />,
    color: "#059669",
    highlights: ["Kearifan Budaya", "Pertanian Pesisir", "Inovasi Tradisi"],
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45000!2d124.5100!3d-8.2100!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2cda28!2sPante%20Deere%2C%20Alor!5e0!3m2!1sen!2sid&4v1",
    pinPos: { top: "80%", left: "20%" },
    scenery: { ship: { t: "70%", l: "35%" }, tent: { t: "20%", l: "85%" }, tree: { t: "85%", l: "90%" } }
  },
];

export default function Location() {
  const [active, setActive] = useState(locations[0]);

  return (
    <section 
      id="lokasi" 
      className="py-24 md:py-32 bg-[#f0f9f9] relative overflow-hidden flex items-center justify-center"
    >
      {/* Diversified Background Ornaments (consistent with other sections) */}
      <motion.div 
        animate={{ 
          y: [0, -60, 30, 0],
          x: [0, 40, -20, 0],
          rotate: [0, 20, -10, 0]
        }}
        transition={{ 
          duration: 16, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute top-12 right-6 w-32 h-32 md:w-56 md:h-56 opacity-[0.06] pointer-events-none"
      >
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </motion.div>

      <div className="absolute bottom-12 left-6 w-28 h-28 md:w-48 md:h-48 opacity-[0.05] pointer-events-none animate-[spin_80s_linear_infinite_reverse]">
        <Image src="/ornaments/ornament-cyan.svg" alt="" fill className="object-contain" />
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        
        {/* Title Section */}
        <motion.div
           initial={{ opacity: 0, y: 15 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-ocean-blue/5 text-ocean-blue/80 font-mono text-[10px] uppercase tracking-widest mb-4 border border-ocean-blue/10 rounded-full">
            <Compass className="w-3 h-3" /> Navigation Records
          </div>
          <h2 className="font-title text-3xl md:text-5xl text-ocean-blue leading-tight mb-4">
             Kepingan Surga di <span className="text-alor-cyan italic text-4xl md:text-6xl">Timur Nusa Tenggara</span>
          </h2>
          <p className="text-slate-600 font-satoshi text-sm md:text-base max-w-2xl mx-auto">
             Ikuti jejak langkah pengabdian kami melalui peta penjelajahan di Kecamatan Kabola.
          </p>
        </motion.div>

        {/* THE DISCOVERER'S FOLIO */}
        <div className="relative">
          {/* Folio Outer Case (Leather Feel) */}
          <div className="absolute -inset-4 md:-inset-8 bg-ocean-blue shadow-[0_40px_100px_rgba(0,18,43,0.3)] rounded-[2rem] md:rounded-[3rem] overflow-hidden">
             {/* Leather Texture Overlay */}
             <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]" />
             <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
          </div>

          {/* Folio Inside (Parchment Paper) */}
          <div className="relative bg-[#eee6d3] rounded-2xl md:rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[inset_0_0_80px_rgba(0,0,0,0.1)]">
            
            {/* LEFT: Illustrated Map Page (Unobstructed) */}
            <div className="relative border-b lg:border-b-0 lg:border-r border-ocean-blue/10 p-6 md:p-12 min-h-[400px] md:min-h-[550px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/gray-paper.png')] pointer-events-none" />
              
              {/* Illustrated Map Area */}
              <div className="relative w-full aspect-square md:aspect-[4/3] flex items-center justify-center">
                
                {/* Shoreline SVG Decorative */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.1]" viewBox="0 0 400 300">
                   <path d="M 50 150 Q 100 50 200 150 T 350 150" fill="none" stroke="#003566" strokeWidth="4" strokeDasharray="10 10" />
                   <path d="M 0 250 Q 100 200 200 280 T 400 240" fill="none" stroke="#003566" strokeWidth="1" strokeOpacity="0.5" />
                </svg>

                {/* SCATTERED DYNAMIC ILLUSTRATIONS */}
                <motion.div 
                   animate={{ 
                      top: active.scenery.ship.t, 
                      left: active.scenery.ship.l,
                      rotate: [0, 5, 0] 
                   }}
                   transition={{ type: "spring", stiffness: 30, damping: 10, rotate: { duration: 6, repeat: Infinity } }}
                   className="absolute z-[20] opacity-30 pointer-events-none drop-shadow-md"
                >
                   <Ship className="w-14 h-14 text-ocean-blue" />
                </motion.div>
                
                <motion.div 
                   animate={{ top: active.scenery.tent.t, left: active.scenery.tent.l }}
                   transition={{ type: "spring", stiffness: 30, damping: 10 }}
                   className="absolute z-[20] opacity-30 pointer-events-none rotate-12 drop-shadow-md"
                >
                   <TentIcon className="w-12 h-12 text-ocean-blue" />
                </motion.div>

                <motion.div 
                   animate={{ top: active.scenery.tree.t, left: active.scenery.tree.l }}
                   transition={{ type: "spring", stiffness: 30, damping: 10 }}
                   className="absolute z-[20] opacity-30 pointer-events-none drop-shadow-md"
                >
                   <Trees className="w-10 h-10 text-ocean-blue" />
                </motion.div>

                {/* THE PINS (Active-Only Focus) */}
                {locations.map((loc) => (
                  <motion.button
                    key={loc.id}
                    onClick={() => setActive(loc)}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 p-6 transition-all duration-300 ${active.id === loc.id ? 'z-[50]' : 'z-[30]'}`}
                    style={{ top: loc.pinPos.top, left: loc.pinPos.left }}
                    whileHover={{ scale: 1.15 }}
                  >
                     <div className={`relative w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-500 border-2 ${
                       active.id === loc.id 
                       ? 'bg-ocean-blue text-alor-cyan border-alor-cyan scale-125' 
                       : 'bg-white text-slate-400 border-slate-100 hover:border-ocean-blue/30'
                     }`}>
                        {active.id === loc.id ? <Navigation className="w-7 h-7 animate-pulse" /> : loc.icon}
                        
                        {/* Callout Label (Exclusive to Active Pin - Positioned Above) */}
                        <AnimatePresence>
                          {active.id === loc.id && (
                            <motion.div 
                               initial={{ opacity: 0, y: 10, scale: 0.9 }}
                               animate={{ opacity: 1, y: 0, scale: 1 }}
                               exit={{ opacity: 0, y: 10, scale: 0.9 }}
                               className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-ocean-blue text-white text-[9px] font-mono font-bold uppercase tracking-widest shadow-2xl border border-white/20 z-[80]"
                            >
                               {loc.title}
                               {/* Connecting Line (Callout) */}
                               <div className="absolute top-full left-1/2 -translate-x-1/2 w-[2px] h-3 bg-gradient-to-b from-ocean-blue to-transparent" />
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Selection Ripple */}
                        {active.id === loc.id && (
                          <motion.div 
                            initial={{ scale: 0.8, opacity: 1 }}
                            animate={{ scale: 1.8, opacity: 0 }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="absolute inset-0 rounded-full border-2 border-alor-cyan pointer-events-none"
                          />
                        )}
                     </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* RIGHT: Insight Spread Page (Large Window) */}
            <div className="relative p-8 md:p-12 bg-[#fcf9f2] flex flex-col min-h-[400px] md:min-h-[550px]">
              <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div 
                   key={active.id}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="flex-1 flex flex-col relative z-20"
                >
                  <header className="mb-6 pb-3 border-b-2 border-ocean-blue/20">
                     <div className="flex justify-between items-center mb-6">
                       <Image src="/logos/logo-header.svg" alt="Alor Carita" width={90} height={35} className="opacity-80 drop-shadow-sm" />
                       <div className="border-b border-ocean-blue/20 pb-1">
                          <span className="font-mono text-[10px] text-ocean-blue/60 font-bold uppercase tracking-[0.3em]">FIELD REPORT: {active.id.toUpperCase()}</span>
                       </div>
                    </div>
                    <h3 className="font-title text-3xl md:text-5xl text-ocean-blue leading-tight mb-3">{active.title}</h3>
                    <div className="flex items-center gap-3 text-ocean-blue font-mono text-[10px] md:text-[11px] font-bold uppercase bg-alor-cyan/10 px-3 py-1.5 rounded-full w-fit">
                       <MapPin className="w-4 h-4 text-alor-cyan" /> {active.coords}
                    </div>
                  </header>

                  {/* LARGE OBSERVATION WINDOW */}
                  <div className="relative w-full h-[180px] md:h-[240px] mb-8 rounded-xl overflow-hidden shadow-[0_15px_45px_rgba(0,0,0,0.15)] border-[8px] border-ocean-blue group">
                    <div className="w-full h-full relative pointer-events-auto">
                       <iframe 
                          src={active.mapSrc} 
                          width="100%" 
                          height="100%" 
                          className="grayscale-[0.1] contrast-[1.05] transition-all duration-700 group-hover:grayscale-0"
                          style={{ border: 0 }}
                          title={`Navigation Window - ${active.title}`}
                       />
                       {/* Window UI Decorations */}
                       <div className="absolute top-4 right-4 flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-sm" />
                          <div className="w-2 h-2 rounded-full bg-alor-cyan shadow-sm" />
                       </div>
                       <div className="absolute bottom-4 left-4 bg-ocean-blue/90 text-white px-2 py-1 rounded-sm text-[8px] font-mono flex items-center gap-2 border border-white/20">
                          <MousePointer2 className="w-3 h-3" /> INTERACTIVE PORTAL
                       </div>
                       <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex-1 space-y-6">
                     <p className="text-ocean-blue/90 font-satoshi text-sm md:text-base leading-relaxed pl-6 border-l-4 border-alor-cyan italic">
                        {active.desc}
                     </p>

                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                        <div className="space-y-4">
                           <h4 className="text-[11px] font-bold text-ocean-blue uppercase tracking-[0.3em] border-b-2 border-alor-cyan/30 pb-2 inline-block">Misi Strategis</h4>
                           <div className="space-y-3 pt-2">
                              {active.highlights.slice(0, 3).map((h, i) => (
                                <div key={i} className="flex items-center gap-3">
                                   <div className="w-2 h-2 rounded-full bg-alor-cyan shadow-sm" />
                                   <span className="text-sm text-ocean-blue font-bold font-satoshi">{h}</span>
                                </div>
                              ))}
                           </div>
                        </div>

                        <div className="space-y-4">
                           <h4 className="text-[11px] font-bold text-ocean-blue uppercase tracking-[0.3em] border-b-2 border-alor-cyan/30 pb-2 inline-block">Navigasi Wilayah</h4>
                           <div className="flex flex-col gap-2 pt-2">
                              {locations.map((loc) => (
                                <button
                                   key={loc.id}
                                   onClick={() => setActive(loc)}
                                   className={`flex items-center justify-between px-4 py-3 rounded-lg text-xs font-bold transition-all border-2 ${
                                     active.id === loc.id 
                                     ? 'bg-ocean-blue text-white border-ocean-blue shadow-lg' 
                                     : 'bg-white text-ocean-blue/40 border-slate-200 hover:border-ocean-blue/40 hover:text-ocean-blue'
                                   }`}
                                >
                                   {loc.title}
                                   <ChevronRight className={`w-4 h-4 transition-transform ${active.id === loc.id ? 'translate-x-0' : '-translate-x-1 opacity-0'}`} />
                                </button>
                              ))}
                           </div>
                        </div>
                     </div>
                  </div>

                  <footer className="mt-8 pt-6 border-t-2 border-ocean-blue/10 flex flex-wrap gap-8 items-center">
                     <div className="flex items-center gap-3 text-ocean-blue font-bold">
                        <div className="w-8 h-8 rounded-full border-2 border-alor-cyan flex items-center justify-center">
                          <Map className="w-4 h-4 text-alor-cyan" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-widest">Scale 1:50.000</span>
                     </div>
                     <div className="flex items-center gap-3 text-ocean-blue font-bold">
                        <div className="w-8 h-8 rounded-full border-2 border-alor-cyan flex items-center justify-center">
                          <Search className="w-4 h-4 text-alor-cyan" />
                        </div>
                        <span className="text-[10px] font-mono uppercase tracking-widest">Doc: AC-2026-X</span>
                     </div>
                     <div className="ml-auto text-ocean-blue/30 font-mono text-[9px] uppercase font-bold">
                        Verified by Alor Carita Team
                     </div>
                  </footer>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
