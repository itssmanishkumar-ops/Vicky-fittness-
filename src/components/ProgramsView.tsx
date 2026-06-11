import React from 'react';
import { motion } from 'motion/react';
import { TabId } from '../types';
import { PROGRAMS, PROTOCOL_COACH_IMAGE, PROTOCOL_SCIENCE_BG } from '../data';
import AnimatedIcon from './AnimatedIcon';

interface ProgramsViewProps {
  onTabChange: (tab: TabId) => void;
}

export default function ProgramsView({ onTabChange }: ProgramsViewProps) {
  // Stagger reveal animation variants for ProgramsView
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

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50 z-10"></div>
          <img
            className="w-full h-full object-cover filter contrast-110 brightness-50 scale-100 hover:scale-105 transition-transform duration-[10000ms] ease-out"
            alt="Cinematic luxury gym interior at night"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBofe8lZ_b_KpMWQ-htQIYHS01YPg-QaTuafHXqO2zKdrxJrXmSR4QticsUinVbtwnjSVkGPvQZxS8qTEY9r0AhQxm8D4vv8oJaX6ovhX3npTGlNZTE0rXFTBEj90CihTth5Hovxym0Ht5UHz193uPR2PRrXS26bHWnQt5UtmCMghg6R7sOrYESM9SJHAbw9yQmzcqsItsa8tAiJBP8a7D3gt3AszqFrAGtkgOa1H8RIz5NSWXVNTgWs5m8dbrV7oemSQNkEnBua8tZ"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="font-headline text-[64px] sm:text-[80px] md:text-[120px] text-white leading-none tracking-tight">
              DOMINATE <span className="text-primary-fixed uppercase italic neon-text-glow font-bold">YOUR GOALS</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl font-sans text-neutral-300 max-w-2xl mx-auto leading-relaxed">
              Specialized training programs engineered strictly for elite performance output. Raw mechanical force meets premium discipline in our high-octane training environment.
            </p>
            <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#programs-grid"
                className="bg-primary-fixed text-black font-sans font-bold text-xs uppercase tracking-widest py-4 px-10 transition-all hover:scale-105 rounded-sm hover:shadow-[0_0_25px_rgba(202,243,0,0.4)]"
              >
                Explore Programs
              </a>
              <button
                onClick={() => onTabChange('contact')}
                className="border border-primary-fixed text-primary-fixed font-sans font-bold text-xs uppercase tracking-widest py-4 px-10 backdrop-blur-sm hover:bg-primary-fixed/10 transition-all rounded-sm"
              >
                Free Assessment
              </button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-25 text-primary-fixed select-none pointer-events-none">
          <AnimatedIcon name="keyboarddoublearrowdown" size={36} className="text-primary-fixed" />
        </div>
      </section>

      {/* Programs Cards Grid */}
      <section className="py-24 max-w-6xl mx-auto px-6" id="programs-grid">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-2">
            <span className="text-primary-fixed font-bold uppercase tracking-[0.3em] text-xs">Elite Training Tracks</span>
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">CHOOSE YOUR DISCIPLINE</h2>
          </div>
          <p className="text-neutral-400 font-sans text-sm max-w-xs border-l-2 border-primary-fixed pl-4">
            Tailored physiological protocols designed strictly by world-class coaches for aesthetic and metabolic sovereignty.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PROGRAMS.map((prog, i) => (
            <motion.div
              variants={itemVariants}
              key={i}
              className="glass-card p-8 rounded-sm group border border-white/5 hover:border-primary-fixed hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-6">
                <div className="w-14 h-14 bg-primary-fixed/10 group-hover:bg-primary-fixed/20 rounded-full flex items-center justify-center transition-colors">
                  <AnimatedIcon name={prog.icon} size={30} className="text-primary-fixed" />
                </div>
                <div>
                  <h3 className="font-headline text-2xl uppercase text-white mb-2 group-hover:text-primary-fixed transition-colors">{prog.title}</h3>
                  <p className="text-xs font-sans text-neutral-400 leading-relaxed line-clamp-3">{prog.description}</p>
                </div>
              </div>
              <button
                onClick={() => onTabChange('contact')}
                className="mt-8 flex items-center gap-2 text-primary-fixed font-sans font-bold text-xs group-hover:gap-4 transition-all tracking-widest mt-auto self-start"
              >
                VIEW DETAILS <AnimatedIcon name="arrowright" size={14} className="text-primary-fixed" />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Choose Vicky Protocol (Bento Style) */}
      <section className="py-24 bg-surface-container-lowest border-y border-white/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <h2 className="font-headline text-4xl md:text-5xl text-white text-center mb-16 uppercase">
            WHY CHOOSE THE <span className="text-primary-fixed italic font-bold">VICKY PROTOCOL?</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 glass-card p-10 rounded-sm flex flex-col justify-end min-h-[300px] relative group overflow-hidden">
              <img
                className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                alt="Expert coaching feedback session"
                src={PROTOCOL_COACH_IMAGE}
              />
              <div className="relative z-10 space-y-2">
                <h3 className="font-headline text-2xl text-white uppercase font-bold">Expert Coaching</h3>
                <p className="text-xs font-sans text-neutral-300 leading-relaxed">
                  Direct somatic mapping from trainers who compete internationally. No generic, automated templates—pure focused training strategy.
                </p>
              </div>
            </div>

            <div className="glass-card p-10 rounded-sm border-glow flex flex-col justify-between">
              <AnimatedIcon name="science" size={48} className="mb-6 text-primary-fixed" />
              <div className="space-y-2">
                <h3 className="font-headline text-2xl text-white uppercase">Scientifically Backed</h3>
                <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                  Every set intensity, interval break, and reload metric is calibrated systematically alongside physiological indicators.
                </p>
              </div>
            </div>

            <div className="glass-card p-10 rounded-sm border-glow flex flex-col justify-between">
              <AnimatedIcon name="health_and_safety" size={48} className="mb-6 text-primary-fixed" />
              <div className="space-y-2">
                <h3 className="font-headline text-2xl text-white uppercase">Elite Recovery</h3>
                <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                  Access local therapy tracking, mechanical soft-tissue advice, and structural decompression guides checklist.
                </p>
              </div>
            </div>

            <div className="md:col-span-4 glass-card p-8 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between border-glow gap-4">
              <div>
                <h3 className="font-headline text-2xl text-white uppercase">The Community of Lions</h3>
                <p className="text-xs font-sans text-neutral-400 leading-relaxed">
                  Surround your training sessions with uncompromising lifters who reject average results and drive peak execution standards.
                </p>
              </div>
              <div className="flex -space-x-4 shrink-0">
                <div className="w-12 h-12 rounded-full border-2 border-[#131313] bg-neutral-800"></div>
                <div className="w-12 h-12 rounded-full border-2 border-[#131313] bg-neutral-700"></div>
                <div className="w-12 h-12 rounded-full border-2 border-[#131313] bg-neutral-600"></div>
                <div className="w-12 h-12 rounded-full border-2 border-[#131313] bg-primary-fixed flex items-center justify-center text-black font-bold text-xs font-sans">
                  +500
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Feature Comparison matrix table */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 space-y-2">
          <h2 className="font-headline text-4xl md:text-5xl text-white uppercase">PROGRAM COMPARISON</h2>
          <p className="text-[#c5c9ac] font-sans text-xs">Analyze the exact access boundaries of each membership division.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-6 px-4 font-headline text-white text-xl uppercase tracking-wider">FEATURES</th>
                <th className="py-6 px-4 font-headline text-neutral-400 text-xl text-center uppercase tracking-wider">BASIC</th>
                <th className="py-6 px-4 font-headline text-primary-fixed text-2xl text-center uppercase tracking-wider bg-white/[0.02]">PRO</th>
                <th className="py-6 px-4 font-headline text-white text-xl text-center uppercase tracking-wider">ELITE</th>
              </tr>
            </thead>
            <tbody className="font-sans text-sm">
              <tr className="border-b border-white/5 hover:bg-white/[0.01]">
                <td className="py-6 px-4 text-white font-medium">Full Gym Floor Access</td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
                <td className="py-6 px-4 text-center bg-white/[0.02]"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/[0.01]">
                <td className="py-6 px-4 text-white font-medium">Custom Gym Workouts</td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="x" size={18} className="text-neutral-600 mx-auto" /></td>
                <td className="py-6 px-4 text-center bg-white/[0.02]"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/[0.01]">
                <td className="py-6 px-4 text-white font-medium">Dedicated Nutrition Planner</td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="x" size={18} className="text-neutral-600 mx-auto" /></td>
                <td className="py-6 px-4 text-center bg-white/[0.02]"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/[0.01]">
                <td className="py-6 px-4 text-white font-medium">1-on-1 Coaching Interactions</td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="x" size={18} className="text-neutral-600 mx-auto" /></td>
                <td className="py-6 px-4 text-center bg-white/[0.02] text-xs font-semibold text-neutral-300">2 Sessions / Mo</td>
                <td className="py-6 px-4 text-center text-primary-fixed font-bold text-xs uppercase tracking-wider">Unlimited Access</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/[0.01]">
                <td className="py-6 px-4 text-white font-medium">Elite Recovery Suite Access</td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="x" size={18} className="text-neutral-600 mx-auto" /></td>
                <td className="py-6 px-4 text-center bg-white/[0.02]"><AnimatedIcon name="x" size={18} className="text-neutral-600 mx-auto" /></td>
                <td className="py-6 px-4 text-center"><AnimatedIcon name="check" size={18} className="text-primary-fixed mx-auto" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing Tiers cards */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic card */}
            <div className="glass-card p-8 rounded-sm flex flex-col justify-between hover:border-primary-fixed/20">
              <div className="space-y-4">
                <span className="font-headline text-2xl text-white uppercase tracking-wider">Basic Tier</span>
                <div className="flex items-baseline py-2">
                  <span className="text-4xl font-sans font-bold text-white">₹1,499</span>
                  <span className="text-xs text-neutral-500 font-sans ml-1">/mo</span>
                </div>
                <div className="w-10 h-0.5 bg-neutral-700"></div>
                <ul className="space-y-3 font-sans text-xs text-neutral-450 pt-2">
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Gym floor structural access</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Core plate stacks</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Locker facilities</li>
                </ul>
              </div>
              <button
                onClick={() => onTabChange('contact')}
                className="w-full mt-8 py-3 border border-white/10 hover:border-primary-fixed text-white hover:text-black hover:bg-primary-fixed transition-all font-sans font-bold text-xs uppercase tracking-widest rounded-sm"
              >
                Get Started
              </button>
            </div>

            {/* Pro Card */}
            <div className="glass-card p-8 rounded-sm flex flex-col justify-between border-primary-fixed border-2 scale-105 bg-surface-container shadow-[0_0_35px_rgba(202,243,0,0.15)] relative">
              <div className="absolute -top-3 right-6 bg-primary-fixed text-black font-sans font-bold text-[9px] uppercase tracking-widest py-1 px-3 rounded-full">
                Highly Recommended
              </div>
              <div className="space-y-4">
                <span className="font-headline text-2xl text-primary-fixed uppercase tracking-wider">Pro Tracker</span>
                <div className="flex items-baseline py-2">
                  <span className="text-4xl font-sans font-bold text-white">₹2,999</span>
                  <span className="text-xs text-neutral-400 font-sans ml-1">/mo</span>
                </div>
                <div className="w-10 h-0.5 bg-primary-fixed/40"></div>
                <ul className="space-y-3 font-sans text-xs text-neutral-200 pt-2 font-medium">
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> 100% Floor &amp; Locker Access</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Personalized metabolic diet tracking</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Custom coaching check-in checklist</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> 2 1-on-1 PT sessions / month</li>
                </ul>
              </div>
              <button
                onClick={() => onTabChange('contact')}
                className="w-full mt-8 py-3 bg-primary-fixed text-black font-sans font-bold text-xs uppercase tracking-widest rounded-sm hover:brightness-110 shadow-lg shadow-primary-fixed/20"
              >
                Select Pro Track
              </button>
            </div>

            {/* Elite Card */}
            <div className="glass-card p-8 rounded-sm flex flex-col justify-between hover:border-primary-fixed/20">
              <div className="space-y-4">
                <span className="font-headline text-2xl text-white uppercase tracking-wider">Elite Legacy</span>
                <div className="flex items-baseline py-2">
                  <span className="text-4xl font-sans font-bold text-white">₹14,999</span>
                  <span className="text-xs text-neutral-500 font-sans ml-1">/year</span>
                </div>
                <div className="w-10 h-0.5 bg-neutral-700"></div>
                <ul className="space-y-3 font-sans text-xs text-neutral-450 pt-2">
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> 24/7 Priority Pass &amp; Locker</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Unlimited 1-on-1 personal coaches</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Complete recovery &amp; saunas</li>
                  <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed text-xs shrink-0" /> Biometric feedback metrics</li>
                </ul>
              </div>
              <button
                onClick={() => onTabChange('contact')}
                className="w-full mt-8 py-3 border border-white/10 hover:border-primary-fixed text-white hover:text-black hover:bg-primary-fixed transition-all font-sans font-bold text-xs uppercase tracking-widest rounded-sm"
              >
                Register Elite
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL Immersive program assessment CTA */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="relative bg-surface-container rounded-sm p-12 md:p-24 overflow-hidden text-center border border-white/5">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover opacity-25 filter brightness-50 pointer-events-none hover:scale-105 transition-transform duration-1000"
              alt="Gym floor heavy dumbbells background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrH0TMf3VDKW6vwOizkkNefJ5NFso8m4qn5HQq5JL34yi_5yw-voRpAR_ZdqWTkx4f38_yLtNdFYCU4qUcq4WHzcmwLDjoB01j8Yg4p8DIOwCE8Eat09bzAoeZUc5za4PzyJjVnSWbQCW_jfRHLYaKXrITtCYuAgvGxnm_CmJIsKO5Yb4t-bpilwrdK3mA8Hnyu5oW5R2fk781ziaxLFkQlh5ihE2pKaLXfvq0kKLBn4Tmwe0SYWAgVbTmQkeDTpwIk88ixtI3KsSx"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80 pointer-events-none"></div>
          </div>

          <div className="relative z-10 space-y-6">
            <h2 className="font-headline text-4xl md:text-5xl text-white uppercase font-bold tracking-wider">
              READY TO REWRITE YOUR LIMITS?
            </h2>
            <p className="text-neutral-400 font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              The first and most vital threshold to physical dominance is a professional somatic assessment. Confirm a calibration slot with our head coach today.
            </p>
            <button
              onClick={() => onTabChange('contact')}
              className="bg-primary-fixed text-black font-sans font-bold text-xs uppercase tracking-widest py-4 px-10 rounded-sm hover:scale-105 transition-all shadow-xl shadow-primary-fixed/30 active:scale-95 hover:shadow-[0_0_35px_rgba(202,243,0,0.5)]"
            >
              Book a Fitness Assessment
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
