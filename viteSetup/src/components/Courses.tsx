import React from 'react';

const courses = [
  {
    title: 'Beginner Splash',
    description: 'Perfect for absolute beginners. Learn basic water safety, floating, and fundamental strokes.',
    image: 'https://images.unsplash.com/photo-1593538465345-394583436599?q=80&w=1974&auto=format&fit=crop',
  },
  {
    title: 'Intermediate Flow',
    description: 'Refine your strokes, improve breathing techniques, and build endurance in the water.',
    image: 'https://images.unsplash.com/photo-1612042404323-3812d85709a3?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Advanced Tides',
    description: 'Master advanced techniques, including flip turns, and train for competitive swimming.',
    image: 'https://images.unsplash.com/photo-1559166631-ef208440018d?q=80&w=2070&auto=format&fit=crop',
  },
];

const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold font-heading mb-2 text-primary">Our Courses</h2>
        <p className="text-lg mb-12 max-w-3xl mx-auto">We offer a range of courses tailored to different skill levels, ensuring a safe and effective learning experience for everyone.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
              <img src={course.image} alt={course.title} className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold font-heading mb-2 text-secondary">{course.title}</h3>
                <p className="text-base">{course.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
