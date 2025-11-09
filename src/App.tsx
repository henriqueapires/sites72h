import Header from './components/Header';
import Hero from './components/Hero';
import Steps from './components/Steps';
import Benefits from './components/Benefits';
import PortfolioHighlight from './components/PortfolioHighlight';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SEO from './components/SEO';

function App() {
  return (
    <>
      <SEO />
      <Header />
      <main>
        <Hero />
        <Steps />
        <Benefits />
        <PortfolioHighlight />
        <Testimonials />
        <CTASection />
        <Services />
        <Portfolio />
        <Pricing />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
