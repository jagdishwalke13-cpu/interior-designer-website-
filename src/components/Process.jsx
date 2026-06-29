import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Consultation & Vision',
    description: 'We begin by understanding your lifestyle, aesthetic preferences, and the inherent potential of your space. A collaborative dialogue to set the foundation.',
    img: '/images/process_1.jpg'
  },
  {
    number: '02',
    title: 'Concept & Architecture',
    description: 'Our team develops comprehensive spatial plans, 3D visualizations, and architectural concepts, marrying form with flawless function.',
    img: '/images/process_2.jpg'
  },
  {
    number: '03',
    title: 'Material Curation',
    description: 'Sourcing the finest global materials—from Italian marble to bespoke textiles—ensuring every texture aligns with the luxury narrative.',
    img: '/images/process_3.jpg'
  },
  {
    number: '04',
    title: 'Execution & Styling',
    description: 'Master craftsmen bring the vision to life. We oversee every detail, concluding with expert styling for a turnkey reveal.',
    img: '/images/process_4.jpg'
  }
];

const Process = () => {
  const containerRef = useRef(null);
  
  // Track vertical scroll progress relative to this section
  // 'start center' means the animation starts when the top of the section hits the center of the viewport
  // 'end center' means it finishes when the bottom of the section hits the center of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 60%", "end 60%"]
  });

  // Map individual card opacities and scales strictly to the scroll progress
  // so they pop up exactly as the timeline line draws past them.
  const opacities = [
    useTransform(scrollYProgress, [0, 0.2], [0, 1]),
    useTransform(scrollYProgress, [0.25, 0.45], [0, 1]),
    useTransform(scrollYProgress, [0.5, 0.7], [0, 1]),
    useTransform(scrollYProgress, [0.75, 0.95], [0, 1]),
  ];

  const scales = [
    useTransform(scrollYProgress, [0, 0.2], [0.8, 1]),
    useTransform(scrollYProgress, [0.25, 0.45], [0.8, 1]),
    useTransform(scrollYProgress, [0.5, 0.7], [0.8, 1]),
    useTransform(scrollYProgress, [0.75, 0.95], [0.8, 1]),
  ];

  return (
    <section id="process" className="relative py-32 lg:py-48 px-6 md:px-12 bg-ivory" ref={containerRef}>
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-32">
          <span className="block text-sm tracking-[0.25em] font-sans text-gold-muted uppercase mb-6">
            How We Work
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-beige-darker leading-tight drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]">
            Bringing Your Vision <br />
            <span className="italic text-gold-muted">To Life</span>
          </h2>
        </div>

        {/* Timeline Architecture */}
        <div className="relative">
          
          {/* Vertical Background Line (Mobile/Tablet) */}
          <div className="absolute left-[31px] md:left-[47px] top-0 bottom-0 w-[2px] bg-beige-dark/20 lg:hidden rounded-full"></div>
          {/* Vertical Animated Line (Mobile/Tablet) */}
          <motion.div 
            className="absolute left-[31px] md:left-[47px] top-0 bottom-0 w-[2px] bg-gold-muted origin-top lg:hidden rounded-full shadow-[0_0_8px_rgba(197,168,128,0.8)] z-0"
            style={{ scaleY: scrollYProgress }}
          />

          {/* Horizontal Background Line (Desktop) */}
          <div className="hidden lg:block absolute top-[47px] left-[10%] right-[10%] h-[2px] bg-beige-dark/20 rounded-full"></div>
          {/* Horizontal Animated Line (Desktop) */}
          <motion.div 
            className="hidden lg:block absolute top-[47px] left-[10%] right-[10%] h-[2px] bg-gold-muted origin-left rounded-full shadow-[0_0_8px_rgba(197,168,128,0.8)] z-0"
            style={{ scaleX: scrollYProgress }}
          />

          {/* Steps Container */}
          <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-16 lg:gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-row lg:flex-col items-start lg:items-center w-full lg:w-1/4 group">
                
                {/* Timeline Node with Thumbnail */}
                <motion.div 
                  style={{ opacity: opacities[idx], scale: scales[idx] }}
                  className="flex-shrink-0 w-20 h-20 md:w-28 md:h-28 rounded-full border-[3px] border-gold-muted bg-ivory shadow-[0_0_30px_rgba(212,196,168,0.6)] relative z-20 overflow-hidden group-hover:shadow-[0_0_40px_rgba(197,168,128,0.8)] transition-shadow duration-500"
                >
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
                  
                  {/* Subtle pulsing glow behind the node */}
                  <div className="absolute inset-0 rounded-full bg-gold-muted/10 blur-md -z-10"></div>
                </motion.div>

                {/* Glassmorphic Step Card */}
                <motion.div 
                  style={{ opacity: opacities[idx], y: useTransform(opacities[idx], [0, 1], [30, 0]) }}
                  className="ml-8 lg:ml-0 lg:mt-12 p-6 md:p-8 rounded-[24px] bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_32px_rgba(212,196,168,0.2)] text-left lg:text-center w-full relative z-10 hover:shadow-[0_15px_40px_rgba(212,196,168,0.3)] hover:-translate-y-2 transition-all duration-300"
                >
                  <h3 className="font-serif text-xl md:text-2xl text-beige-darker mb-3">{step.title}</h3>
                  <p className="font-sans text-sm md:text-base text-beige-darker/80 font-light leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
                
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Process;
