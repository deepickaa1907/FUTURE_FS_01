import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { profile } from './data/portfolioData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08090b] text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS, Node.js & MongoDB.
      </footer>
    </div>
  );
}