import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import About from "./sections/About";
import ContactMe from "./sections/ContactMe";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full bg-bg text-ink font-sans flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-card focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1 w-full">
          <Hero />
          <Projects />
          <Skills />
          <About />
          <ContactMe />
        </main>

        <Footer />
        <Analytics />
      </div>
    </MotionConfig>
  );
};

export default App;
