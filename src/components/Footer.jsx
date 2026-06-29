import { Mail } from 'lucide-react';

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

const Footer = () => {
  return (
    <div className="relative bg-ivory w-full flex flex-col">
      {/* Pre-Footer CTA with Image Background */}
      <div className="relative py-40 px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden">
        
        {/* Cinematic Background Image for CTA */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/services_hero.png" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover opacity-60"
          />
          {/* Heavy gradient overlay to ensure the text is completely readable while keeping the luxury vibe */}
          <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/80 to-ivory/40"></div>
          <div className="absolute inset-0 bg-ivory/40 mix-blend-overlay"></div>
        </div>

        {/* CTA Content */}
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-beige-darker drop-shadow-[0_2px_12px_rgba(255,255,255,1)]">
            Ready to Transform <br/>
            <span className="italic text-gold-muted drop-shadow-none">Your Space?</span>
          </h2>
          
          <button className="mt-16 px-10 py-5 rounded-full bg-white/40 backdrop-blur-md border border-white/80 text-beige-darker font-medium text-xs tracking-[0.2em] uppercase hover:bg-white/90 hover:shadow-[0_0_30px_rgba(212,196,168,0.4)] transition-all duration-500 shadow-[0_8px_32px_rgba(255,255,255,0.8)] relative group overflow-hidden">
            <span className="relative z-10">Book a Consultation</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-1000"></div>
          </button>
        </div>
      </div>

      {/* Main Footer Architecture */}
      <footer className="bg-ivory pt-24 pb-12 px-6 md:px-12 border-t border-gold-muted/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12 mb-20">
          
          {/* Column 1: Brand & Bio */}
          <div className="flex flex-col items-start text-left">
            <div className="text-2xl font-serif font-semibold text-beige-darker tracking-wider mb-6 cursor-pointer">
              AURA <span className="text-gold-muted font-light">DESIGN</span>
            </div>
            <p className="font-sans text-sm text-beige-darker/80 leading-relaxed font-light mb-8 max-w-xs">
              Curating timeless spaces that blend modern luxury with profound tranquility. Elevating the art of living in every detail.
            </p>
            {/* Minimalist Social Links */}
            <div className="flex items-center gap-6">
              <a href="#" aria-label="Instagram" className="text-gold-muted hover:text-beige-darker transition-colors duration-300 transform hover:scale-110">
                <InstagramIcon strokeWidth={1.5} className="w-5 h-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gold-muted hover:text-beige-darker transition-colors duration-300 transform hover:scale-110">
                <LinkedinIcon strokeWidth={1.5} className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Email" className="text-gold-muted hover:text-beige-darker transition-colors duration-300 transform hover:scale-110">
                <Mail strokeWidth={1.5} className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col">
            <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-gold-muted font-semibold mb-8">
              Explore
            </h4>
            <ul className="space-y-4">
              {['Home', 'Portfolio', 'Our Process', 'Meet the Team', 'Client Stories'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="group font-sans text-sm text-beige-darker relative inline-block transition-colors duration-300 hover:text-gold-muted">
                    {link}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-muted transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col">
            <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-gold-muted font-semibold mb-8">
              Services
            </h4>
            <ul className="space-y-4">
              {['Residential Design', 'Commercial Architecture', 'Space Planning', '3D Visualization', 'Custom Furnishings'].map((service) => (
                <li key={service}>
                  <a href="#" className="group font-sans text-sm text-beige-darker relative inline-block transition-colors duration-300 hover:text-gold-muted">
                    {service}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-muted transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="flex flex-col">
            <h4 className="font-sans text-xs tracking-[0.25em] uppercase text-gold-muted font-semibold mb-8">
              Contact Us
            </h4>
            <ul className="space-y-6">
              <li>
                <p className="font-serif text-beige-darker mb-1">New York Studio</p>
                <a href="#" className="font-sans text-sm text-beige-darker/70 hover:text-gold-muted transition-colors font-light">
                  125 Fifth Avenue, Suite 400<br />New York, NY 10003
                </a>
              </li>
              <li>
                <p className="font-serif text-beige-darker mb-1">Inquiries</p>
                <a href="mailto:hello@auradesign.com" className="font-sans text-sm text-beige-darker/70 hover:text-gold-muted transition-colors font-light">
                  hello@auradesign.com
                </a>
                <br />
                <a href="tel:+12125550199" className="font-sans text-sm text-beige-darker/70 hover:text-gold-muted transition-colors font-light">
                  +1 (212) 555-0199
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto border-t border-gold-muted/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <p className="font-sans text-[10px] sm:text-xs tracking-widest uppercase text-beige-darker/60">
            &copy; 2026 Aura Design. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="font-sans text-[10px] sm:text-xs tracking-widest uppercase text-beige-darker/60 hover:text-gold-muted transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-sans text-[10px] sm:text-xs tracking-widest uppercase text-beige-darker/60 hover:text-gold-muted transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
