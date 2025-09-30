import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white py-8">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} AquaFlow Swim Academy. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
