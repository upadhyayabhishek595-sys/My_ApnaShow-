import React from 'react';
import { Link } from 'react-router-dom';

const WorkWithUs = () => {
  return (
    <div className="h-full lg:py-32 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-primary mb-6">Work With Apnashow.in</h1>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Join Our Team</h2>
            <p className="text-gray-600 mb-4">
              At Apnashow.in, we're always looking for passionate individuals who share our vision of transforming how people experience events.
            </p>
            <p className="text-gray-600">
              We offer a dynamic work environment, opportunities for growth, and the chance to be part of a team that's redefining the event industry.
            </p>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Current Openings</h2>
            <div className="space-y-6">
              <div className="border-b pb-4">
                <h3 className="text-xl font-medium text-gray-800">Event Partnerships Manager</h3>
                <p className="text-gray-600 mt-2">
                  Build and maintain relationships with event organizers and venues. Ensure we have the best events on our platform.
                </p>
                <Link 
                  to="/apply/event-partnerships-manager" 
                  className="text-primary hover:underline mt-2 inline-block"
                >
                  Apply Now
                </Link>
              </div>
              
              <div className="border-b pb-4">
                <h3 className="text-xl font-medium text-gray-800">Frontend Developer</h3>
                <p className="text-gray-600 mt-2">
                  Help build and improve our user interface using React. Create seamless experiences for our users.
                </p>
                <Link 
                  to="/apply/frontend-developer" 
                  className="text-primary hover:underline mt-2 inline-block"
                >
                  Apply Now
                </Link>
              </div>
              
              <div className="border-b pb-4">
                <h3 className="text-xl font-medium text-gray-800">Content Writer</h3>
                <p className="text-gray-600 mt-2">
                  Create compelling descriptions for events and write engaging blog content about the event scene.
                </p>
                <Link 
                  to="/apply/content-writer" 
                  className="text-primary hover:underline mt-2 inline-block"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">For Event Organizers</h2>
            <p className="text-gray-600 mb-4">
              If you're an event organizer looking to list your events on our platform, we'd love to partner with you.
            </p>
            <p className="text-gray-600 mb-6">
              We offer comprehensive event promotion, ticketing solutions, and access to our growing community of event-goers.
            </p>
            <Link 
              to="/organizer-signup" 
              className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition duration-300 inline-block"
            >
              List Your Events
            </Link>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">For Advertisers</h2>
            <p className="text-gray-600 mb-4">
              Reach our engaged audience of event enthusiasts through targeted advertising opportunities.
            </p>
            <p className="text-gray-600 mb-6">
              We offer various advertising options including sponsored listings, email campaigns, and social media promotions.
            </p>
            <Link 
              to="/advertise-with-us" 
              className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition duration-300 inline-block"
            >
              Advertising Opportunities
            </Link>
          </div>
          
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Not Seeing the Right Fit?</h2>
            <p className="text-gray-600 mb-6">
              We're always interested in hearing from talented individuals. If you don't see an opening that matches your skills but believe 
              you'd be a great addition to our team, we'd love to hear from you.
            </p>
            <Link 
              to="/contact" 
              className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-dark transition duration-300 inline-block"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkWithUs;