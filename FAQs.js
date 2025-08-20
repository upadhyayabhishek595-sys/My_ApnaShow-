import React from 'react';

const FAQs = () => {
  const faqs = [
    {
      question: "How do I purchase tickets on Apnashow.in?",
      answer: "Simply browse events, select your preferred seats or ticket type, proceed to checkout, and complete your payment. You'll receive an e-ticket via email."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit/debit cards, net banking, UPI, and popular digital wallets."
    },
    {
      question: "Can I cancel or refund my tickets?",
      answer: "Refund policies vary by event. Please check the specific event's refund policy before purchasing. Generally, tickets are non-refundable unless the event is cancelled or postponed."
    },
    {
      question: "How will I receive my tickets?",
      answer: "Tickets are delivered electronically to the email address you provide during purchase. You can either print them or show the QR code on your mobile device at the venue."
    },
    {
      question: "What if an event is cancelled or rescheduled?",
      answer: "In case of cancellation, you'll receive a full refund. For rescheduled events, your tickets will remain valid for the new date, or you may request a refund if you can't attend."
    },
    {
      question: "Is there a customer support number?",
      answer: "Yes, you can reach our customer support team at +91-XXXXXXXXXX from 9 AM to 9 PM, 7 days a week."
    },
    {
      question: "How do I create an account?",
      answer: "Click on 'Sign Up' at the top right corner of our website, enter your details, and verify your email address to complete registration."
    },
    {
      question: "Can I transfer my tickets to someone else?",
      answer: "Yes, for most events you can transfer tickets through your account dashboard, though some events may have restrictions."
    }
  ];

  return (
    <div className="h-full lg:py-32 bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-primary mb-6">Frequently Asked Questions</h1>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{faq.question}</h2>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Still have questions?</h2>
            <p className="text-gray-600">
              Contact our customer support team for further assistance. We're happy to help!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;