import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  // Scroll-Based Cinematic Transition
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const yPos = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);

  return (
    <div ref={containerRef} className="relative h-[200vh] bg-ivory">
      {/* Sticky container pins the video block to the viewport while scrolling */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ivory">
        
        {/* Cinematic Background Video/Image */}
        <motion.div
          style={{ scale: backgroundScale, opacity: backgroundOpacity }}
          className="absolute inset-0 w-full h-full origin-top"
        >
          <img src="/images/hero_bg.png" alt="Luxury Living Room" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-beige-dark/10 via-transparent to-ivory"></div>
        </motion.div>
        
        <motion.div 
          style={{ scale, opacity, y: yPos }}
          className="relative h-full w-full origin-bottom flex flex-col items-center justify-center pt-24"
        >

          {/* Hero Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-6xl mx-auto mt-16 md:mt-24">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="font-serif text-beige-darker leading-[1.1] tracking-tight drop-shadow-[0_4px_16px_rgba(255,255,255,0.9)]"
              // Fluid Typography scaling from mobile to 4K
              style={{ fontSize: 'clamp(3.5rem, 8vw, 8rem)' }}
            >
              Elevate Your <br />
              <span className="italic text-gold-muted">Living Space</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
              className="mt-8 text-lg md:text-2xl text-beige-darker/90 font-sans max-w-2xl font-light leading-relaxed drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]"
            >
              Curated designs that blend timeless elegance with modern tranquility.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
              className="mt-12"
            >
              {/* Glassmorphic CTA Button */}
              <button className="px-10 py-5 rounded-full bg-white/40 backdrop-blur-lg border border-white/80 text-beige-darker font-semibold tracking-widest uppercase text-sm hover:bg-white/70 transition-all duration-300 shadow-[0_8px_32px_rgba(255,255,255,0.8)] hover:shadow-[0_12px_48px_rgba(255,255,255,1)]">
                Discover Our Portfolio
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
