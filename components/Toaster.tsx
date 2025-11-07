
import React, { useState, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';

// FIX: Added 'info' to ToastType to support informational toasts.
type ToastType = 'success' | 'error' | 'info' | 'loading';
interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

let toastCount = 0;
const toastListeners: Array<(toasts: ToastMessage[]) => void> = [];

const toastState: { toasts: ToastMessage[] } = {
  toasts: [],
};

const notify = () => {
  toastListeners.forEach((listener) => listener(toastState.toasts));
};

export const toast = {
  success: (message: string) => {
    toastState.toasts = [...toastState.toasts, { id: toastCount++, message, type: 'success' }];
    notify();
  },
  error: (message: string) => {
    toastState.toasts = [...toastState.toasts, { id: toastCount++, message, type: 'error' }];
    notify();
  },
  // FIX: Added info method to create informational toasts.
  info: (message: string) => {
    toastState.toasts = [...toastState.toasts, { id: toastCount++, message, type: 'info' }];
    notify();
  },
  loading: (message: string) => {
    toastState.toasts = [...toastState.toasts, { id: toastCount++, message, type: 'loading' }];
    notify();
  },
  dismiss: () => {
    toastState.toasts = [];
    notify();
  },
  subscribe: (listener: (toasts: ToastMessage[]) => void) => {
    toastListeners.push(listener);
    return () => {
      const index = toastListeners.indexOf(listener);
      if (index > -1) {
        toastListeners.splice(index, 1);
      }
    };
  },
};

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
  </svg>
);

const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
  </svg>
);

const ExclamationCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
     <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-.75-4.75a.75.75 0 0 0 1.5 0V8.5a.75.75 0 0 0-1.5 0v4.75Z" clipRule="evenodd" />
  </svg>
);

// FIX: Added InfoCircleIcon for informational toasts.
const InfoCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z" clipRule="evenodd" />
    </svg>
);

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin h-5 w-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const toastIcons: Record<ToastType, React.ReactNode> = {
    success: <CheckCircleIcon className="h-5 w-5 text-green-500" />,
    error: <ExclamationCircleIcon className="h-5 w-5 text-red-500" />,
    // FIX: Added icon for the 'info' toast type.
    info: <InfoCircleIcon className="h-5 w-5 text-blue-500" />,
    loading: <LoadingSpinner />,
};

export const Toaster: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>(toastState.toasts);

  useEffect(() => {
    const unsubscribe = toast.subscribe(setToasts);
    return () => unsubscribe();
  }, []);
  
  const removeToast = useCallback((id: number) => {
    toastState.toasts = toastState.toasts.filter(t => t.id !== id);
    notify();
  }, []);
  
  useEffect(() => {
      const timers = toasts.map(t => {
          if (t.type !== 'loading') {
              return setTimeout(() => removeToast(t.id), 5000);
          }
          return null;
      });

      return () => {
          timers.forEach(timer => timer && clearTimeout(timer));
      };
  }, [toasts, removeToast]);

  if (typeof document === 'undefined') return null;

  return ReactDOM.createPortal(
    <div className="fixed bottom-0 right-0 p-4 space-y-2 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="max-w-sm w-full bg-white dark:bg-slate-800 shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden"
        >
          <div className="p-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">{toastIcons[toast.type]}</div>
              <div className="ml-3 w-0 flex-1 pt-0.5">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{toast.message}</p>
              </div>
              <div className="ml-4 flex-shrink-0 flex">
                <button onClick={() => removeToast(toast.id)} className="inline-flex text-slate-400 hover:text-slate-500 dark:text-slate-300 dark:hover:text-slate-100">
                  <span className="sr-only">Close</span>
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>,
    document.body
  );
};
