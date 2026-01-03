
import { useState, useEffect } from 'react';
import Navbar, { AgrixLogo } from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import SensorShowcase from './components/SensorShowcase';
import OrderSection from './components/OrderSection';
import AppSection from './components/AppSection';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';

const App = () => {
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen relative selection:bg-[#fbbf24] selection:text-black transition-colors duration-500 bg-white dark:bg-[#0c0c0c]">
      <div className="animate-fadeIn relative">
        <Navbar 
          onOpenAppModal={() => setIsAppModalOpen(true)} 
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
          onGoToApp={() => setIsAppModalOpen(true)}
          onNavigate={scrollToSection}
        />
        
        <main className="relative">
          <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute top-[5%] -left-[10%] w-[80vw] h-[80vw] bg-[#a3e635]/5 dark:bg-[#a3e635]/2 blur-[140px] rounded-full"></div>
            <div className="absolute top-[40%] -right-[15%] w-[70vw] h-[70vw] bg-[#fbbf24]/5 dark:bg-[#fbbf24]/2 blur-[140px] rounded-full"></div>
            <div className="absolute bottom-[10%] -left-[10%] w-[60vw] h-[60vw] bg-blue-500/5 dark:bg-blue-500/2 blur-[140px] rounded-full"></div>
          </div>

          <div className="relative z-10">
            <Hero 
              onOpenAppModal={() => setIsAppModalOpen(true)} 
              onGoToDashboard={() => setIsAppModalOpen(true)}
              onScrollToOrder={() => scrollToSection('order')}
            />
            <About />
            <HowItWorks />
            <SensorShowcase />
            <OrderSection />
            <AppSection onOpenDashboard={() => setIsAppModalOpen(true)} />
            <Testimonials />
            <Contact />
          </div>
        </main>
        <Footer onNavigate={scrollToSection} />
      </div>

      {isAppModalOpen && (
        <Modal 
          title="Coming Soon" 
          onClose={() => setIsAppModalOpen(false)}
        >
          <div className="space-y-8">
            <div className="bg-[#121212] p-8 rounded-[2.5rem] border border-white/5">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 bg-[#1e293b]/40 rounded-2xl flex items-center justify-center border border-[#3b82f6]/20 shadow-lg">
                    <AgrixLogo className="w-10 h-10" />
                  </div>
                  <div>
                    <h4 className="font-black text-white text-xl">Web Portal</h4>
                    <p className="text-[10px] text-stone-500 font-black uppercase tracking-widest mt-1">Industrial Intelligence</p>
                  </div>
                </div>
                <div className="bg-[#1e293b] px-3 py-1.5 rounded-full border border-[#3b82f6]/20">
                  <span className="text-[#3b82f6] text-[8px] font-black uppercase tracking-wider">COMING SOON</span>
                </div>
              </div>
              <p className="text-stone-400 text-sm mb-6 leading-relaxed">
                The Agrix Command Center is currently in closed beta testing with our partner cooperatives in Taliouine.
              </p>
              <button disabled className="w-full bg-stone-800 text-stone-600 py-4 rounded-2xl font-black text-center cursor-not-allowed">
                Access Locked
              </button>
            </div>

            <div className="text-center py-6 border-t border-stone-800">
               <p className="text-stone-500 font-bold mb-4 italic">Want to be an early adopter?</p>
               <a 
                href="https://wa.me/212649495374" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#fbbf24] hover:text-[#a3e635] font-black text-lg transition-colors"
               >
                Message us on WhatsApp →
               </a>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default App;
