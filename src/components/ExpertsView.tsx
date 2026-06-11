import React from 'react';
import { motion } from 'motion/react';
import { TabId } from '../types';
import { COACHES, PROTOCOL_SCIENCE_BG } from '../data';
import AnimatedIcon from './AnimatedIcon';

interface ExpertsViewProps {
  onTabChange: (tab: TabId) => void;
}

export default function ExpertsView({ onTabChange }: ExpertsViewProps) {
  // Stagger reveal animation variants for ExpertsView
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 14,
      },
    },
  };

  const handleShare = (coachName: string) => {
    if (navigator.share) {
      navigator.share({
        title: `${coachName} - Vicky Fitness Elite Coach`,
        text: `Check out ${coachName}, elite strength & conditioning professional at Vicky Fitness.`,
        url: window.location.href
      }).catch(err => console.log(err));
    } else {
      alert(`Sharing profile for ${coachName}!`);
    }
  };

  return (
    <div className="w-full">
      {/* Immersive Hero */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <img
            alt="Black and white fitness background grid"
            className="w-full h-full object-cover filter brightness-[0.35] transition-transform duration-[10000ms] hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtMzrkQUqQrASGlp9wA5QkS-0gZA4zo8xyJy5g2QrSLC2gIwlY6M2EOlR5vHsDOpnRhvvFyN9Ph9Uj4VloOwWv1Jgqi50vzle8Is1qJsvSDY1dJDcEbQpFf9Qjh5X6Ebkntntu8UehCjZeiipr0LJEil1ClTZiQO6BOXff-fhvuEb0T9OlreYvyWLtOeAruSAwYgtkFPbQco1LOKJODPD2OSKjKeAfhY5lGQ2X-zuQg1Z4yb_4yo7Mp7AIAXgdWz6oLQ7u5H7PVkst"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="inline-block py-1.5 px-4 mb-4 border border-primary-fixed text-primary-fixed font-sans font-bold text-xs tracking-[0.2em] uppercase bg-primary-fixed/5 rounded-sm">
              Professional Coaching
            </span>
            <h1 className="font-headline text-[54px] sm:text-[72px] md:text-[96px] leading-none mb-6">
              THE ARCHITECTS OF <br />
              <span className="text-primary-fixed uppercase italic neon-text-glow font-bold">TRANSFORMATION</span>
            </h1>
            <p className="max-w-2xl mx-auto text-neutral-350 font-sans text-base md:text-lg mb-10 leading-relaxed">
              Train directly with the elite. Our coaches are more than general trainers—they are active specialists in structural performance, physiological loading, and muscular resilience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onTabChange('contact')}
                className="bg-primary-fixed text-black font-sans font-bold text-xs py-4 px-10 tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(202,243,0,0.35)] rounded-sm"
              >
                START YOUR JOURNEY
              </button>
              <button
                onClick={() => onTabChange('programs')}
                className="border border-white/20 text-[#e2e2e2] font-sans font-bold text-xs py-4 px-10 backdrop-blur-sm hover:bg-white/5 transition-all rounded-sm tracking-widest"
              >
                EXPLORE SPECIALTIES
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Counter Row */}
      <section className="py-16 border-y border-white/5 bg-surface-container-lowest">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center select-none">
          <div className="space-y-1">
            <div className="font-headline text-primary-fixed text-5xl md:text-6xl font-bold">5000+</div>
            <div className="font-sans font-bold text-[10px] uppercase tracking-wider text-neutral-450">Hours Coached</div>
          </div>
          <div className="space-y-1">
            <div className="font-headline text-primary-fixed text-5xl md:text-6xl font-bold">98%</div>
            <div className="font-sans font-bold text-[10px] uppercase tracking-wider text-neutral-450">Client Success</div>
          </div>
          <div className="space-y-1">
            <div className="font-headline text-primary-fixed text-5xl md:text-6xl font-bold">15+</div>
            <div className="font-sans font-bold text-[10px] uppercase tracking-wider text-neutral-450">Certified Specialties</div>
          </div>
          <div className="space-y-1">
            <div className="font-headline text-primary-fixed text-5xl md:text-6xl font-bold">24/7</div>
            <div className="font-sans font-bold text-[10px] uppercase tracking-wider text-neutral-450">Expert Support</div>
          </div>
        </div>
      </section>

      {/* Meet Our Experts Profiles Cards block */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-2">
            <h2 className="font-headline text-4xl md:text-5xl text-white uppercase leading-none">MEET THE ELITE</h2>
            <div className="h-1 w-24 bg-primary-fixed"></div>
          </div>
          <p className="max-w-md text-neutral-400 font-sans text-sm">
            Each physical training specialist is hand-selected strictly for objective athletic results and unwavering dedication to evidence-based protocols.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {COACHES.map((coach, i) => (
            <motion.div
              variants={itemVariants}
              key={i}
              className="glass-card flex flex-col group overflow-hidden rounded-sm border border-white/5 hover:border-primary-fixed/45 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] transition-all duration-300"
            >
              <div className="relative h-[420px] overflow-hidden">
                <img
                  alt={coach.name}
                  className="w-full h-full object-cover transition-all duration-700 rounded-t-sm group-hover:scale-110"
                  src={coach.image}
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#131313] via-[#131313]/55 to-transparent pt-12">
                  <h3 className="font-headline text-3xl text-primary-fixed mb-1 uppercase tracking-wide">{coach.name}</h3>
                  <p className="text-white font-sans font-bold text-xs uppercase tracking-widest">{coach.role}</p>
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between bg-surface-container-low/40">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-sans font-bold text-neutral-400 uppercase tracking-wider">
                    <span>{coach.experience}</span>
                    <span className="text-primary-fixed flex gap-1 select-none items-center">
                      {coach.iconSet?.map((ico, idx) => (
                        <AnimatedIcon key={idx} name={ico} size={14} className="text-[#caf300]" />
                      ))}
                    </span>
                  </div>
                  <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                    {coach.bio}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {coach.specialties.map((spec, sIdx) => (
                      <span key={sIdx} className="px-3 py-1 bg-surface-container-high text-primary-fixed text-[10px] font-sans font-bold rounded-full tracking-wider">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex justify-between items-center pt-6 border-t border-white/5">
                  <button
                    onClick={() => onTabChange('contact')}
                    className="text-primary-fixed font-sans font-bold text-xs hover:underline tracking-widest uppercase"
                  >
                    Confirm Booking
                  </button>
                  <button
                    id={`share-coach-${coach.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => handleShare(coach.name)}
                    className="text-neutral-400 hover:text-primary-fixed transition-colors"
                  >
                    <AnimatedIcon name="share" size={16} className="" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* The Vicky Advantage Bento block */}
      <section className="py-24 bg-surface-container-lowest border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">THE VICKY ADVANTAGE</h2>
            <p className="text-neutral-400 font-sans text-sm max-w-md mx-auto">
              We eliminate static guess-work by bridging structural coaching with actual performance telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-8 glass-card p-10 flex flex-col justify-end relative overflow-hidden group rounded-sm min-h-[280px]">
              <div className="absolute inset-0 z-0 opacity-15 transition-opacity group-hover:opacity-20 pointer-events-none">
                <img
                  alt="Clinical metrics equipment interface"
                  className="w-full h-full object-cover filter contrast-110 group-hover:scale-105 transition-transform duration-700"
                  src={PROTOCOL_SCIENCE_BG}
                />
              </div>
              <div className="relative z-10 space-y-4">
                <AnimatedIcon name="biotech" size={40} className="text-primary-fixed" />
                <h3 className="font-headline text-2xl uppercase tracking-widest text-white">Science-Based Protocols</h3>
                <p className="text-xs font-sans text-neutral-400 max-w-md leading-relaxed">
                  Every structural lift series is monitored. Access fully checked recovery milestones, heart latency charts, and load maps curated for your physiological outline.
                </p>
              </div>
            </div>

            <div className="md:col-span-4 glass-card p-10 flex flex-col justify-center text-center bg-primary-fixed/5 rounded-sm min-h-[280px]">
              <AnimatedIcon name="psychology" size={48} className="mb-6 text-primary-fixed mx-auto" />
              <h3 className="font-headline text-2xl uppercase tracking-widest text-white mb-2">Mental Conditioning</h3>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                We reinforce focus, eliminate somatic avoidance patterns, and build absolute mental sovereignty required to execute high-weight load bounds.
              </p>
            </div>

            <div className="md:col-span-4 glass-card p-10 border-l-4 border-l-primary-fixed rounded-sm min-h-[180px]">
              <h3 className="font-headline text-2xl uppercase tracking-widest text-white mb-2">1-on-1 Focus</h3>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                Uncompromising attention to individual form. Your coach remains your direct structural partner, correcting mechanical slips in real time.
              </p>
            </div>

            <div className="md:col-span-8 glass-card p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 rounded-sm min-h-[180px]">
              <AnimatedIcon name="bar_chart" size={40} className="text-primary-fixed shrink-0" />
              <div className="space-y-2">
                <h3 className="font-headline text-2xl uppercase tracking-widest text-white">Personalized Tracking Loops</h3>
                <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                  Utilize our comprehensive checked progress loops. Track body recomposition values, functional output progression, and mechanical accuracy benchmarks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Achievements list */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="flex items-center gap-6 mb-16 select-none font-headline text-4xl text-white">
          <h2 className="uppercase whitespace-nowrap">TEAM ACHIEVEMENTS</h2>
          <div className="h-[1px] w-full bg-white/10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex gap-6 items-start">
            <span className="text-primary-fixed font-headline text-5xl opacity-35 font-bold">01</span>
            <div className="space-y-1">
              <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider">IFBB PRO LEAGUE</h4>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                Our lead coaches hold active professional cards alongside podium finishes across prestigious national and international physical showcases.
              </p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <span className="text-primary-fixed font-headline text-5xl opacity-35 font-bold">02</span>
            <div className="space-y-1">
              <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider">WORLD RECORD HOLDERS</h4>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                Powering and monitoring titleholders in both raw and equipped heavy powerlifting divisions. High benchmarks verified.
              </p>
            </div>
          </div>
          <div className="flex gap-6 items-start">
            <span className="text-primary-fixed font-headline text-5xl opacity-35 font-bold">03</span>
            <div className="space-y-1">
              <h4 className="font-sans font-bold text-xs text-white uppercase tracking-wider">PUBLISHED RESEARCH</h4>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                Our training architects actively read and write protocols featured in athletic development and performance nutrition reviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet our coaches level up final CTA */}
      <section className="py-24 text-center max-w-4xl mx-auto px-6 relative overflow-hidden">
        <div className="border border-white/10 bg-[#121212]/80 backdrop-blur-md p-12 md:p-24 rounded-sm space-y-8 relative">
          <div className="absolute top-0 left-0 w-24 h-24 bg-primary-fixed/5 blur-3xl pointer-events-none"></div>
          <h2 className="font-headline text-5xl md:text-7xl leading-none text-white uppercase font-bold tracking-tight">
            READY TO <span className="text-primary-fixed italic font-bold">LEVEL UP?</span>
          </h2>
          <p className="font-sans text-neutral-400 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            Eliminate all guess-work. Secure a dedicated 1-on-1 performance companion and fast-track physical adaptation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onTabChange('contact')}
              className="bg-primary-fixed text-black font-sans font-bold text-xs uppercase tracking-widest py-4 px-10 rounded-sm hover:scale-105 transition-all shadow-[0_0_20px_rgba(202,243,0,0.3)] active:scale-95 hover:shadow-[0_0_35px_rgba(202,243,0,0.5)]"
            >
              BOOK A PERSONAL TRAINER
            </button>
            <button
              onClick={() => onTabChange('programs')}
              className="border border-white/20 text-white font-sans font-bold text-xs uppercase tracking-widest py-4 px-10 hover:border-primary-fixed transition-all rounded-sm"
            >
              VIEW LIFTING PATHWAYS
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
