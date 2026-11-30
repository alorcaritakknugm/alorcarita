import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-alor-cyan text-white pt-14 pb-8 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 border-b border-white/20 pb-10">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <div className="relative h-20 w-80">
                <Image
                  src="/logos/logo-text.svg"
                  alt="Alor Carita"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-white text-sm leading-relaxed max-w-sm">
              Tim KKN-PPM UGM Periode II 2026.
            </p>
            <p className="text-white text-sm leading-relaxed max-w-sm">
              Kelurahan Kabola, Desa Alila Timur, dan Desa Pante Deere, Kecamatan Kabola, Kabupaten Alor, Nusa Tenggara Timur.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-md font-bold mb-5 text-white tracking-wider">Pilar Pembangunan</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="#pilar" className="text-white hover:text-white hover:translate-x-0.5 inline-block transition-all">Alor Maju (Infrastruktur)</Link></li>
              <li><Link href="#pilar" className="text-white hover:text-white hover:translate-x-0.5 inline-block transition-all">Alor Mandiri (Potensi Lokal)</Link></li>
              <li><Link href="#pilar" className="text-white hover:text-white hover:translate-x-0.5 inline-block transition-all">Alor Pesona Bahari (Pariwisata)</Link></li>
              <li><Link href="#pilar" className="text-white hover:text-white hover:translate-x-0.5 inline-block transition-all">Alor Niaga (Ekonomi)</Link></li>
              <li><Link href="#pilar" className="text-white hover:text-white hover:translate-x-0.5 inline-block transition-all">Dan lainnya...</Link></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h4 className="font-body text-md font-bold mb-5 text-white tracking-wider">Hubungi Kami</h4>
            <div className="space-y-3 mb-6">
              <a href="#" className="flex items-center gap-3 text-white hover:text-white transition-colors group text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-alor-cyan transition-all">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>Kec. Kabola, Kab. Alor, Nusa Tenggara Timur</span>
              </a>
              <a href="mailto:alorcarita.kknugm@gmail.com" className="flex items-center gap-3 text-white hover:text-white transition-colors group text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-alor-cyan transition-all">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>alorcarita.kknugm@gmail.com</span>
              </a>
              <a href="https://wa.me/6283117149096" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white hover:text-white transition-colors group text-sm">
                <div className="w-8 h-8 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-alor-cyan transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>
                </div>
                <span>+62 831-1714-9096 (Khoirunnisa)</span>
              </a>
            </div>

            <h5 className="font-medium text-[10px] tracking-widest text-white uppercase mb-3">Sosial Media</h5>
            <div className="flex gap-2.5">
              <a href="https://instagram.com/alorcarita" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center hover:bg-white hover:text-alor-cyan hover:-translate-y-0.5 transition-all text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              </a>
              <a href="https://tiktok.com/@alor.carita" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center hover:bg-white hover:text-alor-cyan hover:-translate-y-0.5 transition-all text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
              <a href="https://facebook.com/AlorCarita" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center hover:bg-white hover:text-alor-cyan hover:-translate-y-0.5 transition-all text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center text-white text-xs">
          <p>&copy; {new Date().getFullYear()} Tim KKN-PPM UGM Alor Carita. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
