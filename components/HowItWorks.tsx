
import React from 'react';

const steps = [
  {
    title: 'Syntax Check',
    description: 'We first check if the email format is correct (e.g., user@domain.com).',
    icon: '1'
  },
  {
    title: 'Domain & MX Records',
    description: 'We verify that the domain exists and has valid mail exchange (MX) records.',
    icon: '2'
  },
  {
    title: 'SMTP Verification',
    description: 'A non-intrusive ping is sent to the mail server to confirm if the mailbox exists.',
    icon: '3'
  },
  {
    title: 'Final Result',
    description: 'Receive a clear status: Valid, Invalid, or Unverifiable (e.g., catch-all domains).',
    icon: '4'
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="mt-16 text-center">
      <h2 className="text-3xl font-bold mb-2">How It Works</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-12 max-w-xl mx-auto">
        Our multi-step process ensures the highest accuracy for your email verification needs.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="p-6 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-xl mx-auto mb-4">
              {step.icon}
            </div>
            <h3 className="font-semibold mb-2">{step.title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
