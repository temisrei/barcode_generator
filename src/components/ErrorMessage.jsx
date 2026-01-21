import React from 'react';
import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message }) => {
  if (!message) return null;

  return (
    <div className="flex items-center gap-2 p-4 mt-4 text-rose-500 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/50 rounded-xl animate-in fade-in slide-in-from-top-1 duration-300">
      <AlertCircle size={18} className="shrink-0" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );

};

export default ErrorMessage;
