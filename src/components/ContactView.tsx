import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TabId } from '../types';
import { FAQS, MAP_IMAGE } from '../data';
import AnimatedIcon from './AnimatedIcon';

interface ContactViewProps {
  onTabChange: (tab: TabId) => void;
}

export default function ContactView({ onTabChange }: ContactViewProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    goal: 'Weight Loss'
  });
  const [formSubmitted, setFormDataSubmitted] = useState(false);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Phone Number.');
      return;
    }
    setFormDataSubmitted(true);
  };

  return (
    <div className="w-full">
      {/* Immersive Hero Header */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Elite performance athlete gym setup"
            className="w-full h-full object-cover filter brightness-[0.35] grayscale scale-102"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9BnicaKyy9rPKGG35-rgz863NI1_53d62wcjecZmTBb72gJdAmX0keEtpvaRnx1tdiUVj_vws7QraAYkSrbSipR7-GFBgkf482XHwXTU00TTWMK6SmHWlMnZyxh-R9z8SndaHI4u9CfOdgNfH-ePfRWgwiv4b5tpCmbuqJk_kPDscZ37hyBeSjSwY2VqWPmvsViFQT7I9TmLpo7uhrvl3fC00jYrLvPKlTYsvOgzjMbPFJglHXMTZJAeL8t0dKG5uqf-qvy7ks0M1"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <span className="text-primary-fixed font-bold tracking-[0.3em] uppercase text-xs">Vicky Fitness Motihari</span>
            <h1 className="font-headline text-[54px] sm:text-[72px] md:text-[96px] text-white leading-none tracking-tight">
              JOIN THE <span className="text-primary-fixed italic font-bold">ELITE</span> MOVEMENT
            </h1>
            <p className="font-sans text-neutral-350 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Elevate your somatic standard today. Fill in the reservation slot below for a free personal consultation and custom training schedule.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Membership Plan Selector (Choose Your Level cards) */}
      <section className="py-24 max-w-6xl mx-auto px-6 border-b border-white/5">
        <div className="text-center mb-16 space-y-2">
          <span className="text-primary-fixed font-sans font-bold text-xs uppercase tracking-widest text-[#c5c9ac]">Core Tiers</span>
          <h2 className="font-headline text-4xl md:text-5xl uppercase text-white">CHOOSE YOUR <span className="text-primary-fixed italic font-bold">LEVEL</span></h2>
          <div className="w-16 h-1 bg-primary-fixed mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Monthly */}
          <div className="glass-card p-8 flex flex-col justify-between text-center hover:border-primary-fixed/20 rounded-sm">
            <div className="space-y-6">
              <span className="text-neutral-500 font-sans font-bold text-xs uppercase tracking-wider block">MONTHLY ACCESS</span>
              <div className="flex items-baseline justify-center">
                <span className="text-2xl font-sans font-bold text-white">₹</span>
                <span className="text-6xl font-headline text-white font-bold">1,499</span>
              </div>
              <div className="w-10 h-px bg-neutral-800 mx-auto"></div>
              <ul className="space-y-3 text-left font-sans text-xs text-neutral-400">
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> 24/7 Facility Key Access</li>
                <li className="flex items-center gap-2 text-neutral-650"><AnimatedIcon name="x" size={14} className="text-neutral-600 shrink-0" /> No Personal Training Session included</li>
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> Full Locker Room Privileges</li>
                <li className="flex items-center gap-2 text-neutral-650"><AnimatedIcon name="x" size={14} className="text-neutral-600 shrink-0" /> No Nutrition Support counseling</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setFormData(prev => ({ ...prev, goal: 'General Fitness' }));
                const inputEl = document.getElementById('inquiry-name-field');
                if (inputEl) inputEl.focus();
              }}
              className="w-full mt-8 py-3.5 border border-white/10 hover:border-primary-fixed text-white font-sans font-bold text-xs uppercase tracking-widest hover:bg-primary-fixed hover:text-black transition-all rounded-sm"
            >
              Select Plan
            </button>
          </div>

          {/* Annual */}
          <div className="glass-card p-8 flex flex-col justify-between text-center border-primary-fixed border-2 rounded-sm relative scale-102 bg-surface-container shadow-[0_0_35px_rgba(202,243,0,0.15)] z-10">
            <div className="absolute top-0 right-0 bg-primary-fixed text-black px-6 py-1 text-[9px] font-sans font-bold uppercase tracking-widest translate-x-4 translate-y-4 rotate-45 transform origin-top-left">
              BEST VALUE
            </div>
            <div className="space-y-6">
              <span className="text-primary-fixed font-sans font-bold text-xs uppercase tracking-wider block">ANNUAL PASS</span>
              <div className="flex items-baseline justify-center">
                <span className="text-2xl font-sans font-bold text-white">₹</span>
                <span className="text-6xl font-headline text-white font-bold">12,999</span>
              </div>
              <div className="w-10 h-px bg-primary-fixed/40 mx-auto"></div>
              <ul className="space-y-3 text-left font-sans text-xs text-neutral-200">
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> 24/7 Facility Key Access</li>
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> 10 Personal Training Sessions</li>
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> Premium Locker Lock assignment</li>
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> Unlimited Group Classes</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setFormData(prev => ({ ...prev, goal: 'Athletic Performance' }));
                const inputEl = document.getElementById('inquiry-name-field');
                if (inputEl) inputEl.focus();
              }}
              className="w-full mt-8 py-3.5 bg-primary-fixed text-black font-sans font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all rounded-sm shadow-md"
            >
              Claim Offer
            </button>
          </div>

          {/* Quarterly */}
          <div className="glass-card p-8 flex flex-col justify-between text-center hover:border-primary-fixed/20 rounded-sm">
            <div className="space-y-6">
              <span className="text-neutral-500 font-sans font-bold text-xs uppercase tracking-wider block">QUARTERLY CYCLE</span>
              <div className="flex items-baseline justify-center">
                <span className="text-2xl font-sans font-bold text-white">₹</span>
                <span className="text-6xl font-headline text-white font-bold">3,999</span>
              </div>
              <div className="w-10 h-px bg-neutral-800 mx-auto"></div>
              <ul className="space-y-3 text-left font-sans text-xs text-neutral-400">
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> 24/7 Facility Key Access</li>
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> 2 Personal Training Sessions</li>
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> Full Locker Room Privileges</li>
                <li className="flex items-center gap-2"><AnimatedIcon name="check" size={14} className="text-primary-fixed shrink-0" /> Basic Group Classes inclusion</li>
              </ul>
            </div>
            <button
              onClick={() => {
                setFormData(prev => ({ ...prev, goal: 'General Fitness' }));
                const inputEl = document.getElementById('inquiry-name-field');
                if (inputEl) inputEl.focus();
              }}
              className="w-full mt-8 py-3.5 border border-white/10 hover:border-primary-fixed text-white font-sans font-bold text-xs uppercase tracking-widest hover:bg-primary-fixed hover:text-black transition-all rounded-sm"
            >
              Select Plan
            </button>
          </div>
        </div>
      </section>

      {/* Contact & Support lead loop segment */}
      <section className="py-24 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 relative overflow-hidden">
        {/* Support coordinates */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-primary-fixed font-sans font-bold text-xs uppercase tracking-widest block">Direct Coordinates</span>
            <h2 className="font-headline text-4xl md:text-5xl text-white uppercase leading-none">CONTACT &amp; <span className="text-primary-fixed italic font-bold">SUPPORT</span></h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 bg-surface-container border border-white/5 space-y-3 rounded-sm">
              <AnimatedIcon name="schedule" size={20} className="text-primary-fixed" />
              <h3 className="font-headline text-lg text-white uppercase tracking-wider">OPENING HOURS</h3>
              <p className="text-xs font-sans text-neutral-400">Daily: 6:00 AM - 10:00 PM</p>
            </div>
            <div className="p-6 bg-surface-container border border-white/5 space-y-3 rounded-sm">
              <AnimatedIcon name="call" size={20} className="text-primary-fixed" />
              <h3 className="font-headline text-lg text-white uppercase tracking-wider">PHONE HELPDESK</h3>
              <p className="text-xs font-sans text-white font-medium">+91 70503 82717</p>
            </div>
            <div className="p-6 bg-surface-container border border-white/5 space-y-3 rounded-sm">
              <AnimatedIcon name="forum" size={20} className="text-primary-fixed" />
              <h3 className="font-headline text-lg text-white uppercase tracking-wider">WHATSAPP HELP</h3>
              <p className="text-xs font-sans text-white font-medium">+91 70503 82717</p>
            </div>
            <div className="p-6 bg-surface-container border border-white/5 space-y-3 rounded-sm">
              <AnimatedIcon name="warning" size={20} className="text-red-500" />
              <h3 className="font-headline text-lg text-white uppercase tracking-wider">EMERGENCY LINE</h3>
              <p className="text-xs font-sans text-neutral-400">+91 99999 88888</p>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-[11px] font-sans text-neutral-500 uppercase tracking-widest block">Connect With Us Directly</span>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/917050382717"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25D366] text-black font-sans font-bold text-[11px] uppercase tracking-wider py-3.5 px-6 rounded-sm hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_4px_15px_rgba(37,211,102,0.15)] select-none cursor-pointer"
              >
                <AnimatedIcon name="chat" size={16} />
                WHATSAPP
              </a>
              
              <a
                href="https://www.instagram.com/vicky__fitness07?igsh=bXZ5bHp4ODR5cGtv"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white font-sans font-bold text-[11px] uppercase tracking-wider py-3.5 px-6 rounded-sm hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_4px_15px_rgba(238,42,123,0.15)] select-none cursor-pointer"
              >
                <AnimatedIcon name="photo_camera" size={16} />
                INSTAGRAM
              </a>

              <a
                href="https://youtube.com/@vickyfitness01?si=OMhrLQqA1eML2t_x"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#FF0000] text-white font-sans font-bold text-[11px] uppercase tracking-wider py-3.5 px-6 rounded-sm hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-[0_4px_15px_rgba(255,0,0,0.15)] select-none cursor-pointer"
              >
                <AnimatedIcon name="smart_display" size={16} />
                YOUTUBE
              </a>
            </div>
          </div>
        </div>

        {/* Lead Spot reserve Spot form */}
        <div className="glass-card p-10 relative rounded-sm border border-white/10 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <motion.div
                key="form-entry"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="font-headline text-3xl text-primary-fixed uppercase tracking-wider mb-2">RESERVE YOUR SPOT</h3>
                  <p className="text-[#c5c9ac] font-sans text-xs">Unlock your complimentary calibration session.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-bold text-neutral-400 uppercase tracking-widest block">FULL NAME</label>
                      <input
                        id="inquiry-name-field"
                        value={formData.name}
                        onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                        className="w-full bg-[#1e1e1e] border border-white/10 text-white py-3 px-4 focus:outline-none focus:border-primary-fixed focus:ring-0 transition-all font-sans text-sm rounded-sm placeholder:text-neutral-600"
                        placeholder="John Doe"
                        type="text"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-sans font-bold text-neutral-400 uppercase tracking-widest block">PHONE NUMBER</label>
                      <input
                        id="inquiry-phone-field"
                        value={formData.phone}
                        onChange={(e) => setFormData(p => ({ ...p, phone: e.target.value }))}
                        className="w-full bg-[#1e1e1e] border border-white/10 text-white py-3 px-4 focus:outline-none focus:border-primary-fixed focus:ring-0 transition-all font-sans text-sm rounded-sm placeholder:text-neutral-600"
                        placeholder="+91"
                        type="tel"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans font-bold text-neutral-400 uppercase tracking-widest block">EMAIL ADDRESS</label>
                    <input
                      id="inquiry-email-field"
                      value={formData.email}
                      onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                      className="w-full bg-[#1e1e1e] border border-white/10 text-white py-3 px-4 focus:outline-none focus:border-primary-fixed focus:ring-0 transition-all font-sans text-sm rounded-sm placeholder:text-neutral-600"
                      placeholder="john@example.com"
                      type="email"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-sans font-bold text-neutral-400 uppercase tracking-widest block">FITNESS GOAL</label>
                    <select
                      id="inquiry-goal-field"
                      value={formData.goal}
                      onChange={(e) => setFormData(p => ({ ...p, goal: e.target.value }))}
                      className="w-full bg-[#1e1e1e] border border-white/10 text-white py-3 px-4 focus:outline-none focus:border-primary-fixed focus:ring-0 transition-all font-sans text-sm rounded-sm cursor-pointer select-none"
                    >
                      <option>Weight Loss</option>
                      <option>Muscle Gain</option>
                      <option>General Fitness</option>
                      <option>Athletic Performance</option>
                    </select>
                  </div>

                  <button
                    id="inquiry-submit-btn"
                    className="w-full py-4 bg-primary-fixed hover:bg-primary-fixed-dim text-black font-sans font-bold text-xs uppercase tracking-widest transition-all rounded-sm shadow-[0_0_20px_rgba(202,243,0,0.25)] hover:shadow-[0_0_35px_rgba(202,243,0,0.4)] cursor-pointer"
                    type="submit"
                  >
                    BOOK MY COMPLIMENTARY SESSION
                  </button>
                  <p className="text-center text-[10px] text-neutral-500 font-sans">
                    By submitting your details, you agree to our Terms and Privacy Policy loops.
                  </p>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="form-done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-primary-fixed/20 flex items-center justify-center mx-auto border-2 border-primary-fixed text-primary-fixed select-none">
                  <AnimatedIcon name="check_circle" size={36} className="text-primary-fixed" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-headline text-3xl text-white uppercase tracking-wider">Spot Reserved!</h3>
                  <p className="font-sans text-neutral-350 text-sm max-w-sm mx-auto leading-relaxed">
                    Success, <span className="text-primary-fixed font-bold">{formData.name}</span>. An elite training practitioner will call you on your terminal (<span className="text-primary-fixed font-semibold">{formData.phone}</span>) within 2 hours. Keep your device active!
                  </p>
                </div>
                <button
                  id="form-reset-btn"
                  onClick={() => {
                    setFormData({ name: '', phone: '', email: '', goal: 'Weight Loss' });
                    setFormDataSubmitted(false);
                  }}
                  className="text-neutral-500 hover:text-white transition-colors underline font-sans text-xs tracking-wider"
                >
                  Edit details or submit another spot
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Expanded FAQ sections accordion list */}
      <section className="py-24 bg-surface max-w-3xl mx-auto px-6">
        <h2 className="font-headline text-4xl md:text-5xl text-white mb-12 text-center">
          FREQUENTLY ASKED <span className="text-primary-fixed italic font-bold">QUESTIONS</span>
        </h2>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="glass-card rounded-sm overflow-hidden border border-white/5">
                <button
                  id={`faq-accordion-toggle-${idx}`}
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-6 flex justify-between items-center text-left transition-colors hover:bg-white/5"
                >
                  <span className="font-sans font-bold text-sm text-white uppercase tracking-wider shrink-0">
                    {faq.question}
                  </span>
                  <AnimatedIcon
                    name="expand_more"
                    size={24}
                    className={`text-primary-fixed transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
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
      </section>

      {/* Live Interactive Maps & Location Segment */}
      <section className="py-24 border-t border-white/5 bg-surface-container-low/25">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Address Cord & Location Metadata info */}
            <div className="lg:col-span-5 flex flex-col justify-center p-8 md:p-12 glass-card rounded-sm border border-primary-fixed/20 shadow-xl shadow-black/85 text-center lg:text-left relative overflow-hidden group hover:border-primary-fixed/40 transition-all duration-300">
              <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none select-none transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
                <AnimatedIcon name="location_on" size={160} className="text-primary-fixed" />
              </div>
              
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 rounded-full bg-primary-fixed/10 flex items-center justify-center mx-auto lg:mx-0 group-hover:bg-primary-fixed/20 transition-colors">
                  <AnimatedIcon name="location_on" size={36} className="text-primary-fixed" />
                </div>
                
                <div className="space-y-2">
                  <span className="text-primary-fixed font-sans font-bold text-xs uppercase tracking-widest block">HQ SANCTUARY</span>
                  <h3 className="font-headline text-3xl text-white uppercase tracking-wide">VICKY FITNESS</h3>
                  <p className="text-neutral-300 font-sans text-xs md:text-sm leading-relaxed">
                    Main Road, Near Charkha Park, Motihari, Bihar 845401, India
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5 space-y-2">
                  <p className="text-[11px] font-sans text-neutral-500 uppercase tracking-widest">PROXIMITY LANDMARK</p>
                  <p className="text-xs font-sans text-neutral-350">Situated right on the main access pipeline for straightforward commuting and tactical navigation.</p>
                </div>

                <div className="pt-4">
                  <a
                    href="https://maps.google.com?q=Charkha+Park+Motihari"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-primary-fixed font-sans font-bold text-xs border-b border-primary-fixed pb-1 hover:brightness-110 tracking-widest uppercase hover:gap-3 transition-all"
                  >
                    GET DIRECTIONS ON GOOGLE MAPS <AnimatedIcon name="arrow_right" size={14} className="text-primary-fixed" />
                  </a>
                </div>
              </div>
            </div>

            {/* Live Interactive Google Maps Iframe Frame */}
            <div className="lg:col-span-7 h-[400px] lg:h-auto min-h-[380px] rounded-sm overflow-hidden border border-white/5 hover:border-primary-fixed/20 transition-all duration-300 relative shadow-xl shadow-black/80">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3566.00314716973!2d84.92466077787621!3d26.648381676805787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399335d48fdcf719%3A0x63d558e616acc61b!2sVicky%20Fitness!5e0!3m2!1sen!2sin!4v1781184725217!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 filter invert-[90%] hue-rotate-[180deg] contrast-[110%] brightness-[85%] grayscale"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
