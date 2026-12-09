import { MotionConfig } from 'framer-motion';
import Navigation from './components/navigation/Navigation.jsx';
import Hero from './sections/Hero/Hero.jsx';
import About from './sections/About/About.jsx';
import Skills from './sections/Skills/Skills.jsx';
import Projects from './sections/Projects/Projects.jsx';
import Journey from './sections/Journey/Journey.jsx';
import CreativeCorner from './sections/CreativeCorner/CreativeCorner.jsx';
import Contact from './sections/Contact/Contact.jsx';
import Footer from './sections/Footer/Footer.jsx';
import navigation from './data/navigation.js';
import { selectPublished } from './utils/content.js';
import useActiveSection from './hooks/useActiveSection.js';

const sectionIds = selectPublished(navigation).map((item) => item.targetId);

export default function App() {
  const activeId = useActiveSection(sectionIds);

  return (
    // reducedMotion="user" makes Framer Motion honour prefers-reduced-motion everywhere.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-pill focus:bg-fg focus:px-5 focus:py-3 focus:text-bg"
      >
        Skip to content
      </a>
      <Navigation activeId={activeId} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <CreativeCorner />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
