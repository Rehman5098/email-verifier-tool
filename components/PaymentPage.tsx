
import React from 'react';
import type { PricingPlan, User } from '../types';

interface PaymentPageProps {
  plan: PricingPlan;
  onReturn: () => void;
  currentUser: User | null;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ plan, onReturn, currentUser }) => {
  return (
    <div className="bg-slate-100 dark:bg-slate-900 min-h-screen flex items-center justify-center text-slate-800 dark:text-slate-200 font-sans p-4">
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-800/50 p-8 md:p-12 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 text-center">
        <svg className="h-16 w-16 text-purple-500 mx-auto mb-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15A2.25 2.25 0 0 0 2.25 6.75v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
        </svg>

        <h1 className="text-3xl font-bold mb-4">Manual Payment Instructions</h1>
        
        <div className="bg-slate-100 dark:bg-slate-700/50 p-6 rounded-lg mb-6">
          <p className="text-lg">You have selected the <span className="font-bold text-blue-500">{plan.credits.toLocaleString()} Credits</span> plan.</p>
          <p className="text-4xl font-bold my-4">
            {plan.pkr.toLocaleString()} <span className="text-xl text-slate-500 dark:text-slate-400">PKR</span>
          </p>
        </div>

        <div className="text-left space-y-6 mb-8">
            <div>
                <h3 className="font-bold text-lg mb-2 text-slate-800 dark:text-slate-100">Payment Methods</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">Please transfer the total amount to one of the following accounts:</p>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg">
                        <p className="font-semibold">JazzCash</p>
                        <p>Account Title: <span className="font-mono">Your Name</span></p>
                        <p>Account Number: <span className="font-mono">03XX-XXXXXXX</span></p>
                    </div>
                     <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-lg">
                        <p className="font-semibold">EasyPaisa</p>
                        <p>Account Title: <span className="font-mono">Your Name</span></p>
                        <p>Account Number: <span className="font-mono">03XX-XXXXXXX</span></p>
                    </div>
                </div>
            </div>
             <div>
                <h3 className="font-bold text-lg mb-2 text-red-500">Very Important</h3>
                <p className="text-slate-600 dark:text-slate-400">
                    After making the payment, please send a screenshot of the transaction receipt and your registered email address
                    (<span className="font-semibold text-blue-500 dark:text-blue-400">{currentUser?.email || 'your-email@example.com'}</span>)
                    to our WhatsApp number or email.
                </p>
                 <p className="mt-2 text-slate-600 dark:text-slate-400">
                     WhatsApp: <span className="font-mono">+92 3XX XXXXXXX</span><br/>
                     Email: <span className="font-mono">support@smartverify.example</span>
                 </p>
                 <p className="text-xs text-slate-500 mt-2">Your credits will be added to your account manually within a few hours after we verify your payment.</p>
            </div>
        </div>
        
        <button
          onClick={onReturn}
          className="w-full text-white font-semibold py-3 px-6 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          I Understand, Go Back
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;
