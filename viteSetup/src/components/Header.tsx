import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggleButton from './ThemeToggleButton';

const Header: React.FC = () => {
  return (
    <header className="bg-background/80 backdrop-blur-sm text-foreground shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-custom-orange">
          <Link to="/">Swim School</Link>
        </h1>
        <nav className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:text-custom-orange transition-colors">Home</Link>
          <Link to="/about" className="hover:text-custom-orange transition-colors">About</Link>
          <Link to="/courses" className="hover:text-custom-orange transition-colors">Courses</Link>
          <Link to="/gallery" className="hover:text-custom-orange transition-colors">Gallery</Link>
          <Link to="/contact" className="hover:text-custom-orange transition-colors">Contact</Link>
          <ThemeToggleButton />
        </nav>
        <div className="md:hidden">
          <ThemeToggleButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
