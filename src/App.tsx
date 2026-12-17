import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { HeroAbout } from './components/HeroAbout';
import { ScrollProgress } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  return (
    <div className="min-h-screen bg-[#141518] text-[#f4f4f2]">
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroAbout />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
