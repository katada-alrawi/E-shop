import React from 'react';

const testimonials = [
  {
    quote: "The instructors at AquaFlow are fantastic! My son went from being afraid of the water to a confident swimmer in just a few weeks.",
    name: "Sarah L.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1974&auto=format&fit=crop",
  },
  {
    quote: "I took the adult beginner course and it was the best decision. The patient and professional coaching helped me overcome my fears.",
    name: "Michael B.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
  },
  {
    quote: "A wonderful, clean, and safe environment for kids to learn swimming. Highly recommended!",
    name: "Jessica P.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold font-heading mb-12 text-primary">What Our Swimmers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-background p-8 rounded-lg shadow-md">
              <p className="italic mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center justify-center">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                <span className="font-bold">{testimonial.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
