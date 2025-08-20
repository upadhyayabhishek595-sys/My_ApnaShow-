import React from 'react';

const TermsConditions = () => {
  return (
    <div className="h-full lg:py-32 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-primary mb-6">Terms & Conditions</h1>
          <p className="text-gray-600 mb-6">Effective Date: January 2025</p>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-4">
              By accessing or using the Apnashow.in website and services, you agree to be bound by these Terms and Conditions. If you disagree with any part, you may not access the service.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. User Responsibilities</h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>You must be at least 18 years old to use our services</li>
              <li>You are responsible for maintaining the confidentiality of your account</li>
              <li>You agree to provide accurate and complete information</li>
              <li>You will not use the service for any unlawful purpose</li>
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Ticket Purchases</h2>
            <p className="text-gray-600 mb-2">All ticket sales are subject to:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
              <li>Event organizer's terms and conditions</li>
              <li>Venue policies</li>
              <li>Applicable laws and regulations</li>
            </ul>
            <p className="text-gray-600">
              We are not responsible for any changes to event dates, cancellations, or venue changes made by event organizers.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Refund Policy</h2>
            <p className="text-gray-600 mb-4">
              Refund policies vary by event and are determined by the event organizers. Please review the specific refund policy for each event before purchasing tickets.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Intellectual Property</h2>
            <p className="text-gray-600 mb-4">
              All content on Apnashow.in, including text, graphics, logos, and software, is our property or the property of our licensors and is protected by copyright and other intellectual property laws.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">6. Limitation of Liability</h2>
            <p className="text-gray-600">
              Apnashow.in shall not be liable for any indirect, incidental, special, consequential or punitive damages resulting from your access to or use of our services.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;