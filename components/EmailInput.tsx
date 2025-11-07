
import React, { useState, useCallback, useRef } from 'react';

interface EmailInputProps {
  onEmailsChange: (emails: string[]) => void;
  onVerify: () => void;
  isLoading: boolean;
}

const FileUploadIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" /></svg>
);

const EmailInput: React.FC<EmailInputProps> = ({ onEmailsChange, onVerify, isLoading }) => {
  const [textValue, setTextValue] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseAndSetEmails = (content: string) => {
    const emails = content.split(/[\s,;\n]+/).filter(email => email.trim() !== '');
    const uniqueEmails = [...new Set(emails)];
    onEmailsChange(uniqueEmails);
    setTextValue(uniqueEmails.join('\n'));
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextValue(e.target.value);
    parseAndSetEmails(e.target.value);
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        parseAndSetEmails(event.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && (file.type === 'text/plain' || file.type === 'text/csv')) {
        const reader = new FileReader();
        reader.onload = (event) => {
            parseAndSetEmails(event.target?.result as string);
        };
        reader.readAsText(file);
    }
  }, []);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = () => setIsDragOver(true);
  const handleDragLeave = () => setIsDragOver(false);

  return (
    <div className="space-y-4">
      <div 
        className={`relative border-2 border-dashed rounded-xl p-4 transition-colors ${isDragOver ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-slate-300 dark:border-slate-600'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <textarea
          value={textValue}
          onChange={handleTextChange}
          placeholder="Paste emails here, one per line (up to 100)"
          className="w-full h-40 bg-transparent rounded-lg p-2 focus:outline-none focus:ring-0 resize-none"
          disabled={isLoading}
        />
        <div 
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            style={{ opacity: textValue.length > 0 ? 0 : 1 }}
        >
          <div className="text-center text-slate-400 dark:text-slate-500">
            <FileUploadIcon className="mx-auto h-8 w-8"/>
            <p className="mt-2 text-sm">
                <button type="button" onClick={() => fileInputRef.current?.click()} className="font-semibold text-blue-500 hover:text-blue-600 pointer-events-auto">Upload a file</button>
                {' '}or drag and drop
            </p>
            <p className="text-xs">.txt or .csv up to 1MB</p>
          </div>
        </div>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".txt,.csv" className="hidden" />
      </div>

      <button
        onClick={onVerify}
        disabled={isLoading}
        className="w-full text-white font-semibold py-3 px-6 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        {isLoading ? 'Verifying...' : 'Verify Emails'}
      </button>
    </div>
  );
};

export default EmailInput;
