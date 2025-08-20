import React from 'react';

const AboutUs = () => {
  return (
    <div className="h-full bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 lg:py-32">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-primary mb-6">About Apnashow.in</h1>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Founded in 2025, Apnashow.in emerged from a shared passion for connecting people through exceptional live experiences. 
              We recognized that while cities were bustling with events, discovering the right ones often proved challenging.
            </p>
            <p className="text-gray-600">
              Our platform was designed to solve this problem, creating a unified space where people can effortlessly find, explore, 
              and engage with the best events their city has to offer.
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Mission</h2>
            <p className="text-gray-600 mb-4">
              To transform event discovery by providing a platform that combines comprehensive listings with intuitive design, 
              ensuring every user finds experiences that resonate with their interests.
            </p>
            <p className="text-gray-600">
              We're dedicated to making cultural, entertainment, and social events more accessible, helping people create 
              meaningful memories through shared experiences.
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">What We Provide</h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Carefully selected events across various categories</li>
              <li>User-friendly interface for seamless browsing and booking</li>
              <li>Local event highlights and hidden gems</li>
              <li>Accurate, up-to-date event information</li>
              <li>Reliable ticketing and event details</li>
            </ul>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Approach</h2>
            <p className="text-gray-600 mb-4">
              At Apnashow.in, we combine technological innovation with human curation. Our team of local experts works 
              tirelessly to bring you the most relevant and exciting events in your area.
            </p>
            <p className="text-gray-600">
              We believe in quality over quantity, focusing on delivering value to both event-goers and organizers through 
              our carefully designed platform.
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Our Values</h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>Authenticity in all our recommendations</li>
              <li>Accessibility for all event enthusiasts</li>
              <li>Innovation in event discovery</li>
              <li>Community building through shared experiences</li>
              <li>Reliability in our information and services</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;