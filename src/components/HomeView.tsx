import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TabId } from '../types';
import { PROGRAMS, COACHES, TESTIMONIALS, FAQS, MEMBERSHIP_PLANS, PREMIUM_FACILITIES, HERO_BG } from '../data';
import AnimatedIcon from './AnimatedIcon';

interface HomeViewProps {
  onTabChange: (tab: TabId) => void;
}

export default function HomeView({ onTabChange }: HomeViewProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Stagger reveal animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 75,
        damping: 14,
      },
    },
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Intense bodybuilder back workout"
            className="w-full h-full object-cover"
            src={HERO_BG}
          />
          <div className="absolute inset-0 bg-black/75"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 w-full pt-12 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 max-w-4xl"
          >
            <h1 className="font-headline text-[58px] sm:text-[72px] md:text-[96px] leading-none uppercase tracking-tight text-white">
              Transform Your <span className="text-primary-fixed uppercase italic neon-text-glow font-bold">Body</span>.<br />
              Transform Your <span className="text-primary-fixed uppercase italic neon-text-glow font-bold">Life</span>.
            </h1>
            <p className="text-lg md:text-xl font-sans text-[#c5c9ac] max-w-2xl leading-relaxed">
              The absolute standard for elite training and physique transformation in Motihari. We blend raw athletic energy with premium exclusivity to help you dominate your goals.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                id="cta-join-hero"
                onClick={() => onTabChange('contact')}
                className="bg-primary-fixed text-black font-bold uppercase py-4 px-10 rounded-sm hover:scale-105 transition-all text-sm font-sans tracking-wider hover:shadow-[0_0_25px_rgba(202,243,0,0.5)] active:scale-95"
              >
                Join Now
              </button>
              <button
                id="cta-trial-hero"
                onClick={() => onTabChange('contact')}
                className="border-2 border-primary-fixed text-primary-fixed font-bold uppercase py-4 px-10 rounded-sm bg-transparent hover:bg-primary-fixed hover:text-black transition-all text-sm font-sans tracking-wider"
              >
                Book Free Trial
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/10 mt-16">
              <div className="space-y-1">
                <div className="font-headline text-4xl sm:text-5xl text-primary-fixed font-bold">500+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#c5c9ac]">Members</div>
              </div>
              <div className="space-y-1">
                <div className="font-headline text-4xl sm:text-5xl text-primary-fixed font-bold">10+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#c5c9ac]">Trainers</div>
              </div>
              <div className="space-y-1">
                <div className="font-headline text-4xl sm:text-5xl text-primary-fixed font-bold">5+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#c5c9ac]">Years Exp.</div>
              </div>
              <div className="space-y-1">
                <div className="font-headline text-4xl sm:text-5xl text-primary-fixed font-bold">1000+</div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#c5c9ac]">Success Cases</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Backdrop Glow Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center select-none text-primary-fixed">
          <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-white mb-1">Scroll to explore</span>
          <AnimatedIcon name="keyboarddoublearrowdown" size={24} className="text-primary-fixed" />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-surface-dim border-b border-white/5 relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <span className="text-primary-fixed font-bold uppercase tracking-[0.25em] text-xs">Vicky Protocol</span>
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">Why <span className="text-primary-fixed italic font-bold">Choose</span> Us</h2>
            <div className="w-16 h-1 bg-primary-fixed mx-auto"></div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 rounded-sm space-y-4 border border-white/5 hover:border-primary-fixed hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
            >
              <AnimatedIcon name="fitness_center" size={36} />
              <h3 className="font-headline text-2xl uppercase tracking-wider text-white">Expert Trainers</h3>
              <p className="text-sm font-sans text-neutral-400 leading-relaxed">
                Certified professionals dedicated to your individual transformation journey through science-based coaching.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 rounded-sm space-y-4 border border-white/5 hover:border-primary-fixed hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
            >
              <AnimatedIcon name="sports_gymnastics" size={36} />
              <h3 className="font-headline text-2xl uppercase tracking-wider text-white">Modern Equipment</h3>
              <p className="text-sm font-sans text-neutral-400 leading-relaxed">
                Access to elite, world-class machines and heavy plates designed for absolute safety and peak loading indices.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 rounded-sm space-y-4 border border-white/5 hover:border-primary-fixed hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
            >
              <AnimatedIcon name="person" size={36} className="text-primary-fixed" />
              <h3 className="font-headline text-2xl uppercase tracking-wider text-white">Personalized Plans</h3>
              <p className="text-sm font-sans text-neutral-400 leading-relaxed">
                No cookie-cutter routines. We design customized lifting and biomechanically calibrated protocols specifically for your biology.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 rounded-sm space-y-4 border border-white/5 hover:border-primary-fixed hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
            >
              <AnimatedIcon name="nutrition" size={36} />
              <h3 className="font-headline text-2xl uppercase tracking-wider text-white">Nutrition Support</h3>
              <p className="text-sm font-sans text-neutral-400 leading-relaxed">
                Fuel your system correctly. Access customized macronutrient frameworks and periodic metabolic counseling checklists.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 rounded-sm space-y-4 border border-white/5 hover:border-primary-fixed hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
            >
              <AnimatedIcon name="schedule" size={36} className="text-primary-fixed" />
              <h3 className="font-headline text-2xl uppercase tracking-wider text-white">Flexible Timing</h3>
              <p className="text-sm font-sans text-neutral-400 leading-relaxed">
                Train on your terms. We offer extended hours and fully unlocked key passes to accommodate the busiest lifestyles in Bihar.
              </p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 rounded-sm space-y-4 border border-white/5 hover:border-primary-fixed hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
            >
              <AnimatedIcon name="groups" size={36} className="text-primary-fixed" />
              <h3 className="font-headline text-2xl uppercase tracking-wider text-white">Domination Culture</h3>
              <p className="text-sm font-sans text-neutral-400 leading-relaxed">
                Join an active brotherhood of elite practitioners who demand mutual accountability and celebrate massive physical wins.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Programs */}
      <section className="py-24 bg-surface-container-lowest relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <span className="text-primary-fixed font-bold uppercase tracking-[0.25em] text-xs">Calibrated Tracks</span>
              <h2 className="font-headline text-4xl md:text-5xl uppercase text-white mt-2">Core <span className="text-primary-fixed italic font-bold">Programs</span></h2>
            </div>
            <p className="text-sm text-neutral-400 font-sans max-w-sm">
              Engineered exclusively for massive physical output. Select the training track that aligns with your ultimate target.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {/* Bento Grid Item 1 (Strength & Conditioning) */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-8 group relative overflow-hidden rounded-sm border border-white/5 h-[340px] hover:border-primary-fixed/40 hover:shadow-[0_4px_30px_rgba(202,243,0,0.08)] transition-all duration-300 cursor-pointer"
            >
              <img
                alt="Strength Coaching"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-125 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx4mshICGfJl5tS5K_Is2qcund_JgaDw2wHw2XE8ZlcVhOkvf24bAPdrU0zSrYj0AzFtJAJ5tHD5I_4UPrigvYhlFSUtNqwp475SnDweEq9_iAJQ5uQNcBPBbjjYnGB0v5lgt3Qu8JNGieTEbNEfj-FGM5d4FHAGw_ZLZeIqLFVYt-tE0Kop__oORECMzgSwNGlyTUBch1rIXPOjhYLrKaP-wjGZX2V98-NVIE31R7vMRg7_ya0qHaHlcVUPxzzOzJBvcPTAKc-w-B"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                <h3 className="font-headline text-3xl uppercase text-white mb-2 group-hover:text-primary-fixed transition-colors">Strength &amp; Conditioning</h3>
                <p className="text-sm text-neutral-300 max-w-sm font-sans">
                  Acquire raw bone density and high athletic torque through heavy tactical movements.
                </p>
              </div>
            </motion.div>

            {/* Bento Grid Item 2 (Muscle Gain) */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-4 group relative overflow-hidden rounded-sm border border-white/5 h-[340px] hover:border-primary-fixed/40 hover:shadow-[0_4px_30px_rgba(202,243,0,0.08)] transition-all duration-300 cursor-pointer"
            >
              <img
                alt="Hypertrophy Focused"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-125 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUDQUJXQywD6nxBdTFI8C2kPSo6-5uIyCu3YKWEnkNkXDftuo7RO4GDCNZev9KaXWb5c_6qO7sNWJjyO9KCnt5jDqJ17Jdrhfw6oYVHfQY1g3C26UIagg0CGY1UhKhzwQEv08XIGFRDvhG1PwLiNRfwbb9PyIC5OI5j9T5aHeb_MaeFTY2XORcvObN7vOR_BYDRIxGFnlPvyzLkb1rVtgb6XqADSsfcA02in12YpgqC2yyy_bwUHsKwPa2W5HFQypDGuULu3Yza_DU"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                <h3 className="font-headline text-3xl uppercase text-white mb-2 group-hover:text-primary-fixed transition-colors">Muscle Gain</h3>
                <p className="text-sm text-neutral-300 font-sans">
                  Calibrated hypertrophy programming targeting peak cross-sectional fiber expansion.
                </p>
              </div>
            </motion.div>

            {/* Bento Grid Item 3 (CrossFit Elite) */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-4 group relative overflow-hidden rounded-sm border border-white/5 h-[340px] hover:border-primary-fixed/40 hover:shadow-[0_4px_30px_rgba(202,243,0,0.08)] transition-all duration-300 cursor-pointer"
            >
              <img
                alt="CrossFit training session"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-125 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK1RfimHT8BKSv1g8UbFk_HF-CFDgQWVG618FibUT4KSdFNfrC7-8GqHbAVJwjOi6S8fDabHTA3CueUEUghWaz-WzSJ392LSYFDxlFk_USt9iSZA0IdUGaPBTw00VQEMN01GTlgf74mLblXC0kl4P2eePwZv002T4UBNzLU2LiSE4Bb2KClXok4wzzdzy2YxOsR2Mhu1WLRGjI6KDFbxOhC2AtgGCdNBnU1DHnZBeU0GOEtMsx6DSZ0GfW_OSNMFZs07hyL7Cx42yZ"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                <h3 className="font-headline text-3xl uppercase text-white mb-2 group-hover:text-primary-fixed transition-colors">CrossFit Elite</h3>
                <p className="text-sm text-neutral-300 font-sans">
                  High mechanical intensity functional conditioning designed for extreme metabolic thresholds.
                </p>
              </div>
            </motion.div>

            {/* Bento Grid Item 4 (Personal Coaching) */}
            <motion.div
              variants={itemVariants}
              className="md:col-span-8 group relative overflow-hidden rounded-sm border border-white/5 h-[340px] hover:border-primary-fixed/40 hover:shadow-[0_4px_30px_rgba(202,243,0,0.08)] transition-all duration-300 cursor-pointer"
            >
              <img
                alt="Personal Trainer guiding"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale contrast-125 group-hover:grayscale-0"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnfoIFuAZfrmmKtT5xldvrAsgBRycZqHZw-1tJR_EafjF87Wt7K0iA9RVThYhcUxYkC3ScLhGYD4vWs10Y5_I-CsjlyjLAZSB7PsSE7xrWwdxTlkcwQ0A8Y4W6XqQZS8JA1q0GJMiFPwkdETC-SC9RBLndERuWRz11iX-ap4-rxgXd8uwBZL_SA5BvOpQPqEmoA36aCePF1f0Lwjnw6odvL5CUxdL4mOGUOBj3brXXIwcKiipNQhSzVEprBrTN_czYv927kieCIPcF"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 flex flex-col justify-end">
                <h3 className="font-headline text-3xl uppercase text-white mb-2 group-hover:text-primary-fixed transition-colors">Personal Training</h3>
                <p className="text-sm text-neutral-300 max-w-sm font-sans">
                  Rigid, professional, elite 1-on-1 performance architecting with daily physiological logging.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Premium Facilities */}
      <section className="py-24 bg-surface-container-low border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">Premium <span className="text-primary-fixed italic font-bold">Facilities</span></h2>
            <div className="h-0.5 w-16 bg-primary-fixed mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PREMIUM_FACILITIES.map((fac, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-sm glass-card">
                <img
                  alt={fac.title}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 scale-102 group-hover:scale-105"
                  src={fac.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
                  <span className="font-headline text-xl text-primary-fixed uppercase tracking-wider">{fac.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Elite Coaches Overview */}
      <section className="py-24 bg-surface-dim">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white mb-4">Elite <span className="text-primary-fixed italic font-bold">Coaches</span></h2>
            <p className="text-[#c5c9ac] font-sans text-sm max-w-md mx-auto">
              Our architects of physique transformation. Decades of combined competitive experience.
            </p>
            <div className="w-16 h-1 bg-primary-fixed mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {COACHES.map((coach, i) => (
              <div key={i} className="text-center space-y-4 group">
                <div className="relative overflow-hidden rounded-full aspect-square max-w-[280px] mx-auto border-4 border-transparent group-hover:border-primary-fixed transition-all duration-500">
                  <img
                    alt={coach.name}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 scale-102"
                    src={coach.image}
                  />
                </div>
                <div>
                  <h3 className="font-headline text-2xl uppercase tracking-wider text-white group-hover:text-primary-fixed transition-colors">
                    {coach.name}
                  </h3>
                  <p className="text-primary-fixed text-xs font-bold uppercase tracking-widest mt-1">
                    {coach.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-12">
            <button
              onClick={() => onTabChange('experts')}
              className="text-primary-fixed font-sans font-bold text-xs uppercase tracking-widest hover:underline inline-flex items-center gap-2"
            >
              Meet All Experts <AnimatedIcon name="arrowright" size={14} className="inline-block text-primary-fixed" />
            </button>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-24 bg-mesh border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">Membership <span className="text-primary-fixed italic font-bold">Plans</span></h2>
            <p className="text-[#c5c9ac] font-sans text-sm">Invest in your greatest somatic asset.</p>
            <div className="w-16 h-1 bg-primary-fixed mx-auto"></div>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid md:grid-cols-3 gap-8 items-stretch pt-6"
          >
            {MEMBERSHIP_PLANS.map((plan, i) => (
              <motion.div
                variants={itemVariants}
                key={i}
                className={`glass-card p-10 rounded-sm flex flex-col justify-between text-center relative hover:scale-[1.04] transition-all duration-300 cursor-pointer ${
                  plan.isPopular
                    ? 'border-primary-fixed border-2 md:scale-105 bg-surface-container-high shadow-[0_0_50px_rgba(202,243,0,0.15)] z-10 hover:shadow-[0_0_60px_rgba(202,243,0,0.25)]'
                    : 'border-white/10 hover:border-primary-fixed hover:shadow-[0_4px_30px_rgba(202,243,0,0.1)]'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-fixed text-black px-6 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full">
                    Most Popular
                  </div>
                )}
                <div>
                  <span className={`font-sans text-xs font-bold uppercase tracking-[0.2em] mb-4 block ${plan.isPopular ? 'text-primary-fixed' : 'text-neutral-400'}`}>
                    {plan.name}
                  </span>
                  <div className="mb-8 flex items-baseline justify-center font-bold">
                    <span className="text-3xl font-sans text-white">₹</span>
                    <span className="text-6xl font-headline text-white">{plan.price.replace('₹', '')}</span>
                    <span className="text-xs text-neutral-400 font-sans ml-1">/{plan.period}</span>
                  </div>
                  <ul className="space-y-4 mb-10 text-sm font-sans text-neutral-300 text-left">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3">
                        <AnimatedIcon name="check" size={16} className="text-primary-fixed shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  id={`cta-plan-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => onTabChange('contact')}
                  className={`w-full py-4 text-xs font-sans font-bold uppercase tracking-widest transition-all rounded-sm ${
                    plan.isPopular
                      ? 'bg-primary-fixed text-black hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,255,0,0.35)]'
                      : 'border border-primary-fixed text-primary-fixed hover:bg-primary-fixed hover:text-black'
                  }`}
                >
                  {plan.linkText}
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface-dim relative border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-4xl md:text-5xl uppercase text-white leading-none">
                Domination <br /> <span className="text-primary-fixed italic font-bold">Stories</span>
              </h2>
              <p className="text-lg md:text-xl font-sans text-neutral-300 italic leading-relaxed pl-6 border-l-4 border-primary-fixed">
                "{TESTIMONIALS[0].quote}"
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-fixed bg-surface-container shrink-0">
                  <img
                    alt={TESTIMONIALS[0].name}
                    className="w-full h-full object-cover filter grayscale"
                    src={TESTIMONIALS[0].image}
                  />
                </div>
                <div>
                  <div className="font-sans font-bold text-sm text-white uppercase tracking-wider">
                    {TESTIMONIALS[0].name}
                  </div>
                  <div className="text-primary-fixed font-sans text-xs tracking-wider">
                    {TESTIMONIALS[0].role}
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion FAQs */}
            <div className="space-y-4">
              <h3 className="font-headline text-2xl uppercase tracking-wider text-white mb-6">FAQ</h3>
              {FAQS.slice(0, 3).map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={idx} className="glass-card rounded-sm overflow-hidden border border-white/5">
                    <button
                      id={`faq-toggle-${idx}`}
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-6 flex justify-between items-center text-left transition-colors hover:bg-white/5"
                    >
                      <span className="font-sans font-bold text-sm text-white uppercase tracking-wider shrink-0">
                        {faq.question}
                      </span>
                      <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                        <AnimatedIcon name="expandmore" size={24} className="text-primary-fixed" />
                      </div>
                    </button>
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-xs text-neutral-300 font-sans leading-relaxed border-t border-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA section "Your new life starts today" */}
      <section className="py-24 relative overflow-hidden bg-primary-fixed">
        <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl text-left text-black space-y-4">
            <h2 className="font-headline text-5xl md:text-6xl leading-none uppercase font-bold tracking-tight">
              Your New Life Starts <span className="underline decoration-black decoration-wavy">Today</span>.
            </h2>
            <p className="font-sans font-medium text-black/80 text-sm md:text-base leading-relaxed">
              Stop making excuses. Start making history. Join the elite athletics collective in Motihari now.
            </p>
          </div>
          <button
            id="cta-join-footer"
            onClick={() => onTabChange('contact')}
            className="bg-black text-white hover:bg-neutral-800 font-headline text-2xl py-5 px-12 transition-transform uppercase rounded-sm hover:scale-105 active:scale-95 tracking-wider shrink-0"
          >
            Join the Legacy
          </button>
        </div>

        {/* Diagonal background line pattern */}
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none select-none z-0">
          <div className="grid grid-cols-12 h-full w-full">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="border-r border-black h-full"></div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
