import Portfolio from '../components/Portfolio';
import BeforeAfter from '../components/BeforeAfter';
import Footer from '../components/Footer';
import PageHero from '../components/PageHero';

const Projects = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title={<>Our <span className="italic text-gold-muted">Projects</span></>}
        subtitle="Discover our finest works"
        bgImage="/images/projects_hero.png"
      />
      <div className="py-24">
        <Portfolio />
      </div>
      <BeforeAfter />
      <Footer />
    </div>
  );
};

export default Projects;
