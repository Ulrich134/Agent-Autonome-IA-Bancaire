
import React, { useState } from 'react';
import type { Account, OperationParameters } from '../../types';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { KeyIcon } from '../icons/KeyIcon';

interface WithdrawFromSavingsProps {
  account: Account;
  parameters: OperationParameters | null;
  updateAccount: React.Dispatch<React.SetStateAction<Account | null>>;
  onComplete: (message: string) => void;
}

const WithdrawFromSavings: React.FC<WithdrawFromSavingsProps> = ({ account, parameters, updateAccount, onComplete }) => {
  const [amount, setAmount] = useState(parameters?.amount?.toString() || '');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setPasswordError(null);
    const transferAmount = parseFloat(amount);
    if (isNaN(transferAmount) || transferAmount <= 0) {
      setError('Veuillez entrer un montant valide.');
      return;
    }
    if (transferAmount > account.savings) {
      setError('Solde du compte épargne insuffisant.');
      return;
    }
    if (password !== 'password123') {
        setPasswordError('Mot de passe incorrect.');
        return;
    }

    updateAccount(prev => prev ? { 
      ...prev, 
      balance: prev.balance + transferAmount,
      savings: prev.savings - transferAmount
    } : null);

    const newBalance = account.balance + transferAmount;
    const newSavingsBalance = account.savings - transferAmount;
    const transactionId = `WFS-${Date.now()}`;

    onComplete(`Transfert de ${transferAmount.toLocaleString('fr-FR')} FCFA depuis votre épargne effectué avec succès.\n\nNouveau solde courant: ${newBalance.toLocaleString('fr-FR')} FCFA.\nNouveau solde épargne: ${newSavingsBalance.toLocaleString('fr-FR')} FCFA.`);
  };

  return (
    <form onSubmit={handleTransfer} className="p-8 pt-0 space-y-6">
       <div className="text-center -mt-4 mb-4">
        <p className="text-slate-600 dark:text-slate-300">Solde épargne: <span className="font-bold">{account.savings.toLocaleString('fr-FR')} FCFA</span></p>
        <p className="text-slate-600 dark:text-slate-300">Solde courant: <span className="font-bold">{account.balance.toLocaleString('fr-FR')} FCFA</span></p>
      </div>
      <Input
        label="Montant à transférer vers le compte courant"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="0"
        required
        icon={<span className="text-slate-400 font-semibold">FCFA</span>}
        error={error}
      />
       <Input
        label="Mot de passe"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        required
        icon={<KeyIcon className="w-5 h-5 text-slate-400" />}
        error={passwordError}
      />
      <div className="pt-2">
        <Button type="submit">Confirmer le Transfert</Button>
      </div>
    </form>
  );
};

export default WithdrawFromSavings;
