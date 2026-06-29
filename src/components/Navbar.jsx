import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Dynamic styling based on whether we are on the home page with a video background
  // Or a standard page where we need a solid navbar.
  const navBackground = isHome ? 'bg-white/30 backdrop-blur-lg border-white/60' : 'bg-ivory/90 backdrop-blur-xl border-gold-muted/30 shadow-[0_4px_20px_rgba(212,196,168,0.2)]';

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12">
        <div className={`max-w-7xl mx-auto flex justify-between items-center border rounded-2xl px-6 py-4 shadow-[0_8px_32px_rgba(255,255,255,0.6)] transition-all duration-500 ${navBackground}`}>
          
          <Link to="/" className="text-xl md:text-2xl font-serif font-semibold text-beige-darker tracking-wider cursor-pointer">
            AURA <span className="text-gold-muted font-light">DESIGN</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            {[
              { name: 'Home', path: '/' },
              { name: 'Projects', path: '/projects' },
              { name: 'Services', path: '/services' },
              { name: 'Studio', path: '/studio' }
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.path} 
                className={`transition-colors font-sans text-sm tracking-widest uppercase ${location.pathname === item.path ? 'text-gold-muted font-medium border-b border-gold-muted pb-1' : 'text-beige-darker hover:text-gold-muted'}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button className="px-6 py-3 rounded-full bg-white/50 backdrop-blur-md border border-white/80 text-beige-darker font-medium text-xs tracking-widest uppercase hover:bg-white/80 transition-all duration-300 shadow-[0_4px_16px_rgba(255,255,255,0.7)]">
              Let's Talk
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button 
            className="md:hidden flex flex-col justify-center items-center w-12 h-12 z-[60] rounded-full bg-white/50 backdrop-blur-md border border-white/60 focus:outline-none shadow-[0_4px_16px_rgba(255,255,255,0.7)]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <span className={`block w-5 h-[1.5px] bg-beige-darker transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-45 translate-y-[1.5px]' : '-translate-y-1'}`}></span>
            <span className={`block w-5 h-[1.5px] bg-beige-darker transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`block w-5 h-[1.5px] bg-beige-darker transition-transform duration-300 ease-in-out ${isOpen ? '-rotate-45 -translate-y-[1.5px]' : 'translate-y-1'}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-ivory/95 backdrop-blur-xl flex flex-col items-center justify-center px-6"
          >
            <div className="flex flex-col items-center space-y-8 w-full max-w-sm">
              {[
                { name: 'Home', path: '/' },
                { name: 'Projects', path: '/projects' },
                { name: 'Services', path: '/services' },
                { name: 'Studio', path: '/studio' }
              ].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="w-full"
                >
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-4xl font-serif transition-colors min-h-[48px] flex items-center justify-center w-full ${location.pathname === item.path ? 'text-gold-muted' : 'text-beige-darker hover:text-gold-muted'}`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8 px-8 py-4 w-full rounded-full bg-white/60 border border-white text-beige-darker font-medium tracking-widest uppercase text-sm shadow-[0_8px_32px_rgba(255,255,255,0.9)] min-h-[48px]"
              >
                Let's Talk
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
