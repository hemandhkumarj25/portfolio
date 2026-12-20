import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Resume from './components/Resume.jsx';
import Achievements from './components/Achievements.jsx';
import Tracker from './tracker/Tracker.jsx';
import Contact from './components/Contact.jsx';
import { profile } from './data/profile.js';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />
        <Skills />
        <Projects />
        <Resume />
        <Achievements />
        <Tracker />
        <Contact />
      </main>
      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800">
        © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
      </footer>
    </>
  );
}
