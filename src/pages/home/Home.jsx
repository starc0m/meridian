import Aboute from '../../Components/shared/About/About';
import Hero from '../../Components/shared/Hero/Hero';
import Howblock from '../../Components/shared/Howblock/Howblock';
import PopularDishes from '../../Components/shared/popular-dishes/PopularDishes';
import Footer from '../../Components/shared/Footer/Footer';


const Home = () => {
  return (
    <>
      <Hero />
      <PopularDishes />
      <Aboute/>
      <Howblock />
      <Footer/>
    </>
  );
};

export default Home;
