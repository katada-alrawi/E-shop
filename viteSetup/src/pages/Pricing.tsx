import React from 'react';

const Pricing: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-20 text-center min-h-screen">
      <h1 className="text-4xl font-bold font-heading mb-4 text-primary">Pricing</h1>
      <p className="text-lg max-w-3xl mx-auto mb-12">
        We offer flexible pricing options to fit your needs.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="bg-white p-8 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold font-heading mb-4 text-secondary">Group Lessons</h2>
          <p className="text-4xl font-bold mb-4">$100<span className="text-lg font-normal">/month</span></p>
          <ul className="text-left space-y-2">
            <li>- 4 lessons per month</li>
            <li>- Small group size</li>
            <li>- 30 minutes per lesson</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold font-heading mb-4 text-secondary">Private Lessons</h2>
          <p className="text-4xl font-bold mb-4">$50<span className="text-lg font-normal">/lesson</span></p>
          <ul className="text-left space-y-2">
            <li>- One-on-one instruction</li>
            <li>- Flexible scheduling</li>
            <li>- 30 minutes per lesson</li>
          </ul>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md transform hover:scale-105 transition-transform duration-300">
          <h2 className="text-2xl font-bold font-heading mb-4 text-secondary">Family Pack</h2>
          <p className="text-4xl font-bold mb-4">$250<span className="text-lg font-normal">/month</span></p>
          <ul className="text-left space-y-2">
            <li>- Up to 4 family members</li>
            <li>- Group lesson access</li>
            <li>- 10% off private lessons</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
