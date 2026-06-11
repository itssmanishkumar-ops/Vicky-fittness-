import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TabId } from './types';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ProgramsView from './components/ProgramsView';
import ExpertsView from './components/ExpertsView';
import GalleryView from './components/GalleryView';
import ContactView from './components/ContactView';
import { Instagram, Facebook, Youtube, Menu, X, ArrowUp } from 'lucide-react';

const TABS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'programs', label: 'Training' },
  { id: 'experts', label: 'Experts' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Switch tabs & scroll to top of viewport instantly
  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Enforce scroll to top immediately when activeTab changes
  React.useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    if (document.body) {
      document.body.scrollTop = 0;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans overflow-x-hidden flex flex-col justify-between selection:bg-primary-fixed selection:text-black">
      
      {/* Structural Top Navigation Bar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/85 backdrop-blur-md border-b border-white/5 select-none">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          
          {/* Logo brand */}
          <button
            onClick={() => handleTabChange('home')}
            className="font-headline text-3xl text-primary-fixed uppercase tracking-wider font-bold cursor-pointer text-left focus:outline-none"
          >
            VICKY FITNESS
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-link-${tab.id}`}
                  onClick={() => handleTabChange(tab.id)}
                  className={`font-medium text-sm transition-all pb-1 cursor-pointer hover:text-white capitalize focus:outline-none ${
                    isSelected
                      ? 'text-primary-fixed font-bold border-b-2 border-primary-fixed'
                      : 'text-neutral-400'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Header Action Button */}
          <div className="hidden lg:flex items-center">
            <button
              id="header-join-now-btn"
              onClick={() => handleTabChange('contact')}
              className="bg-primary-fixed text-black text-xs font-bold px-6 py-2.5 rounded-full uppercase tracking-wider hover:scale-105 active:scale-95 transition-all focus:outline-none hover:shadow-[0_0_15px_rgba(212,255,0,0.5)] cursor-pointer"
            >
              Join Now
            </button>
          </div>

          {/* Hamburger Mobile Menu Toggle */}
          <button
            id="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-primary-fixed font-bold hover:opacity-80 transition-opacity cursor-pointer focus:outline-none p-1 shrink-0"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-[68px] left-0 w-full z-45 bg-black border-b border-white/10 select-none overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6 font-headline text-3xl text-left bg-surface-container-lowest">
              {TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`mobile-nav-link-${tab.id}`}
                    onClick={() => handleTabChange(tab.id)}
                    className={`uppercase tracking-wider transition-colors outline-none text-left cursor-pointer ${
                      isSelected ? 'text-primary-fixed font-bold outline-dashed outline-1 outline-primary-fixed' : 'text-neutral-400'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
              <button
                id="mobile-drawer-join-btn"
                onClick={() => handleTabChange('contact')}
                className="w-full bg-primary-fixed text-black text-sm font-sans font-bold py-4 rounded-sm uppercase tracking-widest text-center mt-2 focus:outline-none cursor-pointer"
              >
                Join the Movement
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main viewport Container with Dynamic Switcher */}
      <main className="flex-grow pt-[68px] min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="w-full flex flex-col items-center"
          >
            {activeTab === 'home' && <HomeView onTabChange={handleTabChange} />}
            {activeTab === 'about' && <AboutView onTabChange={handleTabChange} />}
            {activeTab === 'programs' && <ProgramsView onTabChange={handleTabChange} />}
            {activeTab === 'experts' && <ExpertsView onTabChange={handleTabChange} />}
            {activeTab === 'gallery' && <GalleryView onTabChange={handleTabChange} />}
            {activeTab === 'contact' && <ContactView onTabChange={handleTabChange} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Kinetic Onyx Modular Brand Footer */}
      <footer className="bg-black/95 border-t border-white/5 pt-20 pb-10 select-none z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 items-start">
            
            {/* Left coordinates brand */}
            <div className="md:col-span-5 space-y-6">
              <h3 className="font-headline text-3xl text-primary-fixed uppercase tracking-wider font-bold">VICKY FITNESS</h3>
              <p className="font-sans text-neutral-450 text-xs md:text-sm leading-relaxed max-w-sm">
                The absolute gold standard for elite personal coaching, physical transformation metrics, and premium load targeting in Motihari, Bihar.
              </p>
              
              {/* Social Channels */}
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/vicky__fitness07?igsh=bXZ5bHp4ODR5cGtv"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-neutral-400 hover:text-primary-fixed hover:border-primary-fixed transition-colors"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-neutral-400 hover:text-primary-fixed hover:border-primary-fixed transition-colors"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://youtube.com/@vickyfitness01?si=OMhrLQqA1eML2t_x"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-neutral-400 hover:text-primary-fixed hover:border-primary-fixed transition-colors"
                >
                  <Youtube size={18} />
                </a>
              </div>
            </div>

            {/* Middle Nav Loops */}
            <div className="md:col-span-4 grid grid-cols-2 gap-8 text-left">
              <div className="space-y-4">
                <h4 className="font-sans font-bold text-xs text-white uppercase tracking-widest">Navigation</h4>
                <div className="flex flex-col gap-2.5 font-sans text-xs text-neutral-450">
                  <button onClick={() => handleTabChange('home')} className="hover:text-primary-fixed transition-colors text-left focus:outline-none cursor-pointer">Home</button>
                  <button onClick={() => handleTabChange('about')} className="hover:text-primary-fixed transition-colors text-left focus:outline-none cursor-pointer">About Us</button>
                  <button onClick={() => handleTabChange('programs')} className="hover:text-primary-fixed transition-colors text-left focus:outline-none cursor-pointer">Training</button>
                  <button onClick={() => handleTabChange('experts')} className="hover:text-primary-fixed transition-colors text-left focus:outline-none cursor-pointer">Experts Directory</button>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-sans font-bold text-xs text-white uppercase tracking-widest">Inquire</h4>
                <div className="flex flex-col gap-2.5 font-sans text-xs text-neutral-450">
                  <button onClick={() => handleTabChange('gallery')} className="hover:text-primary-fixed transition-colors text-left focus:outline-none cursor-pointer">Gallery</button>
                  <button onClick={() => handleTabChange('contact')} className="hover:text-primary-fixed transition-colors text-left focus:outline-none cursor-pointer">Memberships</button>
                  <button onClick={() => handleTabChange('contact')} className="hover:text-primary-fixed transition-colors text-left focus:outline-none cursor-pointer">Coordinates</button>
                </div>
              </div>
            </div>

            {/* Email subscription check */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-sans font-bold text-xs text-white uppercase tracking-widest pb-1 border-b border-white/5">Newsletter Pulse</h4>
              <p className="font-sans text-[11px] text-neutral-400">Receive periodic load calibration protocols.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you! You are subscribed to our performance pulse.');
                  (e.target as HTMLFormElement).reset();
                }}
                className="flex rounded-sm overflow-hidden border border-white/10"
              >
                <input
                  id="footer-email-sub"
                  type="email"
                  className="bg-surface-container py-2.5 px-4 text-xs text-white w-full focus:outline-none placeholder:text-neutral-600"
                  placeholder="EMAIL ADDRESS"
                  required
                />
                <button
                  type="submit"
                  className="bg-primary-fixed text-black text-xs font-bold px-4 hover:bg-primary-fixed-dim transition-colors cursor-pointer"
                >
                  OK
                </button>
              </form>
            </div>
          </div>

          {/* Legal division */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-neutral-500 font-sans tracking-wide">
            <div>© 2026 VICKY FITNESS PERFORMANCE METRICS. ALL RIGHTS RESERVED.</div>
            <div className="flex gap-6 uppercase tracking-wider font-semibold">
              <span className="hover:text-primary-fixed transition-colors cursor-pointer" onClick={() => handleTabChange('about')}>PRIVACY</span>
              <span className="hover:text-primary-fixed transition-colors cursor-pointer" onClick={() => handleTabChange('about')}>TERMS</span>
              <span className="hover:text-primary-fixed transition-colors cursor-pointer" onClick={() => handleTabChange('contact')}>FAQ</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to top & Whatsapp Floating action loops */}
      <div className="fixed bottom-6 right-6 z-45 flex flex-col gap-3 select-none">
        {/* Back to top */}
        <button
          onClick={handleScrollToTop}
          className="w-10 h-10 rounded-full bg-surface-container border border-white/10 flex items-center justify-center text-primary-fixed shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer focus:outline-none"
        >
          <ArrowUp size={16} />
        </button>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/917050382717"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-primary-fixed rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(202,243,0,0.4)] hover:scale-110 active:scale-95 transition-all text-black hover:brightness-110 focus:outline-none cursor-pointer"
        >
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>

    </div>
  );
}

