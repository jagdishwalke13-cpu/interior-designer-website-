import { motion } from 'framer-motion';

const InstagramIcon = ({ className, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const LinkedinIcon = ({ className, strokeWidth = 1.5 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const team = [
  { 
    id: 1, 
    name: 'Elena Rostova', 
    role: 'Founder & Principal Architect', 
    shape: 'rounded-t-[140px] rounded-b-[30px]', // Elegant arch shape
    img: '/images/team_1.jpg',
  },
  { 
    id: 2, 
    name: 'Julian Vance', 
    role: 'Head of Interior Styling', 
    shape: 'rounded-t-[30px] rounded-b-[140px]', // Inverted arch
    img: '/images/team_2.jpg',
  },
  { 
    id: 3, 
    name: 'Sofia Lin', 
    role: 'Lead Spatial Designer', 
    shape: 'rounded-t-[140px] rounded-b-[30px]', 
    img: '/images/team_3.jpg',
  },
  { 
    id: 4, 
    name: 'Marcus Thorne', 
    role: 'Material & Texture Specialist', 
    shape: 'rounded-t-[30px] rounded-b-[140px]', 
    img: '/images/team_4.jpg',
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  },
};

const Team = () => {
  return (
    <section id="team" className="relative py-32 lg:py-48 px-0 md:px-12 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 px-6"
        >
          <span className="block text-sm tracking-[0.25em] font-sans text-gold-muted uppercase mb-6">
            Meet Our Designers
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-beige-darker leading-tight drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]">
            The Visionaries
          </h2>
        </motion.div>

        {/* Profile Architecture: Scroll-snap on mobile, Grid on desktop */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 pb-12 px-6 md:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible w-full"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Hide scrollbar specifically for the slider
        >
          {team.map((member) => (
            <motion.div 
              key={member.id}
              variants={itemVariants}
              className="relative flex flex-col items-center flex-shrink-0 w-[280px] sm:w-[320px] lg:w-auto snap-center group"
            >
              
              {/* Image Container with Custom Shape & Soft Shadow */}
              <div className={`relative w-full aspect-[3/4] overflow-hidden ${member.shape} shadow-[0_25px_50px_rgba(212,196,168,0.25)] bg-beige-light cursor-pointer border-[6px] border-white/40`}>
                
                {/* Professional Portrait */}
                <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700 ease-[0.22,1,0.36,1] z-0">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                </div>

                {/* Glassmorphic Lower-Third Overlay on Hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-white/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out flex items-center justify-center gap-6 border-t border-white/60 z-20">
                  <a href="#" aria-label="Instagram" className="text-gold-muted hover:text-beige-darker transition-colors duration-300 transform hover:scale-110">
                    <InstagramIcon strokeWidth={1.5} className="w-6 h-6" />
                  </a>
                  <a href="#" aria-label="LinkedIn" className="text-gold-muted hover:text-beige-darker transition-colors duration-300 transform hover:scale-110">
                    <LinkedinIcon strokeWidth={1.5} className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Text Info Below Image */}
              <div className="mt-8 text-center px-4">
                <h3 className="font-serif text-2xl text-beige-darker mb-2 group-hover:text-gold-muted transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-beige-darker/60 font-medium">
                  {member.role}
                </p>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Team;
