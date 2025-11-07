
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { VerificationStatus, EmailResult, User, PricingPlan } from './types';
import { verifyEmailsBatch } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import EmailInput from './components/EmailInput';
import ResultsTable from './components/ResultsTable';
import Summary from './components/Summary';
import Pricing from './components/Pricing';
import HowItWorks from './components/HowItWorks';
import Auth from './components/Auth';
import PaymentPage from './components/PaymentPage';
import { Toaster, toast } from './components/Toaster';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [credits, setCredits] = useState<number>(0);
  const [emailsToVerify, setEmailsToVerify] = useState<string[]>([]);
  const [results, setResults] = useState<EmailResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);


  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const handleLogin = (email: string) => {
    setCurrentUser({ email });
    setIsLoggedIn(true);
    setShowAuthModal(false);
    setCredits(999999);
    toast.success(`Welcome, ${email}! Enjoy free access.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    setCredits(0);
    toast.success('You have been logged out.');
  };

  const handleVerify = useCallback(async () => {
    if (emailsToVerify.length === 0) {
      toast.error('Please enter at least one email address.');
      return;
    }
    
    const emailsToProcess = emailsToVerify.slice(0, 100);

    if (credits < emailsToProcess.length) {
      toast.error(`Not enough credits. You need ${emailsToProcess.length} credits, but you only have ${credits}.`);
      return;
    }

    setIsLoading(true);
    setResults([]);
    setProgress(0);

    try {
      const BATCH_SIZE = 10;
      let processedCount = 0;
      
      for (let i = 0; i < emailsToProcess.length; i += BATCH_SIZE) {
        const batch = emailsToProcess.slice(i, i + BATCH_SIZE);
        const batchResults = await verifyEmailsBatch(batch);
        
        setResults(prevResults => [...prevResults, ...batchResults]);
        setCredits(prevCredits => prevCredits - batch.length);

        processedCount += batch.length;
        setProgress((processedCount / emailsToProcess.length) * 100);
      }
      
      toast.success('Verification complete!');
    } catch (error) {
      console.error('Verification failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during verification.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
      setProgress(100);
    }
  }, [emailsToVerify, credits]);

  const handlePurchaseClick = (plan: PricingPlan) => {
    if (!isLoggedIn) {
      toast.error('Please log in to purchase credits.');
      setShowAuthModal(true);
      return;
    }
    setSelectedPlan(plan);
  };

  const handleReturnFromPayment = () => {
    setSelectedPlan(null);
    toast.info('Once your payment is verified, your credits will be added to your account.');
  };
  
  const summaryCounts = useMemo(() => {
    return results.reduce((acc, result) => {
        acc[result.status] = (acc[result.status] || 0) + 1;
        return acc;
    }, {} as Record<VerificationStatus, number>);
  }, [results]);

  if (selectedPlan) {
    return <PaymentPage plan={selectedPlan} onReturn={handleReturnFromPayment} currentUser={currentUser} />;
  }

  return (
    <div className="bg-slate-100 dark:bg-slate-900 min-h-screen text-slate-800 dark:text-slate-200 font-sans transition-colors duration-300">
      <Toaster />
      {showAuthModal && <Auth onLogin={handleLogin} onClose={() => setShowAuthModal(false)} />}
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={handleLogout}
      />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 mb-2">
            SmartVerify Email Verifier
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Accurately validate email addresses in bulk. Ensure 100% deliverability and clean your mailing lists with ease.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto bg-white dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
          {!isLoggedIn && (
            <div className="absolute inset-0 bg-white/70 dark:bg-slate-900/80 backdrop-blur-md z-10 flex flex-col items-center justify-center rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Get Started For Free</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Log in or sign up to get unlimited access.</p>
              <button 
                onClick={() => setShowAuthModal(true)}
                className="text-white font-semibold py-3 px-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all">
                Login / Sign Up
              </button>
            </div>
          )}
          <div className={`${!isLoggedIn ? 'blur-sm' : ''}`}>
            <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
              <h2 className="text-xl font-semibold">Verification Tool</h2>
              <div className="flex items-center space-x-2">
                 <div className="text-sm font-medium px-3 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300">
                    Credits: <span className="font-bold">{credits.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <EmailInput onEmailsChange={setEmailsToVerify} onVerify={handleVerify} isLoading={isLoading} />
            
            {isLoading && (
              <div className="mt-6">
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-300" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p className="text-center text-sm mt-2 text-slate-500 dark:text-slate-400">
                  Verifying... {Math.round(progress)}%
                </p>
              </div>
            )}

            {results.length > 0 && (
              <div className="mt-8">
                <Summary results={results} counts={summaryCounts} />
                <ResultsTable results={results} />
              </div>
            )}
          </div>
        </div>

        <HowItWorks />
        <Pricing onPurchaseClick={handlePurchaseClick} />

      </main>
      <Footer />
    </div>
  );
};

export default App;
