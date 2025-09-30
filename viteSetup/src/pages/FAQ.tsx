import React from 'react';

const FAQ: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-20 min-h-screen">
      <h1 className="text-4xl font-bold font-heading mb-12 text-primary text-center">Frequently Asked Questions</h1>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 p-4 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold font-heading mb-2 text-secondary">What should I bring to my first class?</h2>
          <p>Please bring a swimsuit, a towel, and goggles. Swim caps are recommended for those with long hair.</p>
        </div>
        <div className="mb-6 p-4 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold font-heading mb-2 text-secondary">What if I miss a class?</h2>
          <p>We offer one make-up class per session, which can be scheduled with our front desk based on availability.</p>
        </div>
        <div className="mb-6 p-4 bg-white rounded-lg shadow-md">
          <h2 className="text-2xl font-bold font-heading mb-2 text-secondary">Are your instructors certified?</h2>
          <p>Yes, all of our instructors are certified by nationally recognized organizations and have extensive experience in teaching swimming.</p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
