import { motion } from 'framer-motion';

const PageHero = ({ title, subtitle, bgImage }) => {
  return (
    <div className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center overflow-hidden bg-ivory">
      
      {/* Background Image with Parallax-like scale effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full z-0"
      >
        <img src={bgImage} alt={title} className="w-full h-full object-cover" />
        
        {/* Gradients to ensure text readability without using heavy black shadows */}
        <div className="absolute inset-0 bg-ivory/30 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/20 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/40 via-transparent to-transparent"></div>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 mt-16 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-beige-darker drop-shadow-[0_2px_12px_rgba(255,255,255,0.9)]"
        >
          {title}
        </motion.h1>
        
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="font-sans text-sm md:text-base tracking-[0.2em] uppercase text-beige-darker/80 mt-8 font-medium drop-shadow-[0_1px_4px_rgba(255,255,255,0.8)]"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="h-[1px] w-24 bg-gold-muted mt-8"
        ></motion.div>
      </div>

    </div>
  );
};

export default PageHero;
