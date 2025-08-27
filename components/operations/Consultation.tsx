
import React from 'react';
import type { Account } from '../../types';
import Button from '../ui/Button';
import { WalletIcon } from '../icons/WalletIcon';
import { PiggyBankIcon } from '../icons/PiggyBankIcon';
import { motion } from 'framer-motion';

interface ConsultationProps {
  account: Account;
  onComplete: (message: string) => void;
}

const Consultation: React.FC<ConsultationProps> = ({ account, onComplete }) => {
  const motionProps: any = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: 0.1 },
  };

  return (
    <div className="p-8 pt-0 space-y-6">
      <motion.div 
        {...motionProps}
        className="bg-slate-100 dark:bg-slate-700/50 p-6 rounded-xl space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <WalletIcon className="w-6 h-6 text-cyan-500 dark:text-cyan-400"/>
            <span className="text-slate-600 dark:text-slate-300">Solde Courant</span>
          </div>
          <span className="text-2xl font-bold text-gray-900 dark:text-white">{account.balance.toLocaleString('fr-FR')} FCFA</span>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <PiggyBankIcon className="w-6 h-6 text-amber-500 dark:text-amber-400"/>
            <span className="text-slate-600 dark:text-slate-300">Épargne</span>
          </div>
          <span className="text-2xl font-bold text-gray-900 dark:text-white">{account.savings.toLocaleString('fr-FR')} FCFA</span>
        </div>
      </motion.div>
      
      <div className="pt-2">
        <Button onClick={() => onComplete("Voici le résumé de votre compte. N'hésitez pas si vous avez d'autres questions.")} variant="secondary">
          Terminer
        </Button>
      </div>
    </div>
  );
};

export default Consultation;
