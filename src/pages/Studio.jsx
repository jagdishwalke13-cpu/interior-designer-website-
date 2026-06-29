import Team from '../components/Team';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';

const Studio = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title={<>The <span className="italic text-gold-muted">Studio</span></>}
        subtitle="Meet the visionaries behind the design"
        bgImage="/images/studio_hero.jpg"
      />
      <div className="py-24">
        <Team />
      </div>
      <Footer />
    </div>
  );
};

export default Studio;
