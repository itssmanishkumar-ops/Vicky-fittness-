import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TabId } from '../types';
import { GALLERY_ITEMS, GALLERY_MAIN_BG } from '../data';
import AnimatedIcon from './AnimatedIcon';

interface GalleryViewProps {
  onTabChange: (tab: TabId) => void;
}

const CATEGORIES = ["ALL ACCESS", "THE STUDIO", "EQUIPMENT", "SESSIONS", "ATMOSPHERE"];

export default function GalleryView({ onTabChange }: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState("ALL ACCESS");
  const [sliderVal, setSliderVal] = useState(50);

  // Filter gallery items
  const filteredItems = selectedCategory === "ALL ACCESS"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <div className="w-full">
      {/* Immersive Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Premium gym floor outline"
            className="w-full h-full object-cover filter brightness-[0.4] grayscale scale-102"
            src={GALLERY_MAIN_BG}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background"></div>
        </div>

        <div className="relative z-10 px-6 text-center max-w-5xl mx-auto pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-primary-fixed font-sans font-bold tracking-[0.4em] uppercase text-xs">
              The Workspace Gallery
            </span>
            <h1 className="font-headline text-[64px] sm:text-[80px] md:text-[120px] text-white leading-none tracking-tight">
              PURE <span className="text-primary-fixed uppercase italic neon-text-glow font-bold">STRENGTH</span> VISUALIZED
            </h1>
            <p className="font-sans text-neutral-300 text-sm md:text-base max-w-xl mx-auto opacity-80 leading-relaxed">
              A meticulously curated glimpse inside our physical workspace. Every plate weight, iron rack, and knurling segment is engineered for exact athletic outcomes.
            </p>
            <div className="w-px h-24 bg-gradient-to-b from-primary-fixed to-transparent mx-auto mt-6"></div>
          </motion.div>
        </div>
      </section>

      {/* Categories Toolbar & Filtered Grid */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        {/* Category horizontal scrolling bar */}
        <div className="flex items-center justify-start md:justify-center mb-16 border-b border-white/5 pb-6 overflow-x-auto select-none gap-8 sm:gap-12 scrollbar-none">
          {CATEGORIES.map((cat, i) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={i}
                id={`gallery-cat-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`font-headline text-2xl uppercase tracking-wider shrink-0 transition-all ${
                  isSelected ? 'text-primary-fixed font-bold' : 'text-neutral-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              // We layout different dimensions based on bento positions or defaults
              const isLarge = index === 0 || index === 2;
              const spanClass = isLarge ? "md:col-span-8 aspect-[16/10]" : "md:col-span-4 aspect-square md:aspect-auto h-[320px]";

              return (
                <motion.div
                  key={`${item.title}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className={`${spanClass} overflow-hidden group border border-white/5 bg-surface-container rounded-sm`}
                >
                  <div className="relative w-full h-full overflow-hidden">
                    <img
                      alt={item.title}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-103 transition-all duration-700 pointer-events-none"
                      src={item.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                      <span className="text-[10px] text-primary-fixed font-bold tracking-widest uppercase mb-1">{item.category}</span>
                      <h4 className="font-headline text-2xl text-white uppercase tracking-wider">{item.title}</h4>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Interactive before-after slider */}
      <section className="py-24 bg-surface-container-lowest border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 gap-8">
            <h2 className="font-headline text-5xl sm:text-6xl md:text-8xl leading-none text-white tracking-tight">
              THE <br /> <span className="text-primary-fixed uppercase italic font-bold">EVOLUTION</span>
            </h2>
            <div className="max-w-md">
              <p className="font-sans text-neutral-400 text-sm leading-relaxed">
                Objective physical evidence of our systematically calibrated training patterns. Zero artificial intervention. Pure calculated progression.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Slide Comparison Segment */}
            <div className="relative aspect-[4/5] overflow-hidden bg-surface-container border border-white/5 select-none rounded-sm h-[500px]">
              {/* After image container (base layer) */}
              <img
                alt="After transformation"
                className="absolute inset-0 w-full h-full object-cover filter contrast-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSSddvTRMOcP4TWnqS9cc6MDCPOYwPeLoan38adUN8kf5Q6hqCMjYBym4BSqyMmDhbvEStmXAk_LmN9KsHCAg5JzBTfVlmxOLs-zPEwf41Wio8NNyCC_iDfX0mbY4j4z0K1Aqzhm1zaaPBbp_5LfDElVXwHyH5lC2QhHeqLvCvs9QXXM4sOfS899QISosbnn66Ot5i6A648NsohXfuHWZmAubrR1uVKvqZFdZAnbIkha9B423rcXZRKe-D0b7ibPRjq8z4nihhvFcm"
              />
              <div className="absolute top-4 right-4 z-20 bg-primary-fixed text-black text-[10px] font-sans font-bold uppercase tracking-widest py-1 px-3">
                AFTER
              </div>

              {/* Before image container (clipped element) */}
              <div
                className="absolute inset-y-0 left-0 right-0 z-10 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderVal}% 0 0)` }}
              >
                <img
                  alt="Before transformation"
                  className="absolute inset-y-0 left-0 w-full h-[500px] object-cover filter grayscale contrast-125 opacity-70"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSSddvTRMOcP4TWnqS9cc6MDCPOYwPeLoan38adUN8kf5Q6hqCMjYBym4BSqyMmDhbvEStmXAk_LmN9KsHCAg5JzBTfVlmxOLs-zPEwf41Wio8NNyCC_iDfX0mbY4j4z0K1Aqzhm1zaaPBbp_5LfDElVXwHyH5lC2QhHeqLvCvs9QXXM4sOfS899QISosbnn66Ot5i6A648NsohXfuHWZmAubrR1uVKvqZFdZAnbIkha9B423rcXZRKe-D0b7ibPRjq8z4nihhvFcm"
                  style={{ minWidth: '400px', width: '100%', height: '100%' }}
                />
                <div className="absolute top-4 left-4 z-20 bg-neutral-800 text-neutral-300 text-[10px] font-sans font-bold uppercase tracking-widest py-1 px-3">
                  BEFORE
                </div>
              </div>

              {/* Input range overlaying */}
              <input
                id="after-before-range"
                value={sliderVal}
                min="0"
                max="100"
                onChange={(e) => setSliderVal(parseInt(e.target.value))}
                className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize"
                type="range"
              />

              {/* Central Divider Bar */}
              <div
                className="absolute inset-y-0 w-0.5 bg-primary-fixed z-15 pointer-events-none"
                style={{ left: `${sliderVal}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black border border-primary-fixed flex items-center justify-center text-primary-fixed shadow-md shadow-black/80">
                  <AnimatedIcon name="unfold_more" size={16} className="text-primary-fixed" />
                </div>
              </div>

              {/* Hint badge */}
              <div className="absolute bottom-6 left-6 z-20 font-sans font-bold text-white/50 text-[10px] tracking-widest uppercase">
                Slide to compare
              </div>
            </div>

            {/* Profiles & Statistics */}
            <div className="space-y-6 lg:pl-16">
              <span className="text-primary-fixed font-sans font-bold text-xs uppercase tracking-widest block">
                Project Zero to Hero
              </span>
              <h3 className="font-headline text-5xl md:text-6xl text-white leading-none">
                ALEXANDER <br /> STEELE
              </h3>
              <p className="font-sans text-neutral-400 text-sm md:text-base leading-relaxed italic border-l-2 border-primary-fixed pl-6 py-2">
                "The customized structural mapping provided was exactly what I lacked. 24 weeks of consistency translated directly indices of peak strength."
              </p>

              <div className="flex gap-12 font-headline text-2xl pt-4">
                <div>
                  <span className="text-neutral-500 text-xs font-sans font-bold block mb-1">DURATION</span>
                  180 DAYS
                </div>
                <div>
                  <span className="text-neutral-500 text-xs font-sans font-bold block mb-1">FAT LOSS</span>
                  -14.2% BODYFAT
                </div>
                <div>
                  <span className="text-neutral-500 text-xs font-sans font-bold block mb-1">STRENGTH</span>
                  +45kg SQUAT max
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Julian Vance Immersive quote */}
      <section className="py-24 relative min-h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-primary-fixed/[0.03] select-none pointer-events-none z-0"></div>
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <AnimatedIcon name="keyboarddoublearrowdown" size={48} className="text-primary-fixed opacity-30 select-none mx-auto animate-bounce" />
          <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl text-white leading-tight">
            "THIS IS NOT A GYM. IT IS A <span className="text-primary-fixed uppercase italic font-bold">SANCTUARY</span> FOR THOSE WHO SEEK THE ABSOLUTE BEST VERSION OF THEMSELVES."
          </h2>
          <p className="text-xs font-sans font-bold tracking-[0.25em] text-neutral-450 uppercase">
            — Julian Vance, Elite Lifter
          </p>
        </div>
      </section>

      {/* Simplified Instagram digital pulse grid */}
      <section className="py-24 border-t border-white/5 bg-black">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-baseline mb-12 gap-2">
            <h2 className="font-headline text-3xl tracking-widest text-white uppercase">DIGITAL PULSE</h2>
            <a
              href="https://instagram.com/vicky__fitness07"
              target="_blank"
              rel="noreferrer"
              className="font-sans font-bold text-xs text-primary-fixed hover:text-white transition-colors"
            >
              @VICKY__FITNESS07
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="aspect-square bg-surface-container overflow-hidden group rounded-sm border border-white/5">
              <img
                alt="Social item 1"
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGsTCSnYHHXbNR0ws1gY4aunW5rtCgo-XMfFT1lCf5DnhWat2ZBb1j5tjND2rWaHSiOqlLY17BoyY3XUA3RJ5H6LU4FC-n5tmcDpkfQid542nQAUDPzJnXSoRJLcJnSP_-yCsy9Y36wbZ7EDLtBh-qG1d1UGU3luIjvgpzP4Ev06lB681qb-HZpL0HS9aFwxUneChuvIHujjRe5zxXD-D086RO1ZzLMtuN0rFm2G8A1srUlj4TKvvHTL_MbLrNbuffoBlWKmNun8zr"
              />
            </div>
            <div className="aspect-square bg-surface-container overflow-hidden group rounded-sm border border-white/5">
              <img
                alt="Social item 2"
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBtY-F5Duy13dEHIeP1qmpxqdUhVrAfw5WWvSQkVWz1xK5K5JLuPOH3dw9pNht7gEm1xllXFHKt7QzdqP27OWRzuj9mH9t0HjADjQlIPZBPfi2Kn6fAidGgTL0uuzwmD61v4oKIqKQHGTqXzpYTAzOoqRj_q_NQPZCD7pqa1QSERQX9v_RHLwoyZeFg85bO84_tk02w5FqsrVxU3vslHryqtemJ0XZ_NJMB9-SP9vl_JuM_--TQp9X68vuj72zXacd6o5tEJS71oQ0"
              />
            </div>
            <div className="aspect-square bg-surface-container overflow-hidden group rounded-sm border border-white/5">
              <img
                alt="Social item 3"
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                src={GALLERY_MAIN_BG}
              />
            </div>
            <div className="aspect-square bg-surface-container overflow-hidden group rounded-sm border border-white/5">
              <img
                alt="Social item 4"
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 pointer-events-none"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSSddvTRMOcP4TWnqS9cc6MDCPOYwPeLoan38adUN8kf5Q6hqCMjYBym4BSqyMmDhbvEStmXAk_LmN9KsHCAg5JzBTfVlmxOLs-zPEwf41Wio8NNyCC_iDfX0mbY4j4z0K1Aqzhm1zaaPBbp_5LfDElVXwHyH5lC2QhHeqLvCvs9QXXM4sOfS899QISosbnn66Ot5i6A648NsohXfuHWZmAubrR1uVKvqZFdZAnbIkha9B423rcXZRKe-D0b7ibPRjq8z4nihhvFcm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Minimalistic Transformation CTA */}
      <section className="py-32 bg-black border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-12">
          <h2 className="font-headline text-5xl sm:text-[6.5vw] text-white leading-none tracking-tighter">
            WRITE YOUR <span className="text-primary-fixed italic font-bold">LEGACY</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => onTabChange('contact')}
              className="bg-primary-fixed text-black font-sans font-bold text-xs uppercase tracking-widest py-5 px-12 transition-transform hover:-translate-y-1 rounded-sm shadow-[0_0_20px_rgba(202,243,0,0.25)]"
            >
              JOIN THE RANK
            </button>
            <button
              onClick={() => onTabChange('contact')}
              className="border border-white/20 text-white hover:border-primary-fixed hover:text-primary-fixed transition-all font-sans font-bold text-xs uppercase tracking-widest py-5 px-12 rounded-sm"
            >
              FREE CONSULTATION
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
