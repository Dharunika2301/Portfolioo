import Navbar from "./components/Navbar";

import Hero from "./components/Hero";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      

      <div className="fixed top-0 left-0 w-96 h-96 bg-cyan-500/20 blur-3xl"></div>

      <div className="fixed right-0 bottom-0 w-96 h-96 bg-purple-500/20 blur-3xl"></div>

      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />


    </div>
  );
}

export default App;