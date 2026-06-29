import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  { id: 1, category: 'Living Room', title: 'The Glass House', height: 'h-[400px]', img: '/images/port_1.jpg' },
  { id: 2, category: 'Kitchen', title: 'Oasis Kitchen', height: 'h-[500px]', img: '/images/port_2.jpg' },
  { id: 3, category: 'Commercial', title: 'Lumiere Boutique', height: 'h-[300px]', img: '/images/port_3.jpg' },
  { id: 4, category: 'Bedroom', title: 'Serenity Master', height: 'h-[450px]', img: '/images/port_4.jpg' },
  { id: 5, category: 'Living Room', title: 'Aura Dining', height: 'h-[350px]', img: '/images/port_5.jpg' },
  { id: 6, category: 'Commercial', title: 'The Grand Lobby', height: 'h-[550px]', img: '/images/port_6.jpg' },
  { id: 7, category: 'Kitchen', title: 'Minimalist Prep', height: 'h-[300px]', img: '/images/port_7.jpg' },
  { id: 8, category: 'Bedroom', title: 'Coastal Villa', height: 'h-[400px]', img: '/images/port_8.jpg' },
];

const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Commercial'];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <section id="portfolio" className="relative py-32 lg:py-48 px-6 md:px-12 bg-ivory">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="block text-sm tracking-[0.25em] font-sans text-gold-muted uppercase mb-6">
            Featured Projects
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-beige-darker leading-tight drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]">
            Our Portfolio
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className="relative px-6 py-2 text-sm font-sans tracking-widest uppercase transition-colors duration-300 z-10"
            >
              <span className={`relative z-10 ${activeCategory === category ? 'text-beige-darker font-medium' : 'text-beige-darker/60 hover:text-beige-darker'}`}>
                {category}
              </span>
              
              {/* Active Tab Glassmorphic Pill */}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white/60 backdrop-blur-md rounded-full shadow-[0_4px_16px_rgba(212,196,168,0.2)] border border-white/80"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`break-inside-avoid mb-8 relative rounded-3xl overflow-hidden group shadow-[0_15px_40px_rgba(212,196,168,0.2)] ${project.height} bg-beige-light cursor-pointer`}
              >
                {/* Project Image */}
                <div className="absolute inset-0 w-full h-full bg-beige-light group-hover:scale-105 transition-transform duration-700 ease-[0.22,1,0.36,1]">
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
                </div>

                {/* Glassmorphic Overlay on Hover */}
                <div className="absolute inset-0 bg-white/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out flex flex-col items-center justify-center border border-white/50">
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center px-6"
                  >
                    <h3 className="text-3xl font-serif text-beige-darker mb-2 drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
                      {project.title}
                    </h3>
                    <p className="text-sm font-sans text-gold-muted tracking-widest uppercase font-medium">
                      {project.category}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Portfolio;
