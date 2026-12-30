import Hero from '../sections/home/Hero.jsx';
import Features from '../sections/home/Features.jsx';
import Bestsellers from '../sections/home/Bestsellers.jsx';
import Collections from '../sections/home/Collections.jsx';
import AllProducts from '../sections/home/AllProducts.jsx';
import Testimonials from '../sections/home/Testimonials.jsx';
import Newsletter from '../sections/home/Newsletter.jsx';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Bestsellers />
      <Collections />
      <AllProducts />
      <Testimonials />
      <Newsletter />
    </main>
  );
}
