import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const BeforeAfter = () => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    // Support both mouse and touch events
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    
    let newPos = ((clientX - rect.left) / rect.width) * 100;
    // Clamp the position between 0 and 100
    newPos = Math.max(0, Math.min(newPos, 100));
    
    setPosition(newPos);
  }, [isDragging]);

  const handleUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Global event listeners for dragging outside the container
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleUp);
      window.addEventListener('touchmove', handleMove, { passive: false });
      window.addEventListener('touchend', handleUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [isDragging, handleMove, handleUp]);

  const handleDown = (e) => {
    setIsDragging(true);
    // Allow clicking anywhere on the container to snap the slider
    handleMove(e);
  };

  return (
    <section id="transformation" className="relative py-32 lg:py-48 px-6 md:px-12 bg-ivory">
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
            The Transformation
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-beige-darker leading-tight drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]">
            Vision to Reality
          </h2>
          <p className="mt-8 text-lg font-sans text-beige-darker/70 font-light max-w-xl mx-auto">
            Drag the slider to reveal how we reimagine spaces, elevating them from ordinary to extraordinary.
          </p>
        </motion.div>

        {/* Interactive Slider Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9] rounded-[24px] overflow-hidden shadow-[0_25px_60px_rgba(212,196,168,0.3)] bg-beige-light cursor-ew-resize select-none"
          ref={containerRef}
          onMouseDown={handleDown}
          onTouchStart={handleDown}
        >
          
          {/* Base Layer: 'Before' Image (Locally Generated AI Image) */}
          <div className="absolute inset-0 w-full h-full">
            <img src="/images/before_room.png" alt="Before Transformation" className="w-full h-full object-cover" />
          </div>

          {/* Top Layer: 'After' Image (Clipped dynamically via inset) */}
          <div 
            className="absolute inset-0 w-full h-full border-r border-gold-muted/30 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img src="/images/after_room.jpg" alt="After Transformation" className="w-full h-full object-cover" />
          </div>

          {/* Floating Labels */}
          <div className="absolute top-6 left-6 z-10 px-5 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_4px_16px_rgba(212,196,168,0.2)] pointer-events-none">
            <span className="font-serif text-beige-darker tracking-widest uppercase text-xs font-semibold">After</span>
          </div>
          
          <div className="absolute top-6 right-6 z-10 px-5 py-2 rounded-full bg-beige-light/40 backdrop-blur-md border border-beige-dark/30 shadow-[0_4px_16px_rgba(212,196,168,0.2)] pointer-events-none">
            <span className="font-serif text-beige-darker/80 tracking-widest uppercase text-xs font-semibold">Before</span>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-[2px] bg-gold-muted/80 z-20 transition-transform duration-75"
            style={{ left: `${position}%` }}
          >
            {/* Draggable Button */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white/60 backdrop-blur-lg rounded-full border border-white flex items-center justify-center shadow-[0_8px_32px_rgba(212,196,168,0.5)]">
              {/* Left/Right SVG Icon in deep taupe */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-beige-darker">
                <path d="M10 8L6 12L10 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 8L18 12L14 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfter;
