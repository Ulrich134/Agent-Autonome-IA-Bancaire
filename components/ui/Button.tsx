
import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ComponentProps<'button'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', ...props }) => {
  const baseClasses = "w-full font-bold py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg";
  
  const primaryClasses = "bg-blue-600 text-white hover:bg-blue-500 focus:ring-blue-500 focus:ring-offset-gray-100 dark:focus:ring-offset-slate-800";
  const secondaryClasses = "bg-slate-200 text-slate-700 hover:bg-slate-300/70 focus:ring-slate-400 dark:bg-slate-600 dark:text-white dark:hover:bg-slate-500 dark:focus:ring-slate-500 focus:ring-offset-gray-100 dark:focus:ring-offset-slate-800";

  const variantClasses = variant === 'primary' ? primaryClasses : secondaryClasses;

  const motionProps: any = {
    whileHover: { scale: 1.03, y: -2 },
    whileTap: { scale: 0.97, y: 1 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  };

  return (
    <motion.button
      className={`${baseClasses} ${variantClasses}`}
      {...props}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
};

export default Button;
