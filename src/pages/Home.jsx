import Hero from '../sections/hero';
import Services from '../sections/services';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/contact';

const Home = () => {
  return (
    <div className="w-full">
      <Hero />
      <Services />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default Home;