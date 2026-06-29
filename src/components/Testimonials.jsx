import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const reviews = [
  { 
    id: 1,
    name: 'Victoria Kensington', 
    location: 'London, UK', 
    text: 'An absolute revelation. The team transformed our historic townhouse into a modern sanctuary without losing its original soul. The attention to detail is unparalleled.' 
  },
  { 
    id: 2,
    name: 'Alexander Sterling', 
    location: 'New York, NY', 
    text: 'From the initial concept to the final execution, every step was seamless. They understood our vision immediately and elevated it far beyond our expectations.' 
  },
  { 
    id: 3,
    name: 'Isabella Rossi', 
    location: 'Milan, IT', 
    text: 'True artists of space and light. Our penthouse now feels like a curated gallery that is incredibly warm and inviting. A masterpiece of interior architecture.' 
  },
  { 
    id: 4,
    name: 'Jonathan Pierce', 
    location: 'Los Angeles, CA', 
    text: 'The glassmorphic elements and warm beige tones they incorporated completely changed how we interact with our living space. A truly transcendent experience.' 
  },
];

const Testimonials = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Extremely lightweight logic to track which card is active for the pagination dots
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = scrollRef.current.children[0].offsetWidth;
      // Depending on gap, we use an approximation to find the closest snapped card
      const newIndex = Math.round(scrollLeft / cardWidth);
      if (newIndex !== activeIndex) {
        setActiveIndex(Math.min(newIndex, reviews.length - 1));
      }
    }
  };

  const scrollToCard = (index) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0].offsetWidth;
      // Using standard gap calculation (approximate for smooth scroll)
      scrollRef.current.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  };

  return (
    <section id="testimonials" className="relative py-32 lg:py-48 px-0 bg-beige-light overflow-hidden">
      
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/testimonial_bg.jpg" 
          alt="Luxury Abstract Background" 
          className="w-full h-full object-cover opacity-30 object-center"
        />
        {/* Soft elegant blur over the image */}
        <div className="absolute inset-0 bg-ivory/80 backdrop-blur-[6px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 px-6"
        >
          <span className="block text-sm tracking-[0.25em] font-sans text-gold-muted uppercase mb-6">
            Words of Trust
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-beige-darker leading-tight drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]">
            Client Stories
          </h2>
        </motion.div>

        {/* Floating Glassmorphism Carousel Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative w-full"
        >
          {/* CSS Scroll-Snap Horizontal List */}
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 md:gap-8 pb-12 pt-8 px-6 md:px-12 custom-scrollbar scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reviews.map((review) => (
              <div 
                key={review.id} 
                className="relative flex flex-col flex-shrink-0 w-[85vw] md:w-[45vw] lg:w-[35vw] snap-center rounded-[32px] bg-white/40 backdrop-blur-[16px] border border-white shadow-[0_15px_40px_rgba(212,196,168,0.2)] hover:shadow-[0_20px_50px_rgba(212,196,168,0.4)] p-10 lg:p-12 transition-all duration-500 hover:-translate-y-2 group"
              >
                {/* Large Elegant Quotation Mark */}
                <span className="text-8xl font-serif text-gold-muted leading-none absolute top-4 left-6 opacity-40 group-hover:opacity-60 transition-opacity duration-300">
                  “
                </span>
                
                {/* Review Text */}
                <p className="font-serif text-lg md:text-xl lg:text-2xl text-beige-darker leading-relaxed mt-6 mb-12 relative z-10 font-light">
                  {review.text}
                </p>
                
                {/* Client Info */}
                <div className="mt-auto relative z-10 flex items-center justify-between border-t border-white/50 pt-6">
                  <div>
                    <h4 className="font-sans font-semibold text-beige-darker tracking-widest uppercase text-xs md:text-sm">
                      {review.name}
                    </h4>
                    <p className="font-sans text-[10px] md:text-xs tracking-[0.2em] text-beige-darker/60 uppercase mt-2">
                      {review.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Smooth Pagination Dots */}
          <div className="flex justify-center items-center gap-3 mt-4">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`transition-all duration-500 rounded-full ${
                  activeIndex === index 
                    ? 'w-10 h-2.5 bg-gold-muted' 
                    : 'w-2.5 h-2.5 bg-beige-darker/20 hover:bg-gold-muted/50'
                }`}
              />
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;
