
import React from 'react';
import Button from '../ui/Button';
import { motion } from 'framer-motion';

interface ExpenseSummaryProps {
  onComplete: (message: string) => void;
}

const weeklyExpenses = [
  { category: 'Alimentation', amount: 12000, color: 'bg-green-500' },
  { category: 'Transports', amount: 5500, color: 'bg-blue-500' },
  { category: 'Communication', amount: 2000, color: 'bg-purple-500' },
  { category: 'Retraits', amount: 20000, color: 'bg-red-500' },
];

const total = weeklyExpenses.reduce((acc, item) => acc + item.amount, 0);
const maxAmount = Math.max(...weeklyExpenses.map(item => item.amount));

const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({ onComplete }) => {
  return (
    <div className="p-8 pt-0 space-y-6">
      <div className="space-y-4">
        {weeklyExpenses.map((expense, index) => {
          const barProps: any = {
            className: `${expense.color} h-2.5 rounded-full`,
            initial: { width: 0 },
            animate: { width: `${(expense.amount / maxAmount) * 100}%` },
            transition: { duration: 0.5, delay: index * 0.1 }
          };
          return (
            <div key={expense.category} className="space-y-1">
              <div className="flex justify-between text-sm font-medium text-slate-600 dark:text-slate-300">
                <span>{expense.category}</span>
                <span>{expense.amount.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                <motion.div
                  {...barProps}
                />
              </div>
            </div>
          )
        })}
      </div>
      <motion.div
        {...{
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.5 }
        } as any}
      >
        <div className="border-t border-slate-300 dark:border-slate-600 pt-4 mt-4 flex justify-between font-bold text-lg text-gray-900 dark:text-white">
          <span>Total de la semaine</span>
          <span>{total.toLocaleString('fr-FR')} FCFA</span>
        </div>
      </motion.div>
      <div className="pt-2">
        <Button onClick={() => onComplete("Résumé des dépenses affiché.")} variant="secondary">
          Terminer
        </Button>
      </div>
    </div>
  );
};

export default ExpenseSummary;
