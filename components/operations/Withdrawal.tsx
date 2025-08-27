import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Account, OperationParameters } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import FlippingCard from '../ui/FlippingCard';
import { CreditCardIcon } from '../icons/CreditCardIcon';

interface WithdrawalProps {
  account: Account;
  parameters: OperationParameters | null;
  updateAccount: React.Dispatch<React.SetStateAction<Account | null>>;
  onComplete: (message: string) => void;
}

const CardFront = ({ name, number }: { name: string; number: string }) => (
  <div className="w-full h-full bg-gradient-to-br from-blue-700 to-cyan-500 p-6 flex flex-col justify-between text-white shadow-2xl">
    <div>
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-xl">Banque IA</h3>
        <CreditCardIcon className="w-8 h-8 opacity-80" />
      </div>
    </div>
    <div className="text-left">
      <p className="font-mono text-xl tracking-widest">{number.replace(/(\d{4})/g, '$1 ').trim()}</p>
      <p className="uppercase font-semibold tracking-wider mt-2 text-sm">{name}</p>
    </div>
  </div>
);

const CardBack = () => (
    <div className="w-full h-full bg-gradient-to-br from-blue-600 to-cyan-600 p-2 flex flex-col justify-start text-white shadow-2xl">
        <div className="w-full h-12 bg-black mt-4 opacity-80"></div>
        <div className="bg-slate-200 h-10 mt-4 mx-4 p-2 text-right font-mono text-black">
            <span className="italic">123</span>
        </div>
    </div>
);

const Withdrawal: React.FC<WithdrawalProps> = ({ account, parameters, updateAccount, onComplete }) => {
  const [step, setStep] = useState<'amount' | 'validation'>('amount');
  const [amount, setAmount] = useState(parameters?.amount?.toString() || '');
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const handleAmountSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const withdrawalAmount = parseFloat(amount);
    if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
      setError('Veuillez entrer un montant valide.');
      return;
    }
    if (withdrawalAmount > account.balance) {
      setError('Solde insuffisant.');
      return;
    }
    setStep('validation');
  };
  
  const handleValidationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    // Dummy PIN validation
    if (pin !== '1234') {
      setError('Code PIN incorrect.');
      return;
    }

    const withdrawalAmount = parseFloat(amount);
    updateAccount(prev => prev ? { ...prev, balance: prev.balance - withdrawalAmount } : null);
    const newBalance = account.balance - withdrawalAmount;
    const transactionId = `WTH-${Date.now()}`;
    onComplete(`Retrait de ${withdrawalAmount.toLocaleString('fr-FR')} FCFA effectué avec succès.\n\nID de transaction: ${transactionId}\nNouveau solde: ${newBalance.toLocaleString('fr-FR')} FCFA.`);
  };

  const slideAnimation = {
      initial: { x: '100%', opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: '-100%', opacity: 0 },
      transition: { type: 'spring', stiffness: 300, damping: 30 }
  } as const;

  return (
    <div className="p-8 pt-0 overflow-hidden">
        <AnimatePresence mode="wait">
            {step === 'amount' && (
                <motion.form key="amount-step" {...slideAnimation} onSubmit={handleAmountSubmit} className="space-y-6">
                    <Input
                        label="Montant à retirer"
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0"
                        required
                        icon={<span className="text-slate-400 font-semibold">FCFA</span>}
                        error={error}
                    />
                    <div className="pt-2">
                        <Button type="submit">Continuer</Button>
                    </div>
                </motion.form>
            )}
            {step === 'validation' && (
                <motion.div key="validation-step" {...slideAnimation} className="space-y-6">
                    <FlippingCard 
                        isFlipped={isCardFlipped}
                        frontContent={<CardFront name={account.holderName} number={account.accountNumber.slice(-19).replace(/[^\d]/g, '')}/>}
                        backContent={<CardBack />}
                    />
                    <form onSubmit={handleValidationSubmit} className="space-y-6">
                        <Input
                            label="Code PIN (4 chiffres)"
                            type="password"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            onFocus={() => setIsCardFlipped(true)}
                            onBlur={() => setIsCardFlipped(false)}
                            placeholder="••••"
                            maxLength={4}
                            required
                            error={error}
                        />
                        <div className="pt-2">
                            <Button type="submit">Confirmer le Retrait</Button>
                        </div>
                    </form>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
};

export default Withdrawal;
