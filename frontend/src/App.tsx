import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Resume from './components/Resume';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Chat from './components/Chat';
import Footer from './components/Footer';
import { useTheme } from './hooks/useTheme';

const App: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Resume />
        <Projects />
        <Contact />
        <Chat />
      </main>
      <Footer />
    </div>
  );
};

export default App;
