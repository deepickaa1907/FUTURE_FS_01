import StarryBackground from './components/StarryBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import { profile } from './data/portfolioData';

export default function App() {
  return (
    <div className="relative min-h-screen text-[#67071f]">
      <StarryBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Certificates />
          <Contact />
        </main>
        <footer className="border-t border-white py-8 text-center text-xs text-[#67071f]/80">
          © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS, Node.js & MongoDB.
        </footer>
      </div>
    </div>
  );
}