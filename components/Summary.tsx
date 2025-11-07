
import React from 'react';
import type { EmailResult, VerificationStatus } from '../types';
import { toast } from './Toaster';

interface SummaryProps {
  results: EmailResult[];
  counts: Record<VerificationStatus, number>;
}

const CopyIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" /></svg>
);

const DownloadIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
);

const Summary: React.FC<SummaryProps> = ({ results, counts }) => {
  const copyValidEmails = () => {
    const validEmails = results.filter(r => r.status === 'Valid').map(r => r.email).join('\n');
    if (validEmails) {
      navigator.clipboard.writeText(validEmails);
      toast.success('Valid emails copied to clipboard!');
    } else {
      toast.error('No valid emails to copy.');
    }
  };

  const downloadCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,Email,Status,Domain\n";
    results.forEach(row => {
        csvContent += `${row.email},${row.status},${row.domain}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "email_verification_results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Results downloaded as CSV!');
  };

  const total = results.length;
  const valid = counts['Valid'] || 0;
  const invalid = counts['Invalid'] || 0;
  const unverifiable = counts['Unverifiable'] || 0;

  return (
    <div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-slate-100 dark:bg-slate-700/50 p-4 rounded-lg">
                <p className="text-sm text-slate-500 dark:text-slate-400">Total</p>
                <p className="text-2xl font-bold">{total}</p>
            </div>
            <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg">
                <p className="text-sm text-green-600 dark:text-green-400">Valid</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-300">{valid}</p>
            </div>
            <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">Invalid</p>
                <p className="text-2xl font-bold text-red-700 dark:text-red-300">{invalid}</p>
            </div>
            <div className="bg-yellow-100 dark:bg-yellow-900/30 p-4 rounded-lg">
                <p className="text-sm text-yellow-600 dark:text-yellow-400">Unverifiable</p>
                <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">{unverifiable}</p>
            </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button onClick={copyValidEmails} className="flex-1 flex items-center justify-center gap-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 font-medium py-2.5 px-4 rounded-lg transition-colors">
                <CopyIcon className="h-5 w-5" />
                Copy Valid Emails
            </button>
            <button onClick={downloadCSV} className="flex-1 flex items-center justify-center gap-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 font-medium py-2.5 px-4 rounded-lg transition-colors">
                <DownloadIcon className="h-5 w-5" />
                Download Results (CSV)
            </button>
        </div>
    </div>
  );
};

export default Summary;
