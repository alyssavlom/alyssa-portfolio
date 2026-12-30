import './App.css'
import Navbar from './components/Navbar';
import Hero from './sections/Hero'
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills'
import Certifications from './sections/Certifications';
import Resume from './sections/Resume';
import Contact from './sections/Contact'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Certifications />
      <Resume />
      <Contact />
    </div>
  );
}

export default App;
