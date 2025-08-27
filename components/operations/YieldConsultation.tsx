
import React from 'react';
import type { Account } from '../../types';
import Button from '../ui/Button';
import { motion } from 'framer-motion';

interface YieldConsultationProps {
  account: Account;
  onComplete: (message: string) => void;
}

const YieldConsultation: React.FC<YieldConsultationProps> = ({ account, onComplete }) => {
  const interestRate = 2.5; // Taux d'intérêt annuel en %
  const yearlyYield = account.savings * (interestRate / 100);

  const stats = [
    { label: "Solde de l'épargne", value: `${account.savings.toLocaleString('fr-FR')} FCFA` },
    { label: "Taux d'intérêt annuel", value: `${interestRate}%` },
    { label: "Intérêts perçus (année en cours)", value: `${(yearlyYield * (new Date().getMonth() / 12)).toLocaleString('fr-FR', {maximumFractionDigits: 0})} FCFA` },
    { label: "Projection annuelle", value: `${yearlyYield.toLocaleString('fr-FR')} FCFA` },
  ];

  return (
    <div className="p-8 pt-0 space-y-6">
      <div className="bg-slate-100 dark:bg-slate-700/50 p-6 rounded-xl space-y-4">
        {stats.map((stat, index) => {
          const motionProps: any = {
            key: stat.label,
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: index * 0.1 },
          };
          return (
            <motion.div
              {...motionProps}
              className="flex justify-between items-center"
            >
              <span className="text-slate-600 dark:text-slate-300">{stat.label}</span>
              <span className="font-bold text-gray-900 dark:text-white">{stat.value}</span>
            </motion.div>
          )
        })}
      </div>
      
      <div className="pt-2">
        <Button onClick={() => onComplete("Consultation du rendement terminée.")} variant="secondary">
          Terminer
        </Button>
      </div>
    </div>
  );
};

export default YieldConsultation;
