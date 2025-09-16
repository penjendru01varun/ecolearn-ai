import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-teal-500 text-white rounded-xl p-8 md:p-12">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-3xl md:text-5xl font-bold">Personalized Sustainability Education for Everyone</h1>
          <p className="text-xl md:text-2xl">EcoLearn AI adapts to your learning style, cultural context, and accessibility needs.</p>
          <div className="pt-4">
            <Link to="/learning-path" className="inline-block bg-white text-green-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition duration-300">
              Start Learning
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">How EcoLearn AI Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-green-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Personalized Learning Paths</h3>
            <p className="text-gray-600">Our AI analyzes your learning style, knowledge level, and interests to create a custom curriculum just for you.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-green-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Multimodal Content</h3>
            <p className="text-gray-600">Learn through text, visuals, interactive simulations, and audio narrations that adapt to your preferences.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-green-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Inclusive by Design</h3>
            <p className="text-gray-600">Built with accessibility and cultural relevance as core principles, ensuring education for all.</p>
          </div>
        </div>
      </section>

      {/* Topics Preview */}
      <section className="bg-gray-100 p-8 rounded-lg">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Sustainability Topics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Climate Action', 'Clean Energy', 'Sustainable Cities', 'Responsible Consumption', 'Ocean Conservation', 'Biodiversity', 'Zero Waste', 'Green Technology'].map((topic, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-sm text-center hover:shadow-md transition duration-300 cursor-pointer">
              <p className="font-medium text-gray-800">{topic}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/learning-path" className="text-green-600 font-semibold hover:text-green-700 transition duration-300">
            Explore All Topics →
          </Link>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-teal-500 text-white p-8 rounded-lg text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Your Sustainability Journey?</h2>
        <p className="text-xl mb-6">Join thousands of learners making a difference for our planet.</p>
        <Link to="/learning-path" className="inline-block bg-white text-teal-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition duration-300">
          Get Started Now
        </Link>
      </section>
    </div>
  );
};

export default HomePage;