
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
  error?: string | null;
}

const Input: React.FC<InputProps> = ({ label, icon, error, ...props }) => {
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1 ml-1">{label}</label>
      <div className="relative">
        {icon && <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">{icon}</div>}
        <input
          className={`w-full bg-slate-100 dark:bg-slate-700/50 border rounded-lg py-3 text-gray-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${icon ? 'pl-10' : 'pl-4'} ${error ? 'border-red-500/60 focus:ring-red-500' : 'border-slate-300 dark:border-slate-600 focus:border-blue-500'}`}
          {...props}
        />
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            {...{
              initial: { opacity: 0, y: -10 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -10 }
            } as any}
            className="text-red-500 dark:text-red-400 text-xs mt-1 ml-1"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Input;
