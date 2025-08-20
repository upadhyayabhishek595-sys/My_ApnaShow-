import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="h-full lg:py-32 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-primary mb-6">Privacy Policy</h1>
          <p className="text-gray-600 mb-6">Last Updated: January 2025</p>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Introduction</h2>
            <p className="text-gray-600 mb-4">
              Apnashow.in ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Information We Collect</h2>
            <p className="text-gray-600 mb-2">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-4">
              <li>Personal Information: Name, email address, phone number, payment details</li>
              <li>Demographic Information: Age, gender, location preferences</li>
              <li>Technical Data: IP address, browser type, device information</li>
              <li>Usage Data: Pages visited, time spent, event preferences</li>
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 text-gray-600 space-y-2">
              <li>To provide and maintain our service</li>
              <li>To notify you about changes to our service</li>
              <li>To allow you to participate in interactive features</li>
              <li>To provide customer support</li>
              <li>To gather analysis for service improvement</li>
              <li>To monitor service usage</li>
              <li>To detect and prevent technical issues</li>
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Data Security</h2>
            <p className="text-gray-600 mb-4">
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Changes to This Policy</h2>
            <p className="text-gray-600">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;