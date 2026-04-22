import React from 'react';
import Navbar from './components/layout/Navbar/Navbar';
import Hero from './components/sections/Hero/Hero';
import Craftsmanship from './components/sections/Craftsmanship/Craftsmanship';
import ProjectGallery from './components/sections/ProjectGallery/ProjectGallery';
import ContactInfo from './components/sections/ContactInfo/ContactInfo';
import Footer from './components/layout/Footer/Footer';
import Contact from './components/sections/Contact/Contact';

function App() {
  return (
    <div className="min-h-screen bg-oak-50 selection:bg-oak-200 selection:text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <Craftsmanship />
        <ProjectGallery />
        <ContactInfo />
        {/* <Contact /> */}
      </main>
      <Footer />
    </div>
  );
}

export default App;
