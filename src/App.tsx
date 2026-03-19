/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  User, 
  Search, 
  Menu, 
  X, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Plus,
  ChevronLeft, 
  ChevronRight,
  Leaf,
  ShieldCheck,
  Zap,
  Heart,
  Droplets,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 px-4 lg:px-16 py-4 lg:py-8 ${isScrolled ? 'bg-white/95 backdrop-blur-3xl shadow-sm py-3 lg:py-5' : 'bg-white/95 backdrop-blur-3xl shadow-sm py-3 lg:py-5'}`}>
      <div className="max-w-[1800px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3 lg:gap-6 group cursor-pointer">
          {/* <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary rounded-full flex items-center justify-center transition-transform duration-700 group-hover:rotate-[360deg] shadow-lg">
            <Leaf className="text-white" size={18} />
          </div>
          <span className={`text-xl lg:text-3xl font-display font-black tracking-tighter transition-colors duration-500 ${isScrolled || isMobileMenuOpen ? 'text-ink' : 'text-white'}`}>
            NUTRI<span className="text-primary">V</span>EIN
          </span> */}
          <img src="logo.png" alt="" width="120"/>
        </div>

        <div className="hidden lg:flex space-x-16 items-center">
          {['The Shop', 'Subscribe and Save', 'Supplements By Benefit','Our Story', 'Journal'].map((item) => (
            <a key={item} href="#" className={`text-[11px] font-bold hover:text-secondary transition-all duration-500 uppercase tracking-[0.4em] relative group ${isScrolled ? 'text-ink/80' : 'text-ink/80'}`}>
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-secondary transition-all duration-500 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-6 lg:space-x-10">
          <button className={`transition-colors duration-500 ${isScrolled || isMobileMenuOpen ? 'text-ink/70 hover:text-primary' : 'text-ink/70 hover:text-primary'}`}><Search size={20} /></button>
          <button className={`relative transition-colors duration-500 ${isScrolled || isMobileMenuOpen ? 'text-ink/70 hover:text-primary' : 'text-ink/70 hover:text-primary'}`}>
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-xl">0</span>
          </button>
          <button className="lg:hidden z-[60] p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle Menu">
            {isMobileMenuOpen ? (
              <X size={24} className="text-ink" />
            ) : (
              <Menu size={24} className={isScrolled ? 'text-ink' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-50 lg:hidden flex flex-col p-12 pt-40 pb-[1000px]"
          >
            <div className="flex flex-col space-y-12">
              {['The Shop', 'Subscribe and Save', 'Supplements By Benefit','Our Story', 'Journal'].map((item, i) => (
                <motion.a
                  key={item}
                  href="#"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-display font-black tracking-tighter text-ink hover:text-primary transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <div className="mt-auto pt-20 border-t border-ink/5">
              <div className="flex space-x-8 mb-12">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 + 0.6 }}
                    className="w-14 h-14 rounded-full border border-ink/10 flex items-center justify-center text-ink"
                  >
                    <Icon size={22} />
                  </motion.a>
                ))}
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted/60">© 2026 Nutrivein.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      image: "banner1.jpeg",
       title: "NUTRIVEIN",
    subtitle: "WISDOM",
    desc: "Premium natural supplements crafted to support energy, balance, and everyday wellness.",
      accent: "text-primary"
    },
    {
      image: "banner2.jpeg",
    title: "MODERN",
    subtitle: "PRECISION",
    desc: "Scientifically formulated herbal blends designed for effective and consistent results.",
      accent: "text-secondary"
    },
    {
      image: "banner3.jpeg",
      title: "PURE",
    subtitle: "RITUAL",
    desc: "Clean, plant-based nutrition made to fit seamlessly into your daily routine.",
      accent: "text-primary"
    }
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black lg:cursor-none">
      {/* Custom Cursor - Hidden on mobile */}
      <motion.div 
        animate={{ x: cursorPos.x - 8, y: cursorPos.y - 8 }}
        transition={{ type: "spring", damping: 30, stiffness: 250, mass: 0.5 }}
        className="fixed top-0 left-0 w-4 h-4 bg-secondary rounded-full pointer-events-none z-[100] mix-blend-difference hidden lg:block"
      ></motion.div>
      <motion.div 
        animate={{ x: cursorPos.x - 30, y: cursorPos.y - 30 }}
        transition={{ type: "spring", damping: 40, stiffness: 200, mass: 0.8 }}
        className="fixed top-0 left-0 w-[60px] h-[60px] border border-white/30 rounded-full pointer-events-none z-[100] hidden lg:block"
      ></motion.div>

      {/* Background Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent z-10"></div>
          <img 
            src={slides[currentSlide].image} 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Content Overlay */}
      <div className="relative z-20 h-full w-full flex items-center px-6 lg:px-24">
        <div className="max-w-[1800px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-4 mb-6"
                >
                  <div className="w-12 h-[1px] bg-secondary"></div>
                  <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-secondary">Premium Ancestral Nutrition</span>
                </motion.div>

                <h1 className="text-[14vw] sm:text-[12vw] lg:text-[9vw] font-display leading-[0.85] mb-8 tracking-tighter text-white">
                  <span className="block overflow-hidden">
                    <motion.span 
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="block"
                    >
                      {slides[currentSlide].title}
                    </motion.span>
                  </span>
                  <span className={`block overflow-hidden italic font-light ${slides[currentSlide].accent}`}>
                    <motion.span 
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                      className="block"
                    >
                      {slides[currentSlide].subtitle}
                    </motion.span>
                  </span>
                </h1>

                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-lg lg:text-xl text-white/70 font-serif italic max-w-xl mb-10 leading-relaxed"
                >
                  {slides[currentSlide].desc}
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex items-center gap-8"
                >
                  <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-[10px] tracking-[0.3em] uppercase transition-all duration-500 hover:bg-secondary hover:text-white shadow-2xl">
                    Explore Collection
                  </button>
                  <div className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                      <Play size={14} fill="currentColor" />
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">Watch Film</span>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side Thumbnails */}
          <div className="lg:col-span-5 flex flex-col justify-end items-end pb-12 lg:pb-24">
            <div className="flex gap-4">
              {slides.map((slide, idx) => (
                <motion.div
                  key={idx}
                  onClick={() => {
                    setCurrentSlide(idx);
                    setIsAutoPlaying(false);
                  }}
                  onMouseEnter={() => setIsAutoPlaying(false)}
                  onMouseLeave={() => setIsAutoPlaying(true)}
                  className={`relative w-24 h-32 lg:w-32 lg:h-44 rounded-xl overflow-hidden cursor-pointer transition-all duration-500 border-2 ${currentSlide === idx ? 'border-secondary scale-110 z-30 shadow-2xl' : 'border-transparent opacity-50 hover:opacity-80 scale-100 z-20'}`}
                  whileHover={{ y: -10 }}
                >
                  <img 
                    src={slide.image} 
                    alt={`Thumbnail ${idx}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                  {currentSlide === idx && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute bottom-0 left-0 w-full h-1 bg-secondary"
                    />
                  )}
                </motion.div>
              ))}
            </div>
            
            {/* Slide Counter */}
            <div className="mt-8 flex items-center gap-4 text-white/30 font-mono text-xs">
              <span className="text-white">0{currentSlide + 1}</span>
              <div className="w-12 h-[1px] bg-white/10 relative">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-secondary"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <span>0{slides.length}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-8 bottom-12 hidden xl:block z-30">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.3em] text-white/20 hover:text-secondary transition-colors cursor-pointer">
            <span>Instagram</span>
          </div>
          <div className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.3em] text-white/20 hover:text-secondary transition-colors cursor-pointer">
            <span>Youtube</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  return (
    <div className="bg-[#0a0a0a] py-8 text-white overflow-hidden border-y border-white/10 relative">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      <div className="flex whitespace-nowrap animate-marquee">
        {[
          "BACKED BY 3,000+ FIVE-STAR REVIEWS",
          "ORGANIC, NO FILLERS, NO ADDITIVES",
          "30-DAY MONEY BACK GUARANTEE",
          "FREE SHIPPING ON ORDERS OVER $50",
          "WILDCRAFTED BOTANICALS ONLY",
          "CLINICALLY TESTED FORMULAS"
        ].map((text, i) => (
          <div key={i} className="flex items-center px-20 gap-6">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(212,175,55,0.5)]"></div>
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/60">{text}</span>
          </div>
        ))}
        {/* Duplicate for seamless loop */}
        {[
          "BACKED BY 3,000+ FIVE-STAR REVIEWS",
          "ORGANIC, NO FILLERS, NO ADDITIVES",
          "30-DAY MONEY BACK GUARANTEE",
          "FREE SHIPPING ON ORDERS OVER $50",
          "WILDCRAFTED BOTANICALS ONLY",
          "CLINICALLY TESTED FORMULAS"
        ].map((text, i) => (
          <div key={`dup-${i}`} className="flex items-center px-20 gap-6">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_10px_rgba(212,175,55,0.5)]"></div>
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-white/60">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ExtractionSection = () => {
  const stats = [
    { label: "Purity Threshold", value: "99.8%", desc: "Exceeding pharmaceutical standards for raw botanical extraction." },
    { label: "Bio-Availability", value: "12X", desc: "Our proprietary cold-press method ensures maximum cellular uptake." },
    { label: "Traceability", value: "100%", desc: "Every batch is linked to a specific wildcrafted harvest and GPS coordinate." },
  ];

  return (
    <section className="py-24 lg:py-48 bg-[#0a0a0a] text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* Hardware-style Grid Background */}
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-[1800px] mx-auto px-6 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(212,175,55,0.5)]"></div>
              <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-secondary">System Status: Optimal</span>
            </div>
            
            <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display mb-12 leading-[0.85] tracking-tighter">
              The <span className="italic font-light text-primary">Extraction</span> <br />
              Protocol
            </h2>
            
            <p className="text-lg text-white/50 font-serif italic mb-16 max-w-xl leading-relaxed">
              We don't just harvest; we isolate. Our proprietary extraction process preserves the delicate energetic signature of each botanical while maximizing clinical potency.
            </p>

            <div className="space-y-12">
              {stats.map((s, i) => (
                <div key={i} className="group border-l border-white/10 pl-10 hover:border-secondary transition-colors duration-500">
                  <div className="text-4xl font-display mb-2 group-hover:text-secondary transition-colors duration-500">{s.value}</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-white/30 mb-4">{s.label}</div>
                  <p className="text-sm text-white/40 leading-relaxed max-w-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            {/* Technical Dashboard Widget */}
            <div className="relative aspect-square lg:aspect-video bg-[#121212] rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden p-12 lg:p-20">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary/20 to-transparent"></div>
              
              <div className="flex justify-between items-start mb-20">
                <div className="space-y-2">
                  <div className="text-[9px] font-mono text-white/20 uppercase tracking-[0.3em]">Molecular Scan v4.2</div>
                  <div className="text-xl font-mono text-secondary tracking-tighter">ACTIVE_EXTRACTION_PHASE</div>
                </div>
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border-2 border-dashed border-secondary/40 animate-spin"></div>
                </div>
              </div>

              {/* Technical Visualization */}
              <div className="relative h-64 lg:h-80 flex items-end gap-2 lg:gap-4">
                {[...Array(24)].map((_, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: "20%" }}
                    animate={{ height: [`${20 + Math.random() * 60}%`, `${30 + Math.random() * 50}%`, `${20 + Math.random() * 60}%`] }}
                    transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex-grow bg-gradient-to-t from-primary/40 to-secondary/40 rounded-t-full opacity-40"
                  ></motion.div>
                ))}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-[12vw] font-display text-white/5 select-none pointer-events-none">ALCHEMY</div>
                </div>
              </div>

              <div className="mt-20 grid grid-cols-3 gap-10">
                <div className="space-y-2">
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="h-full w-1/2 bg-secondary/40"></motion.div>
                  </div>
                  <div className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Temperature: 4.2°C</div>
                </div>
                <div className="space-y-2">
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 1 }} className="h-full w-1/3 bg-primary/40"></motion.div>
                  </div>
                  <div className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Pressure: 1.2 ATM</div>
                </div>
                <div className="space-y-2">
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.5 }} className="h-full w-2/3 bg-white/20"></motion.div>
                  </div>
                  <div className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Purity: 99.8%</div>
                </div>
              </div>
            </div>

            {/* Floating Detail Card */}
            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -right-10 bg-white p-12 rounded-[3rem] shadow-3xl hidden xl:block z-20 border border-ink/5"
            >
              <div className="flex items-center gap-6 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-primary">
                  <Droplets size={20} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-ink">Cold-Press Isolation</div>
              </div>
              <p className="text-[10px] text-muted leading-relaxed max-w-[180px]">Preserving molecular integrity through sub-zero botanical extraction.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const JournalSection = () => {
  const articles = [
    { title: "Sea Moss Benefits for Women: Hormones, Skin & Natural Energy Support", category: "Ritual", date: "Mar 12, 2026", img: "https://www.nutrivein.com/cdn/shop/articles/green_and_Orange_Organic_Health_Supplement_Promotion_Instagram_Post_360x.png?v=1771919429" },
    { title: "Tart Cherry Supplement: Benefits, Uses, and How to Choose the Best One", category: "Ingredient", date: "Mar 08, 2026", img: "https://www.nutrivein.com/cdn/shop/articles/Tart_Cherry_Supplement_360x.png?v=1770269779" },
    { title: "Weight Loss Supplement: Benefits, Side Effects , Myths - Facts & What Really Works in 2026", category: "Science", date: "Feb 28, 2026", img: "https://www.nutrivein.com/cdn/shop/articles/815PcEM0q3L._AC_SX679_50f76453-b1d3-4550-84c0-02a979bf4c4a_360x.jpg?v=1768146204" },
  ];

  return (
    <section className="py-24 lg:py-48 bg-white relative overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-end mb-16 lg:mb-32">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-6 mb-10">
              <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-secondary">The Journal</span>
              <div className="h-[1px] w-24 bg-secondary"></div>
            </div>
            <h2 className="text-[10vw] lg:text-[8vw] font-display leading-[0.85] tracking-tighter text-ink">
              Ancestral <br />
              <span className="italic font-light text-primary">Intelligence</span>
            </h2>
          </div>
          <div className="lg:col-span-4 text-right hidden lg:block">
            <p className="text-lg text-muted font-serif italic mb-10 max-w-xs ml-auto">
             Learn how natural ingredients and modern research work together to support better health and daily wellness.
            </p>
            <button className="text-xs font-bold uppercase tracking-[0.4em] text-ink border-b border-ink/20 pb-4 hover:text-primary hover:border-primary transition-all duration-500">View All Articles</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {articles.map((a, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden mb-12 shadow-2xl">
                <img 
                  src={a.img} 
                  alt={a.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4s] ease-out" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="absolute top-10 left-10">
                  <span className="bg-white/20 backdrop-blur-2xl border border-white/30 px-8 py-3 rounded-full text-[9px] font-bold uppercase tracking-[0.3em] text-white">
                    {a.category}
                  </span>
                </div>
              </div>
              
              <div className="px-6">
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted/40 mb-4">{a.date}</div>
                <h3 className="text-4xl font-display text-ink group-hover:text-primary transition-colors duration-500 leading-tight tracking-tight mb-8">
                  {a.title}
                </h3>
                <div className="flex items-center gap-4 group-hover:gap-8 transition-all duration-500 text-ink/40 group-hover:text-primary">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Read Article</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IngredientSpotlight = () => {
  return (
    <section className="py-24 lg:py-60 bg-ink text-white relative overflow-hidden">
      {/* Immersive Background Gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, -50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px]"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            x: [0, -100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]"
        ></motion.div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-6 mb-12">
              <div className="w-12 h-[1px] bg-secondary"></div>
              <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-secondary">Ingredient Spotlight</span>
            </div>
            
            <h2 className="text-6xl sm:text-8xl lg:text-[140px] font-display leading-[0.8] tracking-tighter mb-16">
              Wildcrafted <br />
              <span className="italic font-light text-primary">Sea Moss</span>
            </h2>
            
            <div className="max-w-xl space-y-12">
              <p className="text-2xl font-serif italic text-white/60 leading-relaxed">
                "The ocean's most potent multivitamin. Sourced from the pristine waters of the Atlantic, our sea moss is harvested by hand during the peak lunar cycle."
              </p>
              
              <div className="grid grid-cols-2 gap-12">
                <div className="space-y-4">
                  <div className="text-4xl font-display text-secondary">92</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">Essential Minerals</div>
                </div>
                <div className="space-y-4">
                  <div className="text-4xl font-display text-primary">100%</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/30">Sun-Dried Purity</div>
                </div>
              </div>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="bg-white text-ink px-16 py-7 rounded-full font-bold text-xs tracking-[0.3em] uppercase hover:bg-secondary hover:text-white transition-all duration-500 shadow-2xl"
              >
                Discover the Ritual
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            {/* Immersive Glass Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-square rounded-[5rem] overflow-hidden border border-white/10 shadow-3xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200" 
                alt="Sea Moss" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[5s] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent"></div>
              
              {/* Glass Morphism Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3/4 h-3/4 glass border-white/10 rounded-[4rem] flex flex-col items-center justify-center p-12 text-center backdrop-blur-3xl">
                  <Droplets className="text-secondary mb-8" size={48} />
                  <h3 className="text-4xl font-display mb-6">Hydration Protocol</h3>
                  <p className="text-sm text-white/60 font-serif italic leading-relaxed">Naturally rich in potassium and magnesium for deep cellular hydration.</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Detail */}
            <div className="absolute -bottom-12 -left-12 p-10 bg-primary rounded-[3rem] shadow-2xl hidden xl:block z-20">
              <div className="text-4xl font-display mb-2">Gold</div>
              <div className="text-[9px] font-bold uppercase tracking-widest text-white/60">Standard Sourcing</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhySection = () => {
  const features = [
    { icon: <Heart size={20} />, title: "Natural Ingredients",
    desc: "Made with carefully selected herbal and plant-based ingredients for clean nutrition." },
    { icon: <ShieldCheck size={20} />,title: "Quality Tested",
    desc: "Every product is tested for purity, safety, and consistent effectiveness." },
    { icon: <Leaf size={20} />,title: "No Additives",
    desc: "Free from artificial fillers, preservatives, and unnecessary chemicals."},
    { icon: <Zap size={20} />,   title: "Science Backed",
    desc: "Formulated using modern research to support real, measurable results." },
  ];


  return (
   <section className="py-16 md:py-24 lg:py-40 bg-white overflow-hidden relative">
  <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-accent/30 -z-0"></div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
      
      {/* IMAGE */}
      <div className="lg:col-span-6 relative order-2 lg:order-1">
        <div className="relative z-10 overflow-hidden rounded-3xl md:rounded-[3rem] aspect-[4/5] shadow-xl group">
          <img 
            src="p1.jpg" 
            alt="Natural Supplements" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[3s]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
        </div>

        {/* Floating Card (FIXED) */}
        <div className="hidden md:block absolute top-4 right-4 lg:-top-10 lg:-right-10 bg-ink p-6 md:p-8 rounded-2xl lg:rounded-3xl shadow-xl max-w-xs z-20">
          <p className="font-serif italic text-lg md:text-xl text-white leading-snug mb-4">
            "Clean ingredients. Transparent formulas. Consistent results."
          </p>
          <span className="text-[10px] uppercase tracking-widest text-secondary">
            Nutrivein Standard
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="lg:col-span-6 order-1 lg:order-2">
        
        {/* Top Label */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-secondary">
            Why Nutrivein
          </span>
          <div className="h-[1px] flex-grow bg-ink/10"></div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-display mb-8 lg:mb-12 text-ink leading-tight tracking-tight">
          Clean, Trusted <br />
          <span className="italic font-light text-primary">
            Daily Nutrition
          </span>
        </h2>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
          {features.map((f, i) => (
            <div key={i}>
              <div className="mb-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary">
                  {f.icon}
                </div>
              </div>
              <h4 className="text-lg font-semibold mb-2 text-ink">{f.title}</h4>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Button */}
        <button className="mt-10 flex items-center gap-4 group">
          <div className="w-12 h-12 rounded-full border border-ink/20 flex items-center justify-center group-hover:bg-ink group-hover:text-white transition">
            <ArrowRight size={18} />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wide text-ink">
            Explore Products
          </span>
        </button>

      </div>
    </div>
  </div>
</section>
  );
};

const BestSellers = () => {
  const products = [
    { name: "Nutrivein Premium Liposomal ", price: "$20.99", category: "Metabolism", img: "https://www.nutrivein.com/cdn/shop/files/02_debd2c34-e7c3-46f2-9b03-27da4018d49d_360x.png?v=1730496291" },
    { name: "Nutrivein Premium Resveratrol", price: "$19.99", category: "Immunity", img: "https://www.nutrivein.com/cdn/shop/files/02_12cd73b4-b714-45a8-8f5a-e95c152e08c6_360x.png?v=1731453361" },
    { name: "Nutrivein Premium Multi Collagen Pills", price: "$20.99", category: "Hormonal Balance", img: "https://www.nutrivein.com/cdn/shop/files/Copyof2_360x.png?v=1735851232" },
  ];

  return (
    <section className="py-48 bg-accent relative overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-40 right-0 text-[18vw] font-display font-black text-ink/[0.03] select-none pointer-events-none whitespace-nowrap tracking-tighter">
        BEST SELLERS
      </div>

      <div className="max-w-[1800px] mx-auto px-6 lg:px-24 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-6 mb-8">
              <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-secondary">Curated Selection</span>
              <div className="h-[1px] w-16 bg-secondary"></div>
            </div>
            <h2 className="text-7xl lg:text-8xl font-display text-ink leading-[0.85] tracking-tighter">The Essentials <br /><span className="italic font-light text-primary">for Daily Wellness</span></h2>
          </div>
          <div className="flex gap-6">
            <button className="w-20 h-20 rounded-full border border-ink/10 flex items-center justify-center hover:bg-ink hover:text-white transition-all duration-500 shadow-lg">
              <ChevronLeft size={28} />
            </button>
            <button className="w-20 h-20 rounded-full border border-ink/10 flex items-center justify-center hover:bg-ink hover:text-white transition-all duration-500 shadow-lg">
              <ChevronRight size={28} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-[4rem] mb-12 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)]">
                <img 
                  src={p.img} 
                  alt={p.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4s] ease-out" 
                  referrerPolicy="no-referrer" 
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-ink/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                <div className="absolute top-10 right-10">
                  <motion.button 
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 rounded-full bg-white text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-6 group-hover:translate-y-0 shadow-2xl"
                  >
                    <ShoppingBag size={24} />
                  </motion.button>
                </div>
                
                <div className="absolute bottom-10 left-10">
                  <span className="bg-white/20 backdrop-blur-2xl border border-white/30 px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] text-white shadow-lg">
                    {p.category}
                  </span>
                </div>
              </div>
              
              <div className="px-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-4xl font-display text-ink group-hover:text-primary transition-colors duration-500 tracking-tight">{p.name}</h3>
                  <p className="text-2xl font-display text-primary">{p.price}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex text-secondary">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted/60">(4.9/5)</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-40 text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="bg-white border border-ink/10 text-ink px-20 py-7 rounded-full font-bold text-xs tracking-[0.3em] hover:bg-ink hover:text-white transition-all duration-500 uppercase shadow-2xl"
          >
            Explore Full Collection
          </motion.button>
        </div>
      </div>
    </section>
  );
};

const ComparisonTable = () => {
  const rows = [
  { label: "Ingredients", desc: "Clean, natural and clearly listed" },
  { label: "Testing", desc: "Third-party verified for safety and quality" },
  { label: "Additives", desc: "No artificial fillers or chemicals" },
  { label: "Transparency", desc: "Full ingredient and dosage clarity" }
];

  return (
    <section className="py-48 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-24">
        <div className="text-center mb-16 lg:mb-32">
          <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-secondary mb-8 block">The Benchmark</span>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display text-ink leading-[0.85] tracking-tighter">Uncompromising <br /><span className="italic font-light text-primary underline decoration-secondary/20 underline-offset-[12px]">Quality</span></h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-ink/5 rounded-[2rem] lg:rounded-[5rem] overflow-hidden shadow-[0_60px_100px_-30px_rgba(0,0,0,0.08)] bg-accent/30 backdrop-blur-3xl">
          {/* Labels */}
          <div className="lg:col-span-5 p-8 lg:p-24 space-y-12 lg:space-y-20">
            <div className="h-16"></div>
            {rows.map((row, i) => (
              <div key={i} className="h-32 flex flex-col justify-center border-b border-ink/5 last:border-0">
                <div className="flex items-center gap-4 mb-3">
                  <h4 className="font-bold text-2xl tracking-tight text-ink">{row.label}</h4>
                </div>
                <p className="text-sm text-muted/70 leading-relaxed font-serif italic">{row.desc}</p>
              </div>
            ))}
          </div>

          {/* Nutrivein */}
          <div className="lg:col-span-4 bg-primary p-8 lg:p-24 space-y-12 lg:space-y-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
            <div className="h-16 flex items-center justify-center">
              <span className="text-white font-display text-3xl font-bold tracking-tight">Nutrivein</span>
            </div>
            {rows.map((_, i) => (
              <div key={i} className="h-32 flex items-center justify-center border-b border-white/10 last:border-0">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl"
                >
                  <CheckCircle2 className="text-primary" size={28} />
                </motion.div>
              </div>
            ))}
          </div>

          {/* Others */}
          <div className="lg:col-span-3 p-8 lg:p-24 space-y-12 lg:space-y-20 text-center bg-white/50">
            <div className="h-16 flex items-center justify-center">
              <span className="text-ink/30 font-display text-3xl font-bold tracking-tight">Others</span>
            </div>
            {rows.map((_, i) => (
              <div key={i} className="h-32 flex items-center justify-center border-b border-ink/5 last:border-0">
                <div className="w-12 h-12 bg-ink/5 rounded-full flex items-center justify-center">
                  <X className="text-ink/20" size={24} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TikTokSection = () => {
  const videos = [
    { id: 1, user: "@wellness_with_sarah", text: "My morning ritual with Nutrivein ! 🌿", img: "https://images.pexels.com/photos/9902269/pexels-photo-9902269.jpeg" },
    { id: 2, user: "@herbal_wisdom", text: "Why I switched to Berberine for my metabolism. #nutrivein", img: "https://www.nutrivein.com/cdn/shop/files/2_jpg.jpg?v=1771670295&width=700" },
    { id: 3, user: "@natural_glow", text: "The secret to my radiant skin? It starts from within. ✨", img: "https://media.istockphoto.com/id/1290730315/photo/portrait-of-a-young-woman-with-a-beautiful-smile-stock-photo.jpg?b=1&s=612x612&w=0&k=20&c=i0D46Rwzj36HYUwPxy014y72JLa8ae2Gd7ZCfJgETVA=" },
    { id: 4, user: "@fitness_ritual", text: "Post-workout recovery made simple. Pure ingredients only.", img: "https://images.pexels.com/photos/8498150/pexels-photo-8498150.jpeg" },
  ];

  return (
    <section className="py-24 lg:py-48 bg-accent relative overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-24 relative z-10">
        <div className="text-center mb-16 lg:mb-32">
          <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-secondary mb-8 block">Community Rituals</span>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display text-ink leading-[0.85] tracking-tighter">Real Results from <span className="italic font-light text-primary underline decoration-secondary/20 underline-offset-[12px]">Real People</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {videos.map((v) => (
            <motion.div 
              key={v.id}
              whileHover={{ y: -15 }}
              className="relative aspect-[9/16] rounded-[2rem] lg:rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] group cursor-pointer"
            >
              <img src={v.img} alt="TikTok Video" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4s] ease-out" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-700"></div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-2xl flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-700 shadow-2xl">
                  <Play size={28} fill="currentColor" />
                </div>
              </div>

              <div className="absolute bottom-10 left-10 right-10 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary mb-3">{v.user}</p>
                <p className="text-lg font-serif italic leading-relaxed line-clamp-2 opacity-90">{v.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-accent pt-24 lg:pt-48 pb-12 lg:pb-20 border-t border-ink/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      <div className="max-w-[1800px] mx-auto px-6 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-32 mb-24 lg:mb-48">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-6 mb-12">
                   <img src="logo.png" alt="" />
            </div>
            <p className="text-muted text-lg leading-relaxed mb-12 font-serif italic max-w-md opacity-70">
              Nutrivein is dedicated to providing high-quality natural supplements that support everyday health. Built on transparency, science, and trust.
            </p>
            <div className="flex space-x-8">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 rounded-full border border-ink/10 flex items-center justify-center text-ink hover:bg-ink hover:text-white transition-all duration-700 shadow-sm">
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold mb-10 uppercase tracking-[0.4em] text-[10px] text-ink">Shop</h4>
            <ul className="space-y-6 text-base text-muted font-serif italic opacity-70">
              {['All Products', 'Best Sellers', 'Bundles', 'Metabolism', 'Immunity'].map((item) => (
                <li key={item}><a href="#" className="hover:text-primary transition-colors duration-500">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold mb-10 uppercase tracking-[0.4em] text-[10px] text-ink">Rituals</h4>
            <ul className="space-y-6 text-base text-muted font-serif italic opacity-70">
              {['Our Story', 'The Process', 'Journal', 'FAQ', 'Contact'].map((item) => (
                <li key={item}><a href="#" className="hover:text-primary transition-colors duration-500">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-bold mb-10 uppercase tracking-[0.4em] text-[10px] text-ink">The Journal</h4>
            <p className="text-base text-muted mb-10 font-serif italic opacity-70">Subscribe to receive ancestral wisdom, exclusive rituals, and 10% off your first order.</p>
            <div className="w-full">
  <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-0 bg-white border border-ink/10 rounded-full p-2 shadow-sm">
    
    <input 
      type="email" 
      placeholder="Enter your email"
      className="flex-1 w-full bg-transparent px-4 py-3 text-sm focus:outline-none"
    />

    <button className="w-full sm:w-auto bg-ink text-white px-6 py-3 rounded-full text-[10px] tracking-[0.2em] uppercase hover:bg-primary transition-all duration-300">
      Subscribe
    </button>

  </div>
</div>
          </div>
        </div>

        <div className="pt-20 border-t border-ink/5 flex flex-col md:flex-row justify-between items-center gap-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted/60">© 2026 Nutrivein. Crafted with ❤︎ By: IndoAge</p>
          <div className="flex gap-12">
            {['Privacy Policy', 'Terms of Service', 'Shipping'].map((item) => (
              <a key={item} href="#" className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted/60 hover:text-ink transition-colors duration-500">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <WhySection />
        <BestSellers />

        {/* Powerful Combos / Bundles */}
        <section className="py-40 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-secondary">Holistic Rituals</span>
                  <div className="h-[1px] w-12 bg-secondary"></div>
                </div>
                <h2 className="text-6xl lg:text-7xl font-display text-ink leading-[0.9] tracking-tighter">Targeted<br /><span className="italic font-light text-primary"> Wellness </span> Bundles</h2>
              </div>
              <p className="text-muted text-sm max-w-xs font-serif italic leading-relaxed mb-2">
                Carefully combined supplements designed to support specific health needs effectively.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {[
                { name: "Nutrivein Premium Liposomal & Glutathione Bundle", price: "$50.38", items: "3 Full Size Products", img: "https://www.nutrivein.com/cdn/shop/files/NV_Bundles_Liposomal_GlutathioneT0_1_360x.jpg?v=1731452884", accent: "bg-primary/5" },
                { name: "Nutrivein Premium Tart Cherry & Apple Cider Vinegar", price: "$36.88", items: "2 Full Size Products", img: "https://www.nutrivein.com/cdn/shop/files/Tart_Cherry_-_90_Capsules_Apple_Cider_Vinegar_-_120_Capsules_360x.jpg?v=1770630594", accent: "bg-secondary/5" },
              ].map((b, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -15 }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 ${b.accent} rounded-[4rem] -rotate-2 group-hover:rotate-0 transition-transform duration-700 -z-10`}></div>
                  <div className="relative overflow-hidden rounded-[3.5rem] aspect-[16/10] shadow-2xl">
                    <img src={b.img} alt={b.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-[3s] ease-out" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                    
                    <div className="absolute top-10 left-10">
                       <span className="bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-2.5 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                        Limited Edition
                      </span>
                    </div>

                    <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                      <div>
                        <p className="text-secondary text-[10px] font-bold uppercase tracking-[0.3em] mb-3">{b.items}</p>
                        <h3 className="text-2xl font-display text-white mb-3 tracking-tight">{b.name}</h3>
                        <div className="flex items-center gap-4">
                          <p className="text-white text-xl font-display">{b.price}</p>
                          {/* <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest line-through">$112.00</span> */}
                        </div>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        className="bg-white text-ink w-20 h-16 rounded-full flex items-center justify-center hover:bg-secondary hover:text-white transition-all duration-500 shadow-xl"
                      >
                        <Plus size={28} />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Wellness Source Section */}
        <section className="py-40 bg-[#F9F8F6] overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="relative">
                  <motion.div 
                    initial={{ rotate: -5 }}
                    whileInView={{ rotate: 0 }}
                    transition={{ duration: 1.5 }}
                    className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] aspect-[4/5]"
                  >
                    <img src="https://images.pexels.com/photos/1174183/pexels-photo-1174183.jpeg" alt="Happy Customer" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </motion.div>
                  
                  {/* Floating Badge */}
                  <motion.div 
                    animate={{ y: [0, -20, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute -bottom-12 -right-12 bg-secondary p-14 rounded-full w-56 h-56 flex flex-col items-center justify-center text-white text-center shadow-2xl z-20"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Pure</span>
                    <span className="font-display italic text-4xl leading-none">Radiant</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Wellness</span>
                  </motion.div>

                  {/* Decorative Elements */}
                  <div className="absolute -top-10 -left-10 w-40 h-40 border border-ink/5 rounded-full -z-10"></div>
                  <div className="absolute top-1/2 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2">
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-secondary">Our Mission</span>
                  <div className="h-[1px] flex-grow bg-ink/5"></div>
                </div>
                
                <h2 className="text-6xl lg:text-8xl font-display mb-10 text-ink leading-[0.85] tracking-tighter">
                  Your Source for <br />
                  <span className="italic font-light text-primary relative">
                    Holistic
                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-secondary/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
                    </svg>
                  </span>
                  <br /> Vitality
                </h2>
                
                <p className="text-xl text-muted mb-12 font-serif italic leading-relaxed border-l-2 border-primary/20 pl-8">
                  Nutrivein supports your wellness journey with clean, effective supplements designed to improve energy, balance, and overall health. Every formula is built to work naturally with your body for long-term results.
                </p>
                
                <div className="grid grid-cols-2 gap-10 mb-16">
                  <div className="group overflow-hidden rounded-[2.5rem] aspect-square shadow-lg">
                    <img src="https://images.pexels.com/photos/461415/pexels-photo-461415.jpeg" alt="Herbal Capsules" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" referrerPolicy="no-referrer" />
                  </div>
                  <div className="group overflow-hidden rounded-[2.5rem] aspect-square shadow-lg mt-[40px]">
                    <img src="https://images.pexels.com/photos/3652898/pexels-photo-3652898.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Herbal Capsules" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" referrerPolicy="no-referrer" />
                  </div>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-ink text-white px-14 py-6 rounded-full font-bold text-xs tracking-[0.2em] hover:bg-primary transition-all duration-500 uppercase shadow-2xl shadow-ink/20"
                >
                  Learn Our Story
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* Join Thousands Section */}
        <section className="py-40 bg-primary text-white overflow-hidden relative">
          {/* Decorative Background Text */}
          <div className="absolute top-20 left-0 text-[20vw] font-display font-black text-white/[0.03] select-none pointer-events-none whitespace-nowrap">
            COMMUNITY
          </div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center mb-32">
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-secondary"></div>
                <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-secondary">A Growing Movement</span>
                <div className="h-[1px] w-12 bg-secondary"></div>
              </div>
              <h2 className="text-6xl lg:text-8xl font-display mb-12 leading-[0.85] tracking-tighter">Join Thousands Choosing <br /><span className="italic font-light text-secondary">Natural</span> Wellness</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
              {[
                { icon: <Leaf size={32} />, title: "FDA Registered Facility", desc: "Crafted in state-of-the-art facilities with rigorous oversight and clinical precision." },
                { icon: <ShieldCheck size={32} />, title: "Purity Guaranteed", desc: "Every batch is third-party lab tested for heavy metals, pesticides, and contaminants." },
                { icon: <CheckCircle2 size={32} />, title: "Direct to Door", desc: "Freshly packed and shipped directly from our lab to your doorstep, ensuring maximum potency." }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -10 }}
                  className="flex flex-col items-center p-12 rounded-[3.5rem] bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all duration-500"
                >
                  <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-10 group-hover:bg-secondary group-hover:text-white transition-all duration-700 shadow-xl">
                    {item.icon}
                  </div>
                  <h4 className="text-2xl font-display mb-6 tracking-tight">{item.title}</h4>
                  <p className="text-white/40 text-sm max-w-xs font-serif italic leading-relaxed text-center">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="relative group">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="relative overflow-hidden rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] h-[600px]"
              >
                <img src="https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg" alt="Product Lineup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[5s]" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
              </motion.div>
              
              {/* Floating Stats */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-8 md:gap-16 bg-white p-10 rounded-[3rem] shadow-2xl text-ink">
                <div className="text-center">
                  <p className="text-4xl font-display leading-none mb-2">50K+</p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted">Happy Souls</p>
                </div>
                <div className="w-[1px] h-12 bg-ink/10"></div>
                <div className="text-center">
                  <p className="text-4xl font-display leading-none mb-2">3K+</p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted">5-Star Reviews</p>
                </div>
                <div className="w-[1px] h-12 bg-ink/10"></div>
                <div className="text-center">
                  <p className="text-4xl font-display leading-none mb-2">100%</p>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-muted">Organic</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ComparisonTable />

        {/* As Seen On */}
        <section className="py-24 bg-white border-b border-ink/5">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-muted whitespace-nowrap">As Seen On</h4>
              <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                {['CBS NEWS', 'Daily Mail', 'VOGUE', 'Healthline', 'ELLE', 'GOOP'].map((brand) => (
                  <span key={brand} className="text-2xl font-display font-black tracking-tighter">{brand}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-40 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="relative">
                  <div className="grid grid-cols-2 gap-6">
                    <motion.div 
                      initial={{ y: 40 }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 1 }}
                      className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[3/4]"
                    >
                      <img src="https://www.nutrivein.com/cdn/shop/files/Gemini_Generated_Image_dwawogdwawogdwaw_1.png?v=1772016121&width=700" alt="Herbal Preparation" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </motion.div>
                    <motion.div 
                      initial={{ y: -40 }}
                      whileInView={{ y: 0 }}
                      transition={{ duration: 1 }}
                      className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[3/4] mt-12"
                    >
                      <img src="https://images.pexels.com/photos/261735/pexels-photo-261735.jpeg" alt="Wellness Ritual" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </motion.div>
                  </div>
                  {/* Decorative Circle */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2">
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-secondary">The Protocol</span>
                  <div className="h-[1px] flex-grow bg-ink/5"></div>
                </div>
                
                <h2 className="text-6xl lg:text-7xl font-display mb-16 text-ink leading-[0.9] tracking-tighter">How It <br /><span className="italic font-light text-primary text-8xl">Works</span></h2>
                
                <div className="space-y-12">
                  {[
                    { title: "Choose Your Supplements", desc: "Choose your supplement based on your health needs." },
                    { title: "Integrate Daily", desc: "Take it daily as part of your routine." },
                    { title: "Feel the Transformation", desc: "Experience improved balance and overall wellness." }
                  ].map((step, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ x: 30, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.2 }}
                      className="flex gap-8 group"
                    >
                      <div className="flex-shrink-0 w-16 h-16 bg-accent text-primary rounded-2xl flex items-center justify-center text-2xl font-display group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                        0{i + 1}
                      </div>
                      <div className="pt-2">
                        <h4 className="text-2xl font-display mb-3 tracking-tight text-ink">{step.title}</h4>
                        <p className="text-muted text-sm leading-relaxed font-serif italic max-w-md">{step.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-20 bg-ink text-white px-14 py-6 rounded-full font-bold text-xs tracking-[0.2em] hover:bg-primary transition-all duration-500 uppercase shadow-2xl shadow-ink/20"
                >
                  Explore Products
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        {/* GLP-1 Section */}
        <section className="py-40 bg-ink relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -z-0 skew-x-[-12deg] translate-x-20"></div>
          <div className="absolute top-1/4 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-0 animate-pulse"></div>

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="lg:col-span-7"
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="h-[1px] w-12 bg-secondary"></span>
                  <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-secondary">Advanced Antioxidant Support</span>
                </div>
                
                <h2 className="text-6xl lg:text-8xl font-display text-white mb-10 leading-[0.85] tracking-tighter">
                  Premium <br />
<span className="italic font-light text-secondary">Resveratrol</span>
                </h2>
                
                <p className="text-xl text-white/60 mb-12 font-serif italic leading-relaxed max-w-xl border-l-2 border-secondary/20 pl-8">
                 Nutrivein Resveratrol delivers a plant-based antioxidant sourced from natural polyphenols. Designed for daily use, it supports overall wellness and fits easily into a consistent supplement routine.
                </p>
                
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                  {[
                    [
  { title: 'Antioxidant Support', desc: 'Helps protect cells from oxidative stress.' },
  { title: 'Heart Health', desc: 'Supports cardiovascular wellness.' },
  { title: 'Cognitive Support', desc: 'Supports brain health and function.' },
  { title: 'Daily Wellness', desc: 'Designed for consistent everyday use.' }
]
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 group">
                      <div className="w-2 h-2 bg-secondary rounded-full mt-2 group-hover:scale-150 transition-transform duration-500"></div>
                      <div>
                        <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-1">{item.title}</h4>
                        <p className="text-white/40 text-[10px] font-serif italic">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-secondary text-white px-14 py-6 rounded-full font-bold text-xs tracking-[0.2em] hover:bg-white hover:text-ink transition-all duration-500 uppercase shadow-2xl shadow-secondary/20"
                >
                  Shop Resveratrol
                </motion.button>
              </motion.div>
 
              <div className="lg:col-span-5 relative">
                <div className="grid grid-cols-2 gap-8">
                  <motion.div 
                    initial={{ y: 60 }}
                    whileInView={{ y: 0 }}
                    transition={{ duration: 1.2 }}
                    className="pt-20"
                  >
                    <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[2/3] relative group">
                      <img src="https://www.nutrivein.com/cdn/shop/files/02_12cd73b4-b714-45a8-8f5a-e95c152e08c6_540x.png?v=1731453361" alt="Supplement 1" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4s]" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent"></div>
                    </div>
                  </motion.div>
                  <motion.div 
                    initial={{ y: -60 }}
                    whileInView={{ y: 0 }}
                    transition={{ duration: 1.2 }}
                  >
                    <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[2/3] relative group">
                      <img src="https://www.nutrivein.com/cdn/shop/files/03_83b29bb3-c553-47fb-9303-0f69d09de99b_720x.png?v=1771701657" alt="Supplement 2" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[4s]" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent"></div>
                    </div>
                  </motion.div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-full w-40 h-40 flex flex-col items-center justify-center text-white text-center z-20">
                  <span className="text-[8px] font-bold uppercase tracking-widest mb-1">Plant</span>
                  <span className="text-2xl font-display italic">Based</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* <IngredientSpotlight />
        <ExtractionSection /> */}
        <JournalSection />
        <TikTokSection />

        {/* Call to Action Banner */}
        <section className="py-60 bg-ink relative overflow-hidden">
          <div className="absolute inset-0">
            <img src="https://images.pexels.com/photos/3764011/pexels-photo-3764011.jpeg" alt="Nature Dark" className="w-full h-full object-cover opacity-20" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink"></div>
          </div>
          
          <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center gap-4 mb-10">
                <div className="h-[1px] w-12 bg-secondary"></div>
                <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-secondary">Begin Your Transformation</span>
                <div className="h-[1px] w-12 bg-secondary"></div>
              </div>
              
              <h2 className="text-7xl lg:text-[120px] font-display text-white mb-16 leading-[0.85] tracking-tighter">
                Ready to Feel Your <br />
                <span className="italic font-light text-secondary">Absolute</span> Best?
              </h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-10">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white px-16 py-7 rounded-full font-bold text-xs tracking-[0.2em] hover:bg-white hover:text-ink transition-all duration-500 uppercase shadow-2xl"
                >
                  Shop Supplements
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent border border-white/20 text-white px-16 py-7 rounded-full font-bold text-xs tracking-[0.2em] hover:bg-white/10 transition-all duration-500 uppercase"
                >
                  Browse Bundles
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
