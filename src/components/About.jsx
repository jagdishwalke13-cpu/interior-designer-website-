import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="relative py-32 lg:py-48 px-6 md:px-12 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image Container */}
          <motion.div
            initial={{ opacity: 0, y: 80, x: -40 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-1 relative w-full aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] max-w-md mx-auto lg:max-w-none"
          >
            {/* Soft-rounded container */}
            <div className="w-full h-full bg-beige-light rounded-t-full rounded-b-full overflow-hidden shadow-[0_20px_50px_rgba(212,196,168,0.4)] border-8 border-white">
              <img src="/images/about_corner.png" alt="Luxury Decor Corner" className="w-full h-full object-cover" />
            </div>
            
            {/* Decorative Element */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
              className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full border border-gold-muted/40 backdrop-blur-md flex items-center justify-center shadow-[0_8px_32px_rgba(255,255,255,0.8)]"
            >
              <span className="text-gold-muted font-serif italic text-lg">Aura</span>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="order-2 lg:order-2 flex flex-col justify-center items-start text-left"
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-sm tracking-[0.25em] font-sans text-gold-muted uppercase mb-6"
            >
              Our Philosophy
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-serif text-beige-darker leading-[1.1] mb-10 drop-shadow-[0_2px_8px_rgba(255,255,255,0.6)]"
            >
              Redefining <br className="hidden md:block" />
              <span className="italic text-gold-muted">Luxury</span> Spaces
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-xl font-sans text-beige-darker/80 font-light leading-relaxed max-w-xl"
            >
              We believe that true luxury lies in the delicate balance between timeless elegance and modern tranquility. Our approach strips away the unnecessary, focusing on curated materials, breathability, and natural light to create environments that resonate with the soul.
            </motion.p>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="text-lg md:text-xl font-sans text-beige-darker/80 font-light leading-relaxed max-w-xl mt-6"
            >
              Every space we touch is a testament to understated refinement, designed not just to be seen, but to be deeply experienced.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-14"
            >
              <button className="group flex items-center gap-4 text-beige-darker font-sans font-medium tracking-widest uppercase text-sm hover:text-gold-muted transition-colors duration-300">
                <span className="border-b border-beige-darker group-hover:border-gold-muted pb-1 transition-colors duration-300">
                  Read Our Story
                </span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-2 transition-transform duration-300">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
