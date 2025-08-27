
import React from 'react';
import Button from '../ui/Button';
import { motion } from 'framer-motion';
import { ArrowDownCircleIcon } from '../icons/ArrowDownCircleIcon';
import { ArrowUpCircleIcon } from '../icons/ArrowUpCircleIcon';

interface TransactionHistoryProps {
  onComplete: (message: string) => void;
}

const mockTransactions = [
  { id: 1, type: 'deposit', description: 'Salaire - Juillet', amount: 1250000, date: '25 Juil.' },
  { id: 2, type: 'withdrawal', description: 'Loyer', amount: -450000, date: '22 Juil.' },
  { id: 3, type: 'withdrawal', description: 'Supermarché', amount: -45700, date: '21 Juil.' },
  { id: 4, type: 'withdrawal', description: 'Facture SENELEC', amount: -18500, date: '20 Juil.' },
  { id: 5, type: 'deposit', description: 'Remboursement Ami', amount: 25000, date: '18 Juil.' },
  { id: 6, type: 'withdrawal', description: 'Retrait GAB', amount: -50000, date: '17 Juil.' },
];

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ onComplete }) => {
  return (
    <div className="p-8 pt-0 space-y-6">
      <div className="max-h-72 overflow-y-auto pr-2 -mr-4">
        <ul className="space-y-3">
          {mockTransactions.map((tx, index) => {
            const motionProps: any = {
              key: tx.id,
              initial: { opacity: 0, x: -20 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: index * 0.05 },
            };
            return (
              <motion.li
                {...motionProps}
                className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-700/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  {tx.amount > 0 ? 
                      <ArrowUpCircleIcon className="w-8 h-8 text-green-500 dark:text-green-400 flex-shrink-0" /> :
                      <ArrowDownCircleIcon className="w-8 h-8 text-red-500 dark:text-red-400 flex-shrink-0" />
                  }
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">{tx.description}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{tx.date}</p>
                  </div>
                </div>
                <span className={`font-bold text-lg whitespace-nowrap ${tx.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('fr-FR')} FCFA
                </span>
              </motion.li>
            )
          })}
        </ul>
      </div>
      <div className="pt-2">
        <Button onClick={() => onComplete("Historique des transactions affiché.")} variant="secondary">
          Terminer
        </Button>
      </div>
    </div>
  );
};

export default TransactionHistory;
