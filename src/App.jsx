import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Tagline from "./components/Tagline";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer, { BackToTop } from "./components/Footer";
import Background from "./components/Background";
import { startSmoothScroll, stopSmoothScroll } from "./lib/smoothScroll";

// Smooth scrolling takes over anchor clicks, so move keyboard focus ourselves.
const focusMain = () => document.getElementById("main")?.focus({ preventScroll: true });

function App() {
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Background />
      <a
        href="#main"
        onClick={focusMain}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-3 focus:py-2 focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <main id="main" tabIndex={-1} className="outline-none">
          <Hero />
          <About />
          <Tagline />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
      <BackToTop />
    </div>
  );
}

export default App;
