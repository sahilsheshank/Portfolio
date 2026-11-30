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

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Background />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-white focus:px-3 focus:py-2 focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <main id="main">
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
