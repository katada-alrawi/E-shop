import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold font-heading mb-4 text-primary">Get in Touch</h2>
          <p className="text-lg mb-8">Have questions or ready to enroll? Send us a message!</p>
        </div>
        <form className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-bold mb-2">Name</label>
            <input type="text" id="name" className="w-full border-2 border-gray-300 rounded-lg p-2 focus:border-primary focus:outline-none" />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-bold mb-2">Email</label>
            <input type="email" id="email" className="w-full border-2 border-gray-300 rounded-lg p-2 focus:border-primary focus:outline-none" />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-bold mb-2">Message</label>
            <textarea id="message" rows={5} className="w-full border-2 border-gray-300 rounded-lg p-2 focus:border-primary focus:outline-none"></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-secondary transition-colors duration-300">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
