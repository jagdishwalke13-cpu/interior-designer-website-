import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import BeforeAfter from '../components/BeforeAfter';
import Process from '../components/Process';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Awards from '../components/Awards';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <BeforeAfter />
      <Process />
      <Team />
      <Testimonials />
      <Awards />
      <Footer />
    </div>
  );
};

export default Home;
