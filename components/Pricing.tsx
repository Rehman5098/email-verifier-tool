
import React from 'react';
import type { PricingPlan } from '../types';

const pricingPlans: PricingPlan[] = [
  { credits: 500, pkr: 500, usd: 5, featured: false },
  { credits: 2000, pkr: 1800, usd: 15, featured: true },
  { credits: 5000, pkr: 4000, usd: 25, featured: false },
];

interface PricingProps {
  onPurchaseClick: (plan: PricingPlan) => void;
}

const Pricing: React.FC<PricingProps> = ({ onPurchaseClick }) => {
  return (
    <section className="mt-16 text-center">
      <div className="max-w-4xl mx-auto mb-10 p-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white shadow-lg border border-purple-400">
        <h3 className="text-2xl font-bold mb-2">🎁 Free Plan Offer!</h3>
        <p className="text-lg">
            We are currently offering SmartVerify completely free for all users with no time limit. 
            Sign up or log in to get your credits and start verifying emails right away!
        </p>
      </div>

      <h2 className="text-3xl font-bold mb-2">Future Pricing Plans</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
        When we introduce paid plans, they will appear here. For now, enjoy our free service!
      </p>

      <div className="relative max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 blur-sm pointer-events-none">
          {pricingPlans.map((plan) => (
            <div
              key={plan.credits}
              className={`relative p-8 rounded-2xl border ${plan.featured ? 'border-purple-500 bg-white dark:bg-slate-800' : 'bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'}`}
            >
              {plan.featured && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-semibold">{plan.credits} Credits</h3>
              <div className="my-6">
                <span className="text-4xl font-bold">
                  {`$${plan.usd}`}
                </span>
                <span className="text-slate-500 dark:text-slate-400 ml-1">
                  USD
                </span>
              </div>
              <button
                disabled
                className={`block w-full text-center py-2.5 px-4 rounded-lg font-semibold transition-all ${plan.featured ? 'text-white bg-gradient-to-r from-blue-500 to-purple-600' : 'bg-slate-200 dark:bg-slate-700'}`}
              >
                Purchase Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
