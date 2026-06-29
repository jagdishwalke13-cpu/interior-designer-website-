import Services from '../components/Services';
import Process from '../components/Process';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';

const ServicesPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title={<>Our <span className="italic text-gold-muted">Services</span></>}
        subtitle="How we bring your vision to life"
        bgImage="/images/services_hero.png"
      />
      <div className="py-24">
        <Services />
      </div>
      <Process />
      <Footer />
    </div>
  );
};

export default ServicesPage;
