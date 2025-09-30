import React from 'react';

const teamMembers = [
  {
    name: 'Expert Instructors',
    role: 'Our certified instructors are passionate about teaching and dedicated to your success.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=461&q=80',
  },
  {
    name: 'Safe Environment',
    role: 'We prioritize safety with state-of-the-art facilities and constant supervision.',
    imageUrl: 'https://images.unsplash.com/photo-1517546059229-a2a4c3a31a09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
  },
  {
    name: 'Fun & Engaging',
    role: 'Our lessons are designed to be enjoyable, making learning to swim a positive experience.',
    imageUrl: 'https://images.unsplash.com/photo-1551831037-f81174d6a54a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
  },
  {
    name: 'Community Focus',
    role: 'We build a supportive community where swimmers of all levels can thrive.',
    imageUrl: 'https://images.unsplash.com/photo-1600880292210-8522e018318a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&q=80',
  },
];

const About: React.FC = () => {
  return (
    <div className="bg-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">About AquaFlow</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            AquaFlow was founded with a simple mission: to provide high-quality, safe, and enjoyable swimming lessons for all ages. We believe that swimming is a vital life skill and a fantastic way to stay active and healthy.
          </p>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden text-center transform hover:scale-105 transition-transform duration-300">
                <img src={member.imageUrl} alt={member.name} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
