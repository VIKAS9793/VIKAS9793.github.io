import SiteHeader from './components/SiteHeader';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Work from './components/Work';
import Approach from './components/Approach';
import About from './components/About';
import Contact from './components/Contact';
import SiteFooter from './components/SiteFooter';
import MotionProvider from './components/motion/MotionProvider';

/** Root application shell rendering the portfolio chapters inside a landmarked page. */
export default function App() {
  return (
    <MotionProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <Work />
        <Approach />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </MotionProvider>
  );
}
