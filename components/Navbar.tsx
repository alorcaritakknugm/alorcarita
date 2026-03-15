"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Smooth scroll handler using exposed Lenis instance
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      // @ts-ignore
      if (window.lenis) {
        // @ts-ignore
        window.lenis.scrollTo(targetElement);
      } else {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
    
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observers = new Map();
    
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    const sectionIds = ["hero", "profil", "pilar", "lokasi", "galeri"];
    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
        observers.set(id, element);
      }
    });

    return () => {
      observers.forEach((element) => observer.unobserve(element));
    };
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#hero", id: "hero" },
    { name: "Tentang", href: "#profil", id: "profil" },
    { name: "Pilar", href: "#pilar", id: "pilar" },
    { name: "Lokasi", href: "#lokasi", id: "lokasi" },
    { name: "Galeri", href: "#galeri", id: "galeri" },
  ];

  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ease-in-out ${
        isScrolled 
          ? "top-6 py-4 w-[95%] max-w-6xl bg-white/80 backdrop-blur-md border border-slate-200/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-full" 
          : "top-8 py-5 w-[80%] max-w-4xl bg-white/5 backdrop-blur-sm border border-white/10 rounded-full"
      }`}
    >
      <div className="px-5 md:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center group">
          <div className="relative h-9 w-28 md:h-11 md:w-36 transition-transform group-hover:scale-105">
            <Image
              src={isScrolled ? "/logos/logo-text-cyan.svg" : "/logos/logo-text.svg"}
              alt="Alor Carita Logo"
              fill
              className={`object-contain object-left transition-all duration-300 ${isScrolled ? "" : "brightness-0 invert"}`}
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <div className="flex items-center gap-5 lg:gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-medium tracking-wide transition-colors text-sm lg:text-[15px] relative py-1 ${
                    isActive 
                      ? "text-alor-cyan" 
                      : isScrolled 
                          ? "text-slate-700 hover:text-alor-cyan" 
                          : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.name}
                  {/* Active indicator dot */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-alor-cyan" />
                  )}
                </Link>
              );
            })}
          </div>

          <a
            href="https://kaboladigitalhub.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 lg:px-6 lg:py-2.5 rounded-full bg-alor-cyan text-white font-medium hover:bg-alor-cyan-dark hover:-translate-y-0.5 transition-all duration-300 pointer-events-none opacity-50 relative group text-xs lg:text-sm"
            title="Coming Soon"
          >
            Kabola Hub
            <span className="absolute -top-3 -right-2 bg-rose-500 text-white text-[9px] lg:text-[10px] px-2 py-0.5 rounded-full font-bold group-hover:scale-110 transition-transform">
              Soon
            </span>
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? "text-slate-700" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-slate-700" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden absolute top-full left-0 right-0 overflow-hidden mt-2 rounded-2xl ${
              isScrolled 
                ? "bg-white/95 backdrop-blur-md border border-slate-100 shadow-[0_20px_40px_rgba(0,0,0,0.06)]" 
                : "bg-ocean-blue/95 backdrop-blur-md border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
            }`}
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-between ${
                      isActive 
                        ? isScrolled ? "bg-alor-cyan/10 text-alor-cyan" : "bg-white/10 text-white" 
                        : isScrolled ? "text-slate-700 hover:bg-slate-50" : "text-white/80 hover:bg-white/5"
                    }`}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.name}
                    {isActive && <span className="w-2 h-2 rounded-full bg-current" />}
                  </Link>
                );
              })}
              <div className="pt-2 px-2 mt-2 border-t border-slate-200/20">
                <span className={`block px-4 py-3 text-center rounded-xl border text-sm font-medium ${isScrolled ? "border-slate-200 text-slate-400 bg-slate-50" : "border-white/20 text-white/50 bg-white/5"}`}>
                  Kabola Digital Hub (Coming Soon)
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
