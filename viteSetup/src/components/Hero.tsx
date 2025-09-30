import React from 'react';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative h-screen flex items-center justify-center text-white text-center bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589138193383-056b4544a2dd?q=80&w=2070&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 p-6">
        <h1 className="text-5xl md:text-7xl font-bold font-heading mb-4 animate-fade-in-down">Dive Into a New Skill</h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto animate-fade-in-up">
          Join AquaFlow Swim Academy and learn to swim with confidence. Courses available for all ages and skill levels.
        </p>
        <a 
          href="#courses" 
          className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-secondary transition-colors duration-300 text-lg"
        >
          Explore Courses
        </a>
      </div>
    </section>
  );
};

export default Hero;
