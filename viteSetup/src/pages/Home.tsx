import React from 'react';
import Hero from '../components/Hero';
import Courses from '../components/Courses';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Courses />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
};

export default Home;
