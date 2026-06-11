import React from 'react';
import { motion } from 'motion/react';
import { TabId } from '../types';
import { GENESIS_IMAGE, FOUNDER_IMAGE, MILESTONES } from '../data';
import AnimatedIcon from './AnimatedIcon';

interface AboutViewProps {
  onTabChange: (tab: TabId) => void;
}

export default function AboutView({ onTabChange }: AboutViewProps) {
  // Stagger reveal animation variants for AboutView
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
      {/* Immersive Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Cinematic squat background"
            className="w-full h-full object-cover filter brightness-[0.4] grayscale"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiyF_H_xC6H01W0147dGQxVt5TlgGkUMmy7Ny_hEzc4ir_vT2HHXa22wDsBVWvI4EZLSiPEYIYZVAihbR4WF6IoYBCbWa_18jnyF6JjlkjxdVDOB4xuzsQkd40r8e2aL9Sj9cshBEFi5tIVXVu7GhA6mGeOilpups3UfM8LPJdhLJgWR9JsG6N9rEWnbOsHJ-ML0Ib336inQ8hliUcoriKga-DOmfK-pnwpD7KIAG5qMs36KArzSCilcFTueEyGF45puwdcJMpOZsQ"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-primary-fixed font-bold tracking-[0.4em] uppercase text-xs">Vicky Fitness Motihari</span>
            <h1 className="font-headline text-[54px] sm:text-[72px] md:text-[96px] text-white leading-none tracking-tight">
              BUILT FOR THE <span className="text-primary-fixed italic font-bold">ELITE</span>
            </h1>
            <p className="max-w-2xl mx-auto font-sans text-neutral-350 text-base md:text-lg leading-relaxed">
              Motihari's premier physical workspace where science meets sweat. We don't just train bodies; we engineer better versions of humanity through uncompromising discipline.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gym Story & Mission */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-4xl md:text-5xl text-white uppercase leading-none">
              The Genesis of <span className="text-primary-fixed italic font-bold">Excellence</span>
            </h2>
            <div className="space-y-4 font-sans text-neutral-400 text-sm md:text-base leading-relaxed">
              <p>
                What started as a small, local passion for physical transformation has evolved into Bihar's most advanced fitness ecosystem. At Vicky Fitness, we recognized a void in the local market—a lack of professional, data-driven training facilities that demand as much from their athletes as the athletes do from themselves.
              </p>
              <p>
                Our mission is simple but profound: To engineer better physiques by bridging the gap between raw effort and modern athletic science. We are the architects of transformation in Motihari, providing the elite tools necessary to rewrite genetic potential.
              </p>
            </div>
          </div>

          <div className="glass-card p-1.5 relative overflow-hidden group rounded-sm">
            <img
              className="w-full h-[380px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 rounded-sm"
              alt="Meticulously organized gym floor"
              src={GENESIS_IMAGE}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60 pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-24 bg-surface-container-lowest border-y border-white/5 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/3 shrink-0 flex justify-center">
            <div className="relative max-w-[280px]">
              <div className="absolute -inset-4 bg-primary-fixed/20 blur-3xl rounded-full"></div>
              <img
                className="relative z-10 w-full rounded-sm grayscale hover:grayscale-0 transition-all duration-500 shadow-2xl border border-primary-fixed/30"
                alt="Headshot of Vicky Founder"
                src={FOUNDER_IMAGE}
              />
            </div>
          </div>

          <div className="w-full md:w-2/3 space-y-6">
            <span className="text-primary-fixed font-sans font-bold text-xs uppercase tracking-widest block">
              The Founder's Philosophy
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-white uppercase leading-none">
              Meet Vicky: <span className="text-primary-fixed italic font-bold">The Engine</span>
            </h2>
            <blockquote className="font-sans text-neutral-200 text-lg md:text-xl italic border-l-4 border-primary-fixed pl-6 py-2 leading-relaxed bg-white/[0.02]">
              "In this facility, we don't look for excuses. We look for the breaking point and then we push past it. Discipline is not a part-time job; it's the only way to achieve elite status. My goal is to bring modern world-class structural training standards to Bihar."
            </blockquote>
            <p className="font-sans text-neutral-400 text-sm md:text-base leading-relaxed">
              As Head Coach, Vicky brings years of specialized experience in muscle hypertrophy and power development. His 'The Engine' persona reflects a relentless drive to power every member's journey with biomechanical precision, professional authority, and uncompromising standards.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 flex flex-col items-center text-center group border border-white/5 hover:border-primary-fixed hover:-translate-y-2 hover:shadow-[0_10px_35px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-primary-fixed/10 flex items-center justify-center mb-6 group-hover:bg-primary-fixed/20 transition-colors">
              <AnimatedIcon name="military_tech" size={24} className="text-primary-fixed" />
            </div>
            <h3 className="font-headline text-2xl text-white mb-2 uppercase group-hover:text-primary-fixed transition-colors">Elite Excellence</h3>
            <p className="font-sans text-xs text-neutral-400 leading-relaxed">
              Unwavering commitment to the absolute highest training metrics.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="glass-card p-8 flex flex-col items-center text-center group border border-white/5 hover:border-primary-fixed hover:-translate-y-2 hover:shadow-[0_10px_35px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-primary-fixed/10 flex items-center justify-center mb-6 group-hover:bg-primary-fixed/20 transition-colors">
              <AnimatedIcon name="monitoring" size={24} className="text-primary-fixed" />
            </div>
            <h3 className="font-headline text-2xl text-white mb-2 uppercase group-hover:text-primary-fixed transition-colors">Data-Driven Approach</h3>
            <p className="font-sans text-xs text-neutral-400 leading-relaxed">
              Utilizing biometric parameters and performance metrics logs.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="glass-card p-8 flex flex-col items-center text-center group border border-white/5 hover:border-primary-fixed hover:-translate-y-2 hover:shadow-[0_10px_35px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-primary-fixed/10 flex items-center justify-center mb-6 group-hover:bg-primary-fixed/20 transition-colors">
              <AnimatedIcon name="groups" size={24} className="text-primary-fixed" />
            </div>
            <h3 className="font-headline text-2xl text-white mb-2 uppercase group-hover:text-primary-fixed transition-colors">Unbreakable</h3>
            <p className="font-sans text-xs text-neutral-400 leading-relaxed">
              A solid community built strictly around raw grit and mutual respect.
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="glass-card p-8 flex flex-col items-center text-center group border border-white/5 hover:border-primary-fixed hover:-translate-y-2 hover:shadow-[0_10px_35px_rgba(202,243,0,0.12)] hover:bg-white/[0.02] transition-all duration-300 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-primary-fixed/10 flex items-center justify-center mb-6 group-hover:bg-primary-fixed/20 transition-colors">
              <AnimatedIcon name="science" size={24} className="text-primary-fixed" />
            </div>
            <h3 className="font-headline text-2xl text-white mb-2 uppercase group-hover:text-primary-fixed transition-colors">Modern Science</h3>
            <p className="font-sans text-xs text-neutral-400 leading-relaxed">
              Deploying clinical research protocols directly into the weights pile.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* The Competitive Edge */}
      <section className="py-24 bg-surface-container-low px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">
              The <span className="text-primary-fixed italic font-bold">Competitive</span> Edge
            </h2>
            <p className="font-sans text-sm text-[#c5c9ac]">
              Why Motihari's top athletes call this home.
            </p>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-2 gap-6"
          >
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 flex gap-6 items-start rounded-sm border border-white/5 hover:border-primary-fixed hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(202,243,0,0.1)] hover:bg-white/[0.01] transition-all duration-300 cursor-pointer"
            >
              <div className="bg-primary-fixed/10 p-4 rounded-sm shrink-0">
                <AnimatedIcon name="fitness_center" size={30} className="text-primary-fixed" />
              </div>
              <div className="space-y-2">
                <h4 className="font-headline text-2xl uppercase text-white">International Grade Equipment</h4>
                <p className="font-sans text-sm text-neutral-400 leading-relaxed">
                  Train on the exact gear used by competitive raw powerlifters. From Panatta to heavy custom rack configurations, we build the environment of champions.
                </p>
              </div>
            </motion.div>
 
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 flex gap-6 items-start rounded-sm border border-white/5 hover:border-primary-fixed hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(202,243,0,0.1)] hover:bg-white/[0.01] transition-all duration-300 cursor-pointer"
            >
              <div className="bg-primary-fixed/10 p-4 rounded-sm shrink-0">
                <AnimatedIcon name="workspace_premium" size={30} className="text-primary-fixed" />
              </div>
              <div className="space-y-2">
                <h4 className="font-headline text-2xl uppercase text-white">Certified Expert Coaches</h4>
                <p className="font-sans text-sm text-neutral-400 leading-relaxed">
                  Our practitioners aren't simply fit; they are certified experts in anatomy, functional load distribution, and clinical nutrition frameworks.
                </p>
              </div>
            </motion.div>
 
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 flex gap-6 items-start rounded-sm border border-white/5 hover:border-primary-fixed hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(202,243,0,0.1)] hover:bg-white/[0.01] transition-all duration-300 cursor-pointer"
            >
              <div className="bg-primary-fixed/10 p-4 rounded-sm shrink-0">
                <AnimatedIcon name="diamond" size={30} className="text-primary-fixed" />
              </div>
              <div className="space-y-2">
                <h4 className="font-headline text-2xl uppercase text-white">Premium Gym Culture</h4>
                <p className="font-sans text-sm text-neutral-400 leading-relaxed">
                  No egos, no static noise. We strictly filter out distractions, creating an aggressive, focused workspace tailored specifically for performance.
                </p>
              </div>
            </motion.div>
 
            <motion.div
              variants={itemVariants}
              className="glass-card p-8 flex gap-6 items-start rounded-sm border border-white/5 hover:border-primary-fixed hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(202,243,0,0.1)] hover:bg-white/[0.01] transition-all duration-300 cursor-pointer"
            >
              <div className="bg-primary-fixed/10 p-4 rounded-sm shrink-0">
                <AnimatedIcon name="analytics" size={30} className="text-primary-fixed" />
              </div>
              <div className="space-y-2">
                <h4 className="font-headline text-2xl uppercase text-white">Personal Tracking Loops</h4>
                <p className="font-sans text-sm text-neutral-400 leading-relaxed">
                  Every rep group is tracked. Regular physical check-ins and performance logging guarantee you make incremental progress week-on-week.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Partner Logos block */}
      <section className="py-16 border-y border-white/5 bg-black overflow-hidden select-none">
        <div className="max-w-6xl mx-auto px-6 overflow-hidden">
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="flex flex-col items-center gap-2">
              <AnimatedIcon name="workspace_premium" size={36} className="text-white" />
              <span className="font-headline text-lg text-white uppercase tracking-wider">IFBB Pro Academy</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <AnimatedIcon name="verified_user" size={36} className="text-white" />
              <span className="font-headline text-lg text-white uppercase tracking-wider">Gold's Gym Certified</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <AnimatedIcon name="health_and_safety" size={36} className="text-white" />
              <span className="font-headline text-lg text-white uppercase tracking-wider">NSCA Strength</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <AnimatedIcon name="award_star" size={36} className="text-white" />
              <span className="font-headline text-lg text-white uppercase tracking-wider">REPs Level 3</span>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="font-headline text-4xl md:text-5xl text-white mb-16 uppercase text-center">
          Evolution of <span className="text-primary-fixed italic font-bold">Dominance</span>
        </h2>

        <div className="relative space-y-12 before:absolute before:inset-y-0 before:left-5 before:-translate-x-1/2 md:before:left-1/2 md:before:translate-x-1/2 before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary-fixed before:to-transparent">
          {MILESTONES.map((mile, mIdx) => (
            <div key={mIdx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              {/* Timeline Center Badge */}
              <div className="flex items-center justify-center w-12 h-12 rounded-full border border-primary-fixed bg-[#131002] text-primary-fixed z-10 md:absolute md:left-1/2 md:-translate-x-1/2 select-none">
                <span className="font-headline text-sm font-bold">{mile.year}</span>
              </div>

              {/* Timeline Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-8 rounded-sm shadow-xl md:group-odd:text-right">
                <h3 className="font-headline text-2xl text-white uppercase mb-2">
                  {mile.title}
                </h3>
                <p className="font-sans text-sm text-neutral-400 leading-relaxed">
                  {mile.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Domination Culture image grid */}
      <section className="py-24 bg-black border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">
              Domination <span className="text-primary-fixed italic font-bold">Culture</span>
            </h2>
            <p className="font-sans text-sm text-neutral-400">
              More than a gym—it is a brotherhood of steel.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="overflow-hidden rounded-sm glass-card h-[280px]">
              <img
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
                alt="Cheering peer deadlift attempt"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7_JeyH0oEzYVGFBjxfCdOHXUMAhXKss0b7cuLzqPf3VnnpWUGvMhKvz5b-4d9DLNUJxhQs6dCDLjyT8GwgU5xmx7p5YmTSPoFNrNcpSDm1SwQMrsTOyL-SvFI-CF9jvbQyXOpQNjO5AjOqDYY1nkh2PF0DaguXuMv1jo0wzFhljZ3boYG_E69anopPPGj7excVW8jpRkz3q8f4bHD-CLhxT9z8lUt_LRKPpRE9n6zwSK6VjOXePaJEnfn6mDFVAegtBXZhFgPqry7"
              />
            </div>
            <div className="overflow-hidden rounded-sm glass-card h-[280px]">
              <img
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
                alt="Grip steel knurling bar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeBHJOAbgc-yv5ejYcoS4IEJJ-foMOEwRNiMn3O70ZQk2IXcTQrts-R6Zn6BDoHypi3sZBrOAuGsobWIp5i2RZW5Hk3WWUTqGpemYrJtwDUCLZpt_h2j9CuLnOgwqud-Gz_RVdodEJopXJJG3Dj14VvBey3z3JPxnJ_t13BmcSswTnlkS8vRvmthRbsc18VsrkJ-dM1YPs9_yaeeHVnNLAMk22i4UMY6k3Vhk1OwaaX4PeQNvfTKyjYjhRYKIjXNA0uIUlyxXy9try"
              />
            </div>
            <div className="overflow-hidden rounded-sm glass-card h-[280px]">
              <img
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
                alt="Active functional training session"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD55d13eQMv8UBC_TCgnsHJDKkNS3ZbNYgjAGnJKTexSIykQihutwgvvaCh25pyN77ReyQNGJcG1DkGmo5TV5UnKY29n10NPQ6u3U9GNGOWeaMr15vZzI51A55aCIIesU3C45bn-bqrrMPEJ0wy4daBYz5LGbNAPTuDgZOWYPyxFOr5FDMnGoBTu3bGuQmEJpH6HSEk0ySCXpoaodAJLP3rJP3y-5MhJZ4BbKMhjJnCAuNj7KtpB2esNlhiVL1HfhpRfLyjFj6Rgz90"
              />
            </div>
            <div className="overflow-hidden rounded-sm glass-card h-[280px]">
              <img
                className="w-full h-full object-cover filter grayscale hover:grayscale-0 hover:scale-105 transition-all duration-700"
                alt="Night floor equipment view"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAM_D0MptAf9BXqjNMnCF_042kcHN-lXmRabQVpm7hH3p_vDOn8nk1PDZpvERh1k9PgJpxTOWTLXJHEmDwHeyVx-lhsR3iPDc568gSCMUx1rYHcqaePTXcnXboLiU3k4rhJdpqy4OomL8ZKZAZGXB9MLbJKhgE4bDo_9Mqz6I9u3ViKtHakJsKH9EMadWW6fGbnTmlRSwRAJx4rmED5gnCB-avMKAmvHn3socpgYDxC_M5jBmFQFfSOvW2lcAWyKbhFikxioPXwquSD"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL Call-to-action */}
      <section className="py-24 text-center max-w-4xl mx-auto px-6">
        <div className="space-y-8 bg-surface-container p-12 md:p-24 relative overflow-hidden rounded-sm border border-white/5">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/5 blur-3xl pointer-events-none"></div>
          <h2 className="font-headline text-5xl md:text-6xl text-white uppercase leading-none tracking-tight">
            JOIN THE <span className="text-primary-fixed italic font-bold">DOMINATION</span>
          </h2>
          <p className="font-sans text-neutral-400 text-sm md:text-base max-w-lg mx-auto">
            Your transformation is waiting. Do you possess the rigid discipline needed to claim your peak physique?
          </p>
          <button
            onClick={() => onTabChange('contact')}
            className="bg-primary-fixed text-black font-sans font-bold text-xs uppercase tracking-widest py-4 px-12 hover:scale-105 transition-all active:scale-95 shadow-[0_0_20px_rgba(202,243,0,0.3)] hover:shadow-[0_0_35px_rgba(202,243,0,0.5)] rounded-sm"
          >
            Start Your Journey
          </button>
        </div>
      </section>
    </div>
  );
}
