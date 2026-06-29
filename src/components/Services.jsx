import { motion } from 'framer-motion';
import { Home, Building2, Box, Layers } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Architectural Design',
    description: 'Bespoke structural concepts blending form with flawless function.',
    icon: Building2,
    bgImage: '/images/service_1.jpg',
  },
  {
    id: 2,
    title: 'Interior Curation',
    description: 'Curated styling with luxury materials, textures, and custom pieces.',
    icon: Home,
    bgImage: '/images/service_2.jpg',
  },
  {
    id: 3,
    title: 'Custom Furniture',
    description: 'Handcrafted, signature furniture designed specifically for your space.',
    icon: Box,
    bgImage: '/images/service_3.jpg',
  },
  {
    id: 4,
    title: 'Spatial Planning',
    description: 'Optimizing flow, light, and symmetry for harmonious living.',
    icon: Layers,
    bgImage: '/images/service_4.png',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  },
};

const Services = () => {
  return (
    <section id="services" className="relative py-32 lg:py-48 px-6 md:px-12 bg-ivory">
      {/* Background Decorative Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-beige-light/30 to-ivory pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="block text-sm tracking-[0.25em] font-sans text-gold-muted uppercase mb-6">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-beige-darker leading-tight drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]">
            Our Design Expertise
          </h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                className="group relative flex flex-col items-center text-center p-8 lg:p-12 bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(212,196,168,0.15)] hover:shadow-[0_20px_50px_rgba(212,196,168,0.3)] transition-all duration-500 overflow-hidden"
              >
                {/* Subtle Background Texture on Hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-700 ease-out z-0">
                  <img src={service.bgImage} alt={service.title} className="w-full h-full object-cover grayscale mix-blend-multiply" />
                </div>
                
                <div className="absolute inset-0 bg-ivory/80 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none mix-blend-overlay"></div>

                <div className="w-16 h-16 rounded-full bg-ivory/80 border border-gold-muted/30 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-ivory transition-all duration-500 shadow-[0_4px_16px_rgba(212,196,168,0.2)] relative z-20">
                  <IconComponent strokeWidth={1.5} className="w-8 h-8 text-gold-muted" />
                </div>
                
                <h3 className="font-serif text-2xl text-beige-darker mb-4 relative z-20">
                  {service.title}
                </h3>
                
                <p className="font-sans text-sm text-beige-darker/70 font-light leading-relaxed max-w-xs relative z-20 group-hover:text-beige-darker/90 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Decorative Bottom Line on Hover */}
                <div className="absolute bottom-10 w-8 h-[1px] bg-gold-muted opacity-0 group-hover:opacity-100 group-hover:translate-y-2 transition-all duration-500 z-20"></div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
