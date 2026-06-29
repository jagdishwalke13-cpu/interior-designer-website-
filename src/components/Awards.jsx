import { motion } from 'framer-motion';

const logos = [
  { 
    logo: () => <div className="font-serif text-2xl md:text-3xl tracking-widest font-bold">VOGUE</div>, 
    name: 'Vogue Living' 
  },
  { 
    logo: () => <div className="font-sans text-sm md:text-base tracking-[0.3em] font-light text-center leading-tight">ARCHITECTURAL<br/>DIGEST</div>, 
    name: 'AD100' 
  },
  { 
    logo: () => <div className="font-serif text-3xl md:text-4xl italic font-medium pr-4">ELLE DECOR</div>, 
    name: 'Elle Decor' 
  },
  { 
    logo: () => <div className="font-sans text-2xl md:text-4xl font-bold tracking-tighter lowercase">dezeen</div>, 
    name: 'Dezeen' 
  },
  { 
    logo: () => <div className="font-sans text-xl md:text-2xl tracking-widest border-[3px] border-current px-3 py-1 font-bold">DWELL</div>, 
    name: 'Dwell Magazine' 
  },
  { 
    logo: () => <div className="font-serif text-2xl md:text-3xl tracking-widest uppercase">Wallpaper*</div>, 
    name: 'Wallpaper*' 
  }
];

const LogoSet = () => (
  <div className="flex items-center space-x-20 md:space-x-32 px-10 md:px-16 w-max">
    {logos.map((item, index) => {
      const LogoComponent = item.logo;
      return (
        <div 
          key={index} 
          className="flex flex-col items-center justify-center gap-6 text-beige-darker/40 hover:text-gold-muted transition-colors duration-500 group/logo cursor-default"
        >
          <div className="transform group-hover/logo:scale-105 transition-transform duration-500 flex items-center justify-center h-16">
            <LogoComponent />
          </div>
        </div>
      );
    })}
  </div>
);

const Awards = () => {
  return (
    <section id="awards" className="relative py-24 bg-ivory border-t border-b border-beige-dark/10 overflow-hidden">
      <div className="max-w-[100vw] mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h3 className="font-sans text-xs md:text-sm tracking-[0.3em] uppercase text-beige-darker font-semibold">
            Recognized By
          </h3>
        </motion.div>

        {/* Infinite Scroll Marquee Container */}
        {/* Using a fixed pixel value for the mask to ensure it doesn't aggressively cut off logos on smaller mobile screens */}
        <div 
          className="relative flex overflow-hidden w-full"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 40px, black calc(100% - 40px), transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 40px, black calc(100% - 40px), transparent)',
          }}
        >
          
          {/* Scrolling Track: Pauses on hover */}
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {/* Render two identical sets of logos for seamless infinite looping */}
            <LogoSet />
            <LogoSet />
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

export default Awards;
