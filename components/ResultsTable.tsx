
import React from 'react';
import type { EmailResult, VerificationStatus } from '../types';

interface ResultsTableProps {
  results: EmailResult[];
}

const statusStyles: Record<VerificationStatus, string> = {
  Valid: 'bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300',
  Invalid: 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300',
  Unverifiable: 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300',
};

const ResultsTable: React.FC<ResultsTableProps> = ({ results }) => {
  return (
    <div className="mt-6 overflow-hidden border border-slate-200 dark:border-slate-700 rounded-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
          <thead className="bg-slate-50 dark:bg-slate-800">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Email</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Status</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-300 uppercase tracking-wider">Domain</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-slate-800/50 divide-y divide-slate-200 dark:divide-slate-700">
            {results.map((result, index) => (
              <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-slate-100">{result.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${statusStyles[result.status]}`}>
                    {result.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">{result.domain}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsTable;
