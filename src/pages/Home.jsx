import Hero from "../components/Hero";
import Featured from "../components/Featured";
import Products from "../components/Products";
import Benefits from "../components/Benefits";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";

const Home = () => {
  return (
    <main>
      <Hero />
      <Featured />
      <Products />
      <Benefits />
      <Testimonials />
      <Newsletter />
    </main>
  );
};

export default Home;